import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/services/auth/sessionCookie';
import { AUTH_ROUTES, PROTECTED_PATHS, ROUTES } from '@/shared/config/routes';

const authPaths: readonly string[] = AUTH_ROUTES;
const protectedPaths: readonly string[] = PROTECTED_PATHS;

function matches(paths: readonly string[], pathname: string): boolean {
  return paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/**
 * Fast, cookie-presence-only routing guard. It does NOT verify the cookie:
 * real verification happens in services/auth/getSession via the Admin SDK
 * inside the (protected) layout. This keeps the proxy cheap on every request.
 */
export function proxy(request: NextRequest) {
  const hasSession = Boolean(request.cookies.get(SESSION_COOKIE_NAME)?.value);
  const { pathname } = request.nextUrl;

  if (hasSession && matches(authPaths, pathname)) {
    return NextResponse.redirect(new URL(ROUTES.dashboard, request.url));
  }

  if (!hasSession && matches(protectedPaths, pathname)) {
    return NextResponse.redirect(new URL(ROUTES.login, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
};
