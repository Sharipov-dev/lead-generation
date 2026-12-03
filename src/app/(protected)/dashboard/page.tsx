import { Suspense } from 'react';
import {
  getPlaceQuota, isActiveRun, listSearchRuns, QuotaSummary, SearchRunList, StartSearchButton,
} from '@/modules/search';
import { requireSession } from '@/services/auth/requireSession';

/** How many of the latest runs the dashboard lists. */
const LATEST_RUNS = 10;

/**
 * Pages verify the session themselves before touching data: the layout guard
 * protects navigation, this call protects the data (and marks the render as request-time).
 */
async function Searches() {
  await requireSession();
  const [runs, quota] = await Promise.all([listSearchRuns(), getPlaceQuota()]);
  const running = runs.some(isActiveRun);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <section className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-gray-900">Latest searches</h2>
          <StartSearchButton disabled={running || quota.remaining === 0} />
        </div>
        {running && <p className="text-sm text-gray-500">A search is running. You can start a new one when it finishes.</p>}
        <SearchRunList runs={runs.slice(0, LATEST_RUNS)} />
      </section>
      <aside>
        <QuotaSummary quota={quota} />
      </aside>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
      <Suspense fallback={<p className="text-gray-500">Loading searches...</p>}>
        <Searches />
      </Suspense>
    </div>
  );
}
