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

  let sessionCookie: string;
  try {
    sessionCookie = await getAdminAuth().createSessionCookie(idToken, {
      expiresIn: SESSION_DURATION_MS,
    });

    const cookieStore = await cookies();
    cookieStore.set(
      SESSION_COOKIE_NAME,
      sessionCookie,
      sessionCookieOptions(serverEnv.NODE_ENV === 'production'),
    );
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  return NextResponse.json({ ok: true, redirectTo: await landingRouteFor(sessionCookie) });
}

/**
 * Where the client should go right after sign-in, so a user who hasn't finished
 * onboarding goes straight there instead of flashing the dashboard shell first.
 * The (protected) layout gate still enforces this; this only picks the first hop.
 * The new cookie isn't on this request yet, so it is passed to the API explicitly.
 */
async function landingRouteFor(sessionCookie: string): Promise<string> {
  try {
    const profile = await getSearchProfile({ credential: sessionCookie });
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
