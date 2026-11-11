import 'server-only';
import { redirect } from 'next/navigation';
import { ROUTES } from '@/shared/config/routes';
import { getSession, type SessionUser } from './getSession';

/** Session guard for server components and server actions. Redirects to /login when unauthenticated. */
export async function requireSession(): Promise<SessionUser> {
  const user = await getSession();

  if (!user) {
    redirect(ROUTES.login);
  }

  return user;
}
