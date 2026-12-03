'use server';

import { revalidatePath } from 'next/cache';
import {
  BackendBadRequestError, BackendConflictError, BackendError, BackendQuotaError,
} from '@/services/api/backend';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import { getSearchRun, listSearchRuns, startSearchRun } from './search.api';
import { isActiveRun } from '../lib/describeRun';
import { startSearchRunInputSchema } from '../model/schema';
import type { SearchRun } from '../model/types';

export type StartSearchRunResult =
  | { ok: true; runId: string }
  | { ok: false; reason: 'quota' | 'not_ready' | 'error'; message: string };

/**
 * Starts a search run for the signed-in user. If one is already running (API 409), returns that run
 * instead, so the caller can show its progress.
 */
export async function startSearchRunAction(input: unknown = {}): Promise<StartSearchRunResult> {
  await requireSession();

  const parsed = startSearchRunInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, reason: 'error', message: 'Invalid search size' };

  try {
    const run = await startSearchRun(parsed.data);
    revalidatePath(ROUTES.dashboard);
    return { ok: true, runId: run.id };
  } catch (error) {
    if (error instanceof BackendConflictError) {
      const active = (await listSearchRuns()).find(isActiveRun);
      if (active) return { ok: true, runId: active.id };
      return { ok: false, reason: 'error', message: error.message };
    }
    if (error instanceof BackendQuotaError) {
      return { ok: false, reason: 'quota', message: 'Your monthly quota of leads is used up. It resets next month.' };
    }
    if (error instanceof BackendBadRequestError) return { ok: false, reason: 'not_ready', message: error.message };
    if (error instanceof BackendError) {
      return { ok: false, reason: 'error', message: 'Could not start the search. Please try again.' };
    }
    throw error;
  }
}

/** Current state of a run, for the Scanning screen's polling. Null if it isn't the user's. */
export async function getSearchRunAction(runId: string): Promise<SearchRun | null> {
  await requireSession();
  return getSearchRun(runId);
}
