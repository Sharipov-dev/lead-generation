import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getSearchProfile } from '@/modules/searchProfile';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import { PageShell } from '@/widgets/PageShell';

/**
 * Session access reads cookies (runtime data). With Cache Components enabled
 * it must live under a Suspense boundary so the static shell can stream.
 * Users who haven't finished onboarding are sent there first; /onboarding lives
 * in the (onboarding) group, outside this layout, so this can't loop.
 */
async function SessionGate({ children }: { children: React.ReactNode }) {
  const user = await requireSession();

  const profile = await getSearchProfile(user.uid);
  if (!profile?.completedAt) redirect(ROUTES.onboarding);

  return <PageShell email={user.email}>{children}</PageShell>;
}

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<PageShell>{null}</PageShell>}>
      <SessionGate>{children}</SessionGate>
    </Suspense>
  );
}
