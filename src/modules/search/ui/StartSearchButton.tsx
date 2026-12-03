'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/shared/ui/Button';
import { ROUTES } from '@/shared/config/routes';
import { startSearchRunAction } from '../api/search.actions';

/** Starts a search run and opens its Scanning screen. Shows quota (402) and other errors inline. */
export function StartSearchButton({ disabled = false, label = 'Find new leads' }: { disabled?: boolean; label?: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function start() {
    setError(null);
    startTransition(async () => {
      const result = await startSearchRunAction();
      if (result.ok) router.push(ROUTES.searchRun(result.runId));
      else setError(result.message);
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button type="button" onClick={start} disabled={disabled || pending}>
        {pending ? 'Starting…' : label}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
