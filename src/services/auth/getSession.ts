import 'server-only';
import { cookies } from 'next/headers';
import { getAdminAuth } from '@/services/firebase/admin';
import { SESSION_COOKIE_NAME } from './sessionCookie';

export interface SessionUser {
  uid: string;
  email: string | null;
  name: string | null;
  picture: string | null;
}

/**
 * Reads the session cookie and verifies it with the Admin SDK.
 * Returns null when there is no cookie or it is invalid/expired.
 */
export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) return null;

  try {
    const claims = await getAdminAuth().verifySessionCookie(sessionCookie);
    return {
      uid: claims.uid,
      email: claims.email ?? null,
      name: typeof claims.name === 'string' ? claims.name : null,
      picture: typeof claims.picture === 'string' ? claims.picture : null,
    };
  } catch {
    return null;
  }
}
