import 'server-only';
import { FieldValue, type WriteBatch } from 'firebase-admin/firestore';
import { getAdminDb } from '@/services/firebase/admin';
import { candidatesRef, searchesRef } from './search.api';
import {
  SEARCH_STAGES,
  type CandidatePatch,
  type ClaimedSearch,
  type NewCandidate,
  type SearchProgress,
} from '../model/types';

/**
 * Worker-side access to the `searches` queue. Not for pages or actions:
 * these functions take no `userId` and do no ownership checks.
 */

/** Firestore allows 500 writes per batch. */
const BATCH_LIMIT = 500;

/**
 * Takes the oldest queued search and marks it as started by `workerId`.
 * The transaction makes sure two workers never claim the same search.
 */
export async function claimNextSearch(workerId: string): Promise<ClaimedSearch | null> {
  return getAdminDb().runTransaction(async (tx) => {
    const snapshot = await tx.get(
      searchesRef().where('status', '==', 'queued').orderBy('createdAt', 'asc').limit(1),
    );
    const doc = snapshot.docs[0];
    if (!doc) return null;

    tx.update(doc.ref, {
      status: SEARCH_STAGES[0],
      workerId,
      startedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return { id: doc.id, userId: String(doc.get('userId')) };
  });
}

/** Writes stage, counters and cost. Counters and cost are absolute values, not increments. */
export async function reportProgress(searchId: string, progress: SearchProgress): Promise<void> {
  const patch: Record<string, unknown> = { updatedAt: FieldValue.serverTimestamp() };
  if (progress.status) patch.status = progress.status;
  for (const [key, value] of Object.entries(progress.counts ?? {})) patch[`counts.${key}`] = value;
  for (const [key, value] of Object.entries(progress.cost ?? {})) patch[`cost.${key}`] = value;

  await searchesRef().doc(searchId).update(patch);
}

export async function completeSearch(searchId: string): Promise<void> {
  await searchesRef().doc(searchId).update({
    status: 'done',
    finishedAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
}

export async function failSearch(searchId: string, error: string): Promise<void> {
  await searchesRef().doc(searchId).update({
    status: 'failed',
    error,
    finishedAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
}

/** Discovery: creates candidate documents (id = placeId) with empty derived fields. */
export async function addCandidates(searchId: string, items: NewCandidate[]): Promise<void> {
  await writeInBatches(items, (batch, item) => {
    batch.set(candidatesRef(searchId).doc(item.placeId), {
      ...item,
      filterReason: null,
      contact: null,
      matchedSignals: [],
      score: null,
      reason: null,
      emailDraft: null,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });
  });
}

/** Later stages: merges derived fields onto existing candidates. */
export async function updateCandidates(searchId: string, patches: CandidatePatch[]): Promise<void> {
  await writeInBatches(patches, (batch, { placeId, ...fields }) => {
    batch.update(candidatesRef(searchId).doc(placeId), {
      ...fields,
      updatedAt: FieldValue.serverTimestamp(),
    });
  });
}

async function writeInBatches<T>(
  items: T[],
  write: (batch: WriteBatch, item: T) => void,
): Promise<void> {
  for (let i = 0; i < items.length; i += BATCH_LIMIT) {
    const batch = getAdminDb().batch();
    for (const item of items.slice(i, i + BATCH_LIMIT)) write(batch, item);
    await batch.commit();
  }
}
