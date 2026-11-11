'use client';

import { useActionState } from 'react';
import { Button } from '@/shared/ui/Button';
import { Input, Textarea } from '@/shared/ui/Input';
import { submitLeadAction, type SubmitLeadState } from '../api/lead.actions';

const initialState: SubmitLeadState = { status: 'idle' };

export function LeadCaptureForm() {
  const [state, action, pending] = useActionState(submitLeadAction, initialState);

  if (state.status === 'success') {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 text-center text-green-800">
        {state.message}
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <Input id="name" name="name" label="Name" autoComplete="name" required />
      <Input id="email" name="email" label="Email" type="email" autoComplete="email" required />
      <Input id="phone" name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
      <Textarea id="message" name="message" label="Message (optional)" rows={3} />

      {state.status === 'error' && (
        <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{state.message}</div>
      )}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? 'Sending...' : 'Request a call'}
      </Button>
    </form>
  );
}
