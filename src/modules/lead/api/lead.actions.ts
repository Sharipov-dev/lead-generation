'use server';

import { revalidatePath } from 'next/cache';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import { createLead, updateLeadStatus } from './lead.api';
import { leadInputSchema, leadStatusSchema } from '../model/schema';

export interface SubmitLeadState {
  status: 'idle' | 'success' | 'error';
  message?: string;
}

/** Public action: anyone can submit a lead from the landing page. */
export async function submitLeadAction(
  _prev: SubmitLeadState,
  formData: FormData,
): Promise<SubmitLeadState> {
  const parsed = leadInputSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone') || undefined,
    message: formData.get('message') || undefined,
  });

  if (!parsed.success) {
    return { status: 'error', message: parsed.error.issues[0]?.message ?? 'Invalid input' };
  }

  await createLead(parsed.data, 'landing');
  revalidatePath(ROUTES.dashboard);

  return { status: 'success', message: 'Thanks! We will be in touch shortly.' };
}

/** Protected action: only authenticated users can change a lead's status. */
export async function updateLeadStatusAction(id: string, status: string): Promise<void> {
  await requireSession();

  await updateLeadStatus(id, leadStatusSchema.parse(status));
  revalidatePath(ROUTES.dashboard);
}
