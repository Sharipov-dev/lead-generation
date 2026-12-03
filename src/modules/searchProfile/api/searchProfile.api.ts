import 'server-only';
import { backendRequest, BackendNotFoundError } from '@/services/api/backend';
import {
  addedCountDTOSchema, exclusionListDTOSchema, searchProfileDTOSchema,
} from '../model/schema';
import { mapExclusion, mapSearchProfile } from '../lib/mapSearchProfile';
import type { Exclusion, ExclusionSource, SearchProfile, StepInput } from '../model/types';

/**
 * Reads and writes go to the lead API (`/search-profile`), which scopes everything to the signed-in
 * user from the session cookie. Errors are thrown as `BackendError`s (see `@/services/api/backend`).
 */

/** Options for calls made before the session cookie is on the request (right after sign-in). */
export interface CallOptions {
  credential?: string;
}

/** The signed-in user's profile, or null if they haven't saved a step yet. */
export async function getSearchProfile(options: CallOptions = {}): Promise<SearchProfile | null> {
  try {
    const dto = await backendRequest('/search-profile', { schema: searchProfileDTOSchema, ...options });
    return mapSearchProfile(dto);
  } catch (error) {
    if (error instanceof BackendNotFoundError) return null;
    throw error;
  }
}

/** Saves one onboarding step and advances `currentStep`. The API creates the profile on the first call. */
export async function saveSearchProfileStep(input: StepInput): Promise<void> {
  await backendRequest('/search-profile', { method: 'PATCH', body: input, schema: searchProfileDTOSchema });
}

/** Marks onboarding finished. The API checks that steps 1–6 are saved and an area is set (400 otherwise). */
export async function completeSearchProfile(): Promise<void> {
  await backendRequest('/search-profile/complete', { method: 'POST', schema: searchProfileDTOSchema });
}

export async function listExclusions(): Promise<Exclusion[]> {
  const items = await backendRequest('/search-profile/exclusions', { schema: exclusionListDTOSchema });
  return items.map(mapExclusion);
}

/** Adds businesses from pasted text or CSV contents (one per line); returns how many were added. */
export async function importSkipList(text: string, source: ExclusionSource): Promise<number> {
  const { added } = await backendRequest('/search-profile/exclusions/import', {
    method: 'POST',
    body: { text, source },
    schema: addedCountDTOSchema,
  });
  return added;
}

export async function removeExclusion(id: string): Promise<void> {
  await backendRequest(`/search-profile/exclusions/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
