/**
 * Session cookie constants. Kept free of firebase-admin imports so that
 * src/proxy.ts can use them without pulling the Admin SDK into the proxy.
 */
export const SESSION_COOKIE_NAME = '__session';

/** 5 days. Firebase allows session cookies up to 14 days. */
export const SESSION_DURATION_MS = 5 * 24 * 60 * 60 * 1000;

export function sessionCookieOptions(isProduction: boolean) {
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: SESSION_DURATION_MS / 1000,
  };
}
