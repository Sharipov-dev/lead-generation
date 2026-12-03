import 'server-only';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb } from '@/services/firebase/admin';
import { exclusionDTOSchema, searchProfileDTOSchema } from '../model/schema';
import { mapExclusion, mapSearchProfile } from '../lib/mapSearchProfile';
import { POPULARITY_LEVELS } from '../model/types';
import type { Exclusion, ExclusionInput, SearchProfile, StepInput } from '../model/types';

const COLLECTION = 'searchProfiles';
const EXCLUSIONS = 'exclusions';

/** One profile per user: the document id is the Firebase uid. */
function profileRef(userId: string) {
  return getAdminDb().collection(COLLECTION).doc(userId);
}

function exclusionsRef(userId: string) {
  return profileRef(userId).collection(EXCLUSIONS);
}

/** Field defaults for a profile that is created on the first saved step. */
function emptyProfile(userId: string) {
  return {
    userId,
    website: null,
    filledFromSite: false,
    services: [],
    otherService: null,
    offer: null,
    price: null,
    industries: [],
    pastClients: [],
    avoid: [],
    areas: [],
    languages: ['English'],
    languageOther: null,
    signals: {},
    popularity: [...POPULARITY_LEVELS],
    noChains: true,
    channels: [],
    skipListFile: null,
    currentStep: 1,
    completedAt: null,
    createdAt: FieldValue.serverTimestamp(),
  };
}

export async function getSearchProfile(userId: string): Promise<SearchProfile | null> {
  const snapshot = await profileRef(userId).get();
  if (!snapshot.exists) return null;

  return mapSearchProfile(snapshot.id, searchProfileDTOSchema.parse(snapshot.data()));
}

/** Saves one onboarding step and advances `currentStep`. Creates the profile on first call. */
export async function saveSearchProfileStep(userId: string, input: StepInput): Promise<void> {
  const ref = profileRef(userId);
  const { step, data } = input;

  await getAdminDb().runTransaction(async (tx) => {
    const snapshot = await tx.get(ref);
    const current = snapshot.exists ? Number(snapshot.get('currentStep') ?? 1) : 1;
    const nextStep = Math.min(Math.max(current, step + 1), 7);

    const patch = {
      ...stepPatch(data),
      currentStep: nextStep,
      updatedAt: FieldValue.serverTimestamp(),
    };

    if (snapshot.exists) tx.update(ref, patch);
    else tx.set(ref, { ...emptyProfile(userId), ...patch });
  });
}

/** Normalises optional input fields to explicit nulls so documents always have the full shape. */
function stepPatch(data: StepInput['data']): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    patch[key] = value === undefined || value === '' ? null : value;
  }
  return patch;
}

export async function completeSearchProfile(userId: string): Promise<void> {
  await profileRef(userId).update({
    completedAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
}

export async function listExclusions(userId: string): Promise<Exclusion[]> {
  const snapshot = await exclusionsRef(userId).orderBy('createdAt', 'desc').get();
  return snapshot.docs.map((doc) => mapExclusion(doc.id, exclusionDTOSchema.parse(doc.data())));
}

export async function addExclusions(userId: string, items: ExclusionInput[]): Promise<number> {
  if (items.length === 0) return 0;

  const batch = getAdminDb().batch();
  for (const item of items) {
    batch.set(exclusionsRef(userId).doc(), {
      name: item.name ?? null,
      domain: item.domain ?? null,
      mapsUrl: item.mapsUrl ?? null,
      source: item.source,
      createdAt: FieldValue.serverTimestamp(),
    });
  }
  await batch.commit();

  return items.length;
}

export async function removeExclusion(userId: string, id: string): Promise<void> {
  await exclusionsRef(userId).doc(id).delete();
}
