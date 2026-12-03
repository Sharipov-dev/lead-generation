'use server';

import { revalidatePath } from 'next/cache';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import {
  addExclusions, completeSearchProfile, getSearchProfile, removeExclusion, saveSearchProfileStep,
} from './searchProfile.api';
import { parseSkipList } from '../lib/parseSkipList';
import { exclusionInputSchema, stepInputSchema } from '../model/schema';
import type { ExclusionSource } from '../model/types';

export interface ActionResult {
  ok: boolean;
  message?: string;
}

/** Saves one onboarding step for the signed-in user. `input` is `{ step, data }`. */
export async function saveStepAction(input: unknown): Promise<ActionResult> {
  const user = await requireSession();

  const parsed = stepInputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? 'Invalid input' };
  }

  await saveSearchProfileStep(user.uid, parsed.data);
  revalidatePath(ROUTES.onboarding);

  return { ok: true };
}

export async function completeOnboardingAction(): Promise<ActionResult> {
  const user = await requireSession();

  const profile = await getSearchProfile(user.uid);
  if (!profile?.areas.length) return { ok: false, message: 'Pick at least one area first.' };

  await completeSearchProfile(user.uid);
  revalidatePath(ROUTES.onboarding);
  revalidatePath(ROUTES.dashboard);

  return { ok: true };
}

/** Adds businesses to skip from pasted text or CSV contents (one per line). */
export async function addSkipListAction(text: string, source: ExclusionSource): Promise<ActionResult> {
  const user = await requireSession();

  const items = parseSkipList(text, source).flatMap((item) => {
    const parsed = exclusionInputSchema.safeParse(item);
    return parsed.success ? [parsed.data] : [];
  });

  const count = await addExclusions(user.uid, items);
  revalidatePath(ROUTES.onboarding);

  return { ok: true, message: `${count} businesses added to your skip list` };
}

export async function removeExclusionAction(id: string): Promise<ActionResult> {
  const user = await requireSession();

  await removeExclusion(user.uid, id);
  revalidatePath(ROUTES.onboarding);

  return { ok: true };
}
