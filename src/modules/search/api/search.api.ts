import 'server-only';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb } from '@/services/firebase/admin';
import { candidateDTOSchema, searchDTOSchema } from '../model/schema';
import { mapCandidate, mapSearch } from '../lib/mapSearch';
import { ACTIVE_SEARCH_STATUSES, type Candidate, type Search } from '../model/types';

export const SEARCHES = 'searches';
export const CANDIDATES = 'candidates';

export function searchesRef() {
  return getAdminDb().collection(SEARCHES);
}

export function candidatesRef(searchId: string) {
  return searchesRef().doc(searchId).collection(CANDIDATES);
}

export class ActiveSearchError extends Error {
  constructor() {
    super('A search is already running');
  }
}

/** Queues a new search for the worker. Throws `ActiveSearchError` if the user already has one running. */
export async function createSearch(userId: string): Promise<string> {
  const db = getAdminDb();
  const ref = searchesRef().doc();

  await db.runTransaction(async (tx) => {
    const active = await tx.get(
      searchesRef()
        .where('userId', '==', userId)
        .where('status', 'in', [...ACTIVE_SEARCH_STATUSES])
        .limit(1),
    );
    if (!active.empty) throw new ActiveSearchError();

    tx.set(ref, {
      userId,
      status: 'queued',
      error: null,
      counts: { found: 0, kept: 0, enriched: 0, scored: 0, drafted: 0 },
      cost: { placesRequests: 0, aiInputTokens: 0, aiOutputTokens: 0, usd: 0 },
      workerId: null,
      createdAt: FieldValue.serverTimestamp(),
      startedAt: null,
      finishedAt: null,
      updatedAt: FieldValue.serverTimestamp(),
    });
  });

  return ref.id;
}

/** Returns the search only if it belongs to `userId`. */
export async function getSearch(userId: string, searchId: string): Promise<Search | null> {
  const snapshot = await searchesRef().doc(searchId).get();
  if (!snapshot.exists) return null;

  const dto = searchDTOSchema.parse(snapshot.data());
  return dto.userId === userId ? mapSearch(snapshot.id, dto) : null;
}

export async function getLatestSearch(userId: string): Promise<Search | null> {
  const snapshot = await searchesRef()
    .where('userId', '==', userId)
    .orderBy('createdAt', 'desc')
    .limit(1)
    .get();
  const doc = snapshot.docs[0];

  return doc ? mapSearch(doc.id, searchDTOSchema.parse(doc.data())) : null;
}

/**
 * Candidates of a search the user owns: kept ones first by score (unscored last),
 * then the ones a filter dropped.
 */
export async function listCandidates(userId: string, searchId: string): Promise<Candidate[]> {
  const search = await getSearch(userId, searchId);
  if (!search) return [];

  const snapshot = await candidatesRef(searchId).get();
  const candidates = snapshot.docs.map((doc) => mapCandidate(doc.id, candidateDTOSchema.parse(doc.data())));

  return candidates.sort((a, b) => {
    const dropped = Number(a.filterReason !== null) - Number(b.filterReason !== null);
    if (dropped !== 0) return dropped;
    return (b.score ?? -1) - (a.score ?? -1);
  });
}
