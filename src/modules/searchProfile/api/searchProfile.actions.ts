'use server';

import { revalidatePath } from 'next/cache';
import { BackendError } from '@/services/api/backend';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import {
  completeSearchProfile, importSkipList, removeExclusion, saveSearchProfileStep,
} from './searchProfile.api';
import { skipListInputSchema, stepInputSchema } from '../model/schema';
import type { ExclusionSource } from '../model/types';

export interface ActionResult {
  ok: boolean;
  message?: string;
}

const RETRY_MESSAGE = 'Could not save. Please try again.';

/** API 4xx messages are written for users (e.g. "Pick at least one area (step 3)"); 5xx are not. */
function failure(error: unknown): ActionResult {
  if (error instanceof BackendError && error.status < 500) return { ok: false, message: error.message };
  if (error instanceof BackendError) return { ok: false, message: RETRY_MESSAGE };
  throw error;
}

/** Saves one onboarding step for the signed-in user. `input` is `{ step, data }`. */
export async function saveStepAction(input: unknown): Promise<ActionResult> {
  await requireSession();

  const parsed = stepInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? 'Invalid input' };
  }

  try {
    await saveSearchProfileStep(parsed.data);
  } catch (error) {
    return failure(error);
  }
  revalidatePath(ROUTES.onboarding);

  return { ok: true };
}

export async function completeOnboardingAction(): Promise<ActionResult> {
  await requireSession();

  try {
    await completeSearchProfile();
  } catch (error) {
    return failure(error);
  }
  revalidatePath(ROUTES.onboarding);
  revalidatePath(ROUTES.dashboard);

  return { ok: true };
}

export interface SkipListResult extends ActionResult {
  added: number;
}

/** Adds businesses to skip from pasted text or CSV contents (one per line). The API parses the lines. */
export async function addSkipListAction(text: string, source: ExclusionSource): Promise<SkipListResult> {
  await requireSession();

  const parsed = skipListInputSchema.safeParse({ text, source });
  if (!parsed.success) return { ok: false, added: 0, message: parsed.error.issues[0]?.message };

  let added: number;
  try {
    added = await importSkipList(parsed.data.text, parsed.data.source);
  } catch (error) {
    return { ...failure(error), added: 0 };
  }
  revalidatePath(ROUTES.onboarding);

  return { ok: true, added, message: `${added} businesses added to your skip list` };
}

export async function removeExclusionAction(id: string): Promise<ActionResult> {
  await requireSession();

  try {
    await removeExclusion(id);
  } catch (error) {
    return failure(error);
  }
  revalidatePath(ROUTES.onboarding);

  return { ok: true };
}
