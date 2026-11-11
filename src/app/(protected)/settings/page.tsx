import { Suspense } from 'react';
import { requireSession } from '@/services/auth/requireSession';

async function Profile() {
  const user = await requireSession();

  return (
    <dl className="grid max-w-md grid-cols-[8rem_1fr] gap-y-2 text-sm">
      <dt className="text-gray-500">Email</dt>
      <dd className="text-gray-900">{user.email ?? '—'}</dd>
      <dt className="text-gray-500">Name</dt>
      <dd className="text-gray-900">{user.name ?? '—'}</dd>
      <dt className="text-gray-500">User ID</dt>
      <dd className="font-mono text-xs text-gray-900">{user.uid}</dd>
    </dl>
  );
}

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      <Suspense fallback={<p className="text-gray-500">Loading...</p>}>
        <Profile />
      </Suspense>
    </div>
  );
}
