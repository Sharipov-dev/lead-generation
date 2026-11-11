import { Suspense } from 'react';
import { listLeads, LeadTable } from '@/modules/lead';
import { requireSession } from '@/services/auth/requireSession';

/**
 * Pages verify the session themselves before touching data: the layout guard
 * protects navigation, this call protects the data (and marks the render as request-time).
 */
async function Leads() {
  await requireSession();
  const leads = await listLeads();
  return <LeadTable leads={leads} />;
}

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Leads</h1>
      <Suspense fallback={<p className="text-gray-500">Loading leads...</p>}>
        <Leads />
      </Suspense>
    </div>
  );
}
