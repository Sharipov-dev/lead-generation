import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { getSearchRun, hasLeads, ScanningView } from '@/modules/search';
import { getSearchProfile } from '@/modules/searchProfile';
import { requireSession } from '@/services/auth/requireSession';
import { ROUTES } from '@/shared/config/routes';
import { ScoutFrame } from '@/shared/ui/ScoutFrame';

interface Params {
  params: Promise<{ id: string }>;
}

async function Scanning({ params }: Params) {
  await requireSession();
  const { id } = await params;
  const [run, profile] = await Promise.all([getSearchRun(id), getSearchProfile()]);

  if (!run) notFound();
  if (hasLeads(run)) redirect(ROUTES.searchRunLeads(run.id));

  const areas = (profile?.areas ?? []).map((a) => ({ name: a.city, radiusKm: a.radiusKm }));
  return <ScanningView initialRun={run} areas={areas} />;
}

/** Scanning screen of one search run; polls the run until it finishes, then opens its leads. */
export default function SearchRunPage({ params }: Params) {
  return (
    <Suspense fallback={<ScoutFrame>{null}</ScoutFrame>}>
      <Scanning params={params} />
    </Suspense>
  );
}
