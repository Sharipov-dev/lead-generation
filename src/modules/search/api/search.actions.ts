'use server';

import { revalidatePath } from 'next/cache';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import { ActiveSearchError, createSearch } from './search.api';

export type StartSearchResult =
  | { ok: true; searchId: string }
  | { ok: false; message: string };

/** Queues a lead search for the signed-in user. The local worker picks it up. */
export async function startSearchAction(): Promise<StartSearchResult> {
  const user = await requireSession();

  try {
    const searchId = await createSearch(user.uid);
    revalidatePath(ROUTES.dashboard);
    return { ok: true, searchId };
  } catch (error) {
    if (error instanceof ActiveSearchError) return { ok: false, message: error.message };
    throw error;
  }
}
