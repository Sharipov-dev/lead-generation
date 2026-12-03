import { z } from 'zod';
import { ROUTES } from '@/shared/config/routes';

/**
 * Talks to our own Next.js route handler (app/api/auth/session) which
 * exchanges a Firebase ID token for an httpOnly session cookie.
 */
const SESSION_ENDPOINT = '/api/auth/session';

const sessionResponseSchema = z.object({
  redirectTo: z.enum([ROUTES.dashboard, ROUTES.onboarding]).catch(ROUTES.dashboard),
});

/** Creates the session cookie and returns where to send the user next. */
export async function createSessionCookie(idToken: string): Promise<string> {
  const response = await fetch(SESSION_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    throw new Error('Failed to create session');
  }

  const parsed = sessionResponseSchema.safeParse(await response.json().catch(() => null));
  return parsed.success ? parsed.data.redirectTo : ROUTES.dashboard;
}

export async function clearSessionCookie(): Promise<void> {
  await fetch(SESSION_ENDPOINT, { method: 'DELETE' });
}
