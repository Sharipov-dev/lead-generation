import type { PlaceQuota } from '../model/types';

const monthFormatter = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

/** Monthly quota of delivered places: used / limit with a bar. */
export function QuotaSummary({ quota }: { quota: PlaceQuota }) {
  const share = quota.monthlyLimit > 0 ? Math.min(1, quota.used / quota.monthlyLimit) : 1;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-gray-700">Leads this month</span>
        <span className="text-xs text-gray-500">since {monthFormatter.format(quota.periodStart)}</span>
      </div>
      <div className="mt-2 text-2xl font-semibold text-gray-900">
        {quota.used} <span className="text-base font-normal text-gray-500">/ {quota.monthlyLimit}</span>
      </div>
      <div
        role="progressbar"
        aria-label="Monthly quota used"
        aria-valuemin={0}
        aria-valuemax={quota.monthlyLimit}
        aria-valuenow={quota.used}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-100"
      >
        <div className={`h-full rounded-full ${share >= 1 ? 'bg-red-500' : 'bg-blue-600'}`} style={{ width: `${share * 100}%` }} />
      </div>
      <p className="mt-2 text-xs text-gray-500">
        {quota.remaining > 0 ? `${quota.remaining} left` : 'Quota used up — it resets next month.'}
      </p>
    </div>
  );
}
