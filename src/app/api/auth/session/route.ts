import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';
import { getAdminAuth } from '@/services/firebase/admin';
import {
  SESSION_COOKIE_NAME,
  SESSION_DURATION_MS,
  sessionCookieOptions,
} from '@/services/auth/sessionCookie';
import { serverEnv } from '@/shared/config/env.server';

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

  try {
    const sessionCookie = await getAdminAuth().createSessionCookie(idToken, {
      expiresIn: SESSION_DURATION_MS,
    });

    const cookieStore = await cookies();
    cookieStore.set(
      SESSION_COOKIE_NAME,
      sessionCookie,
      sessionCookieOptions(serverEnv.NODE_ENV === 'production'),
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }
}

/** Clear the session cookie. */
export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return NextResponse.json({ ok: true });
}
