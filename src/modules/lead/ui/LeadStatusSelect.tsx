'use client';

import { useTransition } from 'react';
import { updateLeadStatusAction } from '../api/lead.actions';
import { LEAD_STATUSES, type LeadStatus } from '../model/types';

interface LeadStatusSelectProps {
  leadId: string;
  status: LeadStatus;
}

export function LeadStatusSelect({ leadId, status }: LeadStatusSelectProps) {
  const [pending, startTransition] = useTransition();

  return (
    <select
      value={status}
      disabled={pending}
      onChange={(e) => startTransition(() => updateLeadStatusAction(leadId, e.target.value))}
      className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm capitalize disabled:opacity-50"
    >
      {LEAD_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
