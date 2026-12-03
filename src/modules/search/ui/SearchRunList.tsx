import Link from 'next/link';
import { ROUTES } from '@/shared/config/routes';
import { formatDate } from '@/shared/lib/formatDate';
import { hasLeads, isActiveRun, STAGE_LABELS, STATUS_LABELS } from '../lib/describeRun';
import type { SearchRun, SearchRunStatus } from '../model/types';

const STATUS_STYLES: Record<SearchRunStatus, string> = {
  queued: 'bg-gray-100 text-gray-700',
  running: 'bg-blue-50 text-blue-700',
  done: 'bg-green-50 text-green-700',
  exhausted: 'bg-amber-50 text-amber-800',
  failed: 'bg-red-50 text-red-700',
};

/** The user's latest search runs, each linking to its progress or its lead table. */
export function SearchRunList({ runs }: { runs: SearchRun[] }) {
  if (runs.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-10 text-center text-gray-500">
        No searches yet. Start one to get your first leads.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-100 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      {runs.map((run) => {
        const href = hasLeads(run) ? ROUTES.searchRunLeads(run.id) : ROUTES.searchRun(run.id);
        const detail = isActiveRun(run)
          ? STAGE_LABELS[run.progress.stage]
          : `${run.delivered} of ${run.requested} leads delivered`;
        return (
          <li key={run.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
            <div className="min-w-0">
              <div className="font-medium text-gray-900">{formatDate(run.createdAt)}</div>
              <div className="text-gray-500">{detail}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[run.status]}`}>
                {STATUS_LABELS[run.status]}
              </span>
              <Link href={href} className="font-medium text-blue-600 hover:text-blue-700">
                {hasLeads(run) ? 'Open leads' : isActiveRun(run) ? 'View progress' : 'Details'}
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
