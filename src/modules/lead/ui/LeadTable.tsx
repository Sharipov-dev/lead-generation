import { formatDate } from '@/shared/lib/formatDate';
import { LeadStatusSelect } from './LeadStatusSelect';
import type { Lead } from '../model/types';

interface LeadTableProps {
  leads: Lead[];
}

export function LeadTable({ leads }: LeadTableProps) {
  if (leads.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-10 text-center text-gray-500">
        No leads yet. Submit the form on the landing page to see one here.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Message</th>
            <th className="px-4 py-3">Source</th>
            <th className="px-4 py-3">Created</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td className="px-4 py-3 font-medium text-gray-900">{lead.name}</td>
              <td className="px-4 py-3 text-gray-600">
                <div>{lead.email}</div>
                {lead.phone && <div className="text-xs text-gray-400">{lead.phone}</div>}
              </td>
              <td className="max-w-xs truncate px-4 py-3 text-gray-600">{lead.message ?? '—'}</td>
              <td className="px-4 py-3 text-gray-600">{lead.source}</td>
              <td className="px-4 py-3 whitespace-nowrap text-gray-600">{formatDate(lead.createdAt)}</td>
              <td className="px-4 py-3">
                <LeadStatusSelect leadId={lead.id} status={lead.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
