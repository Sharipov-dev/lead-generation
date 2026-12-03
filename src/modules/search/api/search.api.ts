import 'server-only';
import { backendRequest, BackendNotFoundError } from '@/services/api/backend';
import {
  foundPlaceListSchema, placeQuotaDTOSchema, runIdSchema, searchRunDTOSchema, searchRunListDTOSchema,
} from '../model/schema';
import { mapPlaceQuota, mapSearchRun } from '../lib/mapSearchRun';
import type { FoundPlace, PlaceQuota, SearchRun, StartSearchRunInput } from '../model/types';

/**
 * Search runs live in the lead API (`/search-runs`): it queues the run, does the work and scopes
 * every read to the signed-in user. Errors are thrown as `BackendError`s; notable ones:
 * 400 onboarding not finished, 402 monthly quota used up, 409 a run is already active.
 */

/** Queues a run (API answers 202). */
export async function startSearchRun(input: StartSearchRunInput = {}): Promise<SearchRun> {
  const dto = await backendRequest('/search-runs', { method: 'POST', body: input, schema: searchRunDTOSchema });
  return mapSearchRun(dto);
}

/** The user's runs, newest first. */
export async function listSearchRuns(): Promise<SearchRun[]> {
  const runs = await backendRequest('/search-runs', { schema: searchRunListDTOSchema });
  return runs.map(mapSearchRun).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

/** One run with its progress, or null if it doesn't exist or isn't the user's. */
export async function getSearchRun(runId: string): Promise<SearchRun | null> {
  if (!runIdSchema.safeParse(runId).success) return null;
  try {
    return mapSearchRun(await backendRequest(`/search-runs/${runId}`, { schema: searchRunDTOSchema }));
  } catch (error) {
    if (error instanceof BackendNotFoundError) return null;
    throw error;
  }
}

/** Businesses the run delivered, with their website summary and other listings. */
export async function listRunPlaces(runId: string): Promise<FoundPlace[]> {
  if (!runIdSchema.safeParse(runId).success) return [];
  try {
    return await backendRequest(`/search-runs/${runId}/places`, { schema: foundPlaceListSchema });
  } catch (error) {
    if (error instanceof BackendNotFoundError) return [];
    throw error;
  }
}

/** The user's monthly quota of delivered places. */
export async function getPlaceQuota(): Promise<PlaceQuota> {
  return mapPlaceQuota(await backendRequest('/search-runs/quota', { schema: placeQuotaDTOSchema }));
}
