import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getSearchProfile, listExclusions, OnboardingWizard } from '@/modules/searchProfile';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';

async function Onboarding() {
  const user = await requireSession();
  const [profile, exclusions] = await Promise.all([getSearchProfile(user.uid), listExclusions(user.uid)]);

  // Mirror of the (protected) layout gate: finished users never see the form again.
  if (profile?.completedAt) redirect(ROUTES.dashboard);

  return <OnboardingWizard profile={profile} skipListCount={exclusions.length} />;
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
