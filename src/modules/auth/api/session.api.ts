/**
 * Talks to our own Next.js route handler (app/api/auth/session) which
 * exchanges a Firebase ID token for an httpOnly session cookie.
 */
const SESSION_ENDPOINT = '/api/auth/session';

export async function createSessionCookie(idToken: string): Promise<void> {
  const response = await fetch(SESSION_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    throw new Error('Failed to create session');
  }
}

export async function clearSessionCookie(): Promise<void> {
  await fetch(SESSION_ENDPOINT, { method: 'DELETE' });
}
