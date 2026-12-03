import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';
import { getAdminAuth } from '@/services/firebase/admin';
import {
  SESSION_COOKIE_NAME,
  SESSION_DURATION_MS,
  sessionCookieOptions,
} from '@/services/auth/sessionCookie';
import { getSearchProfile } from '@/modules/searchProfile';
import { serverEnv } from '@/shared/config/env.server';
import { ROUTES } from '@/shared/config/routes';

/** Exchange a Firebase ID token for an httpOnly session cookie. */
export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const idToken =
    typeof body === 'object' && body !== null && 'idToken' in body && typeof body.idToken === 'string'
      ? body.idToken
      : null;

  if (!idToken) {
    return NextResponse.json({ error: 'Missing idToken' }, { status: 400 });
  }

  let uid: string;
  try {
    const sessionCookie = await getAdminAuth().createSessionCookie(idToken, {
      expiresIn: SESSION_DURATION_MS,
    });
    uid = (await getAdminAuth().verifyIdToken(idToken)).uid;

    const cookieStore = await cookies();
    cookieStore.set(
      SESSION_COOKIE_NAME,
      sessionCookie,
      sessionCookieOptions(serverEnv.NODE_ENV === 'production'),
    );
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  return NextResponse.json({ ok: true, redirectTo: await landingRouteFor(uid) });
}

/**
 * Where the client should go right after sign-in, so a user who hasn't finished
 * onboarding goes straight there instead of flashing the dashboard shell first.
 * The (protected) layout gate still enforces this; this only picks the first hop.
 */
async function landingRouteFor(uid: string): Promise<string> {
  try {
    const profile = await getSearchProfile(uid);
    return profile?.completedAt ? ROUTES.dashboard : ROUTES.onboarding;
  } catch {
    return ROUTES.dashboard;
  }
}

/** Clear the session cookie. */
export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return NextResponse.json({ ok: true });
}
