import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { startSearchRunAction } from '@/modules/search';
import { getSearchProfile, listExclusions, OnboardingWizard } from '@/modules/searchProfile';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';

async function Onboarding() {
  await requireSession();
  const [profile, exclusions] = await Promise.all([getSearchProfile(), listExclusions()]);

  // Mirror of the (protected) layout gate: finished users never see the form again.
  if (profile?.completedAt) redirect(ROUTES.dashboard);

  // The final step starts the first search (search module), then opens its Scanning screen.
  return <OnboardingWizard profile={profile} skipListCount={exclusions.length} startSearch={startSearchRunAction} />;
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen p-1.5 lg:p-3">
          <div className="min-h-[calc(100vh-12px)] rounded-[10px] bg-ls-paper lg:min-h-[calc(100vh-24px)] lg:rounded-2xl" />
        </div>
      }
    >
      <Onboarding />
    </Suspense>
  );
}
