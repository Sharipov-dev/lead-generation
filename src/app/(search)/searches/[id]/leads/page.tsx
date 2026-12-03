import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { getSearchRun, hasLeads, listRunPlaces, RunLeadsView } from '@/modules/search';
import { getSearchProfile } from '@/modules/searchProfile';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import { ScoutFrame } from '@/shared/ui/ScoutFrame';

interface Params {
  params: Promise<{ id: string }>;
}

async function Leads({ params }: Params) {
  await requireSession();
  const { id } = await params;
  const run = await getSearchRun(id);

  if (!run) notFound();
  // Still running or failed: the Scanning screen shows progress / the retry.
  if (!hasLeads(run)) redirect(ROUTES.searchRun(run.id));

  const [places, profile] = await Promise.all([listRunPlaces(run.id), getSearchProfile()]);

  return (
    <RunLeadsView
      run={run}
      places={places}
      areaNames={(profile?.areas ?? []).map((a) => a.city)}
      industries={profile?.industries ?? []}
    />
  );
}

/** Lead table of a finished search run. */
export default function SearchRunLeadsPage({ params }: Params) {
  return (
    <ScoutFrame wide logoHref={ROUTES.dashboard}>
      <Suspense fallback={<p className="text-[15px] text-ls-muted">Loading leads…</p>}>
        <Leads params={params} />
      </Suspense>
    </ScoutFrame>
  );
}
