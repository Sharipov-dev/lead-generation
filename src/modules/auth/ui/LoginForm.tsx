'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/shared/config/routes';
import { signInWithEmail, signInWithGoogle, signUpWithEmail } from '../api/auth.api';
import type { AuthResult } from '../model/types';

export type AuthMode = 'signIn' | 'signUp';

const COPY: Record<AuthMode, { label: string; title: [string, string]; lead: string; submit: string }> = {
  signIn: {
    label: 'SIGN IN',
    title: ['Welcome', 'back.'],
    lead: 'Pick up where you left off. Your search profile and leads are waiting.',
    submit: 'Sign in',
  },
  signUp: {
    label: 'CREATE ACCOUNT',
    title: ['Start finding', 'your next clients.'],
    lead: 'Create an account, answer a few questions about what you sell, and we’ll find local businesses that need it.',
    submit: 'Create account',
  },
};

const inputClass =
  'w-full min-h-11 rounded-[3px] border border-ls-line bg-white px-3.5 py-2.5 text-[15px] text-ls-ink ' +
  'placeholder:text-ls-soft focus:outline-2 focus:outline-offset-1 focus:outline-ls-plum';

const buttonBase =
  'inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-[3px] px-[18px] ' +
  'text-[14px] font-medium disabled:cursor-not-allowed';

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

/** Sign in / sign up with Google or email + password. New users land on onboarding via the (protected) gate. */
export function LoginForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const copy = COPY[mode];

  async function handle(flow: () => Promise<AuthResult>) {
    setError(null);
    setLoading(true);

    const result = await flow();

    if (!result.ok) {
      setError(result.error ?? 'Authentication failed.');
      setLoading(false);
      return;
    }

    router.push(result.redirectTo ?? ROUTES.dashboard);
    router.refresh();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const credentials = { email, password };
    void handle(() => (mode === 'signIn' ? signInWithEmail(credentials) : signUpWithEmail(credentials)));
  }

  return (
    <div className="w-full max-w-[420px]">
      <span className="font-ls-mono text-[11px] tracking-[0.08em] text-ls-muted">{copy.label}</span>
      <h1 className="mt-3 mb-0 text-[clamp(34px,3.6vw,46px)] leading-[1.02] font-normal tracking-[-0.05em]">
        {copy.title[0]} <span className="text-ls-soft">{copy.title[1]}</span>
      </h1>
      <p className="mt-3.5 text-[15px] leading-[1.55] text-ls-muted">{copy.lead}</p>

      <button
        type="button"
        disabled={loading}
        onClick={() => void handle(signInWithGoogle)}
        className={`${buttonBase} mt-8 border border-ls-sage bg-white text-ls-ink hover:border-ls-ink disabled:opacity-60`}
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <div className="my-6 flex items-center gap-3 font-ls-mono text-[11px] text-ls-soft" aria-hidden="true">
        <span className="h-px flex-1 bg-ls-rule" />
        OR WITH EMAIL
        <span className="h-px flex-1 bg-ls-rule" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-[13px] font-medium">Email</span>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
            className={inputClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[13px] font-medium">Password</span>
          <input
            type="password"
            autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === 'signUp' ? 'At least 6 characters' : '••••••••'}
            minLength={6}
            required
            className={inputClass}
          />
        </label>

        {error && (
          <div role="alert" className="rounded-lg border border-[#F0C4A8] bg-[#FBE4D6] px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#8A3610]">
            {error}
          </div>
        )}

        <button type="submit" disabled={loading} className={`${buttonBase} mt-1 border-0 bg-ls-plum text-white disabled:bg-ls-disabled`}>
          {loading ? 'One moment…' : copy.submit}
        </button>
      </form>

      <p className="mt-6 text-[13.5px] text-ls-muted">
        {mode === 'signIn' ? 'New to leadscout? ' : 'Already have an account? '}
        <Link
          href={mode === 'signIn' ? ROUTES.signup : ROUTES.login}
          className="font-medium text-ls-plum underline decoration-ls-orchid underline-offset-[3px]"
        >
          {mode === 'signIn' ? 'Create an account' : 'Sign in'}
        </Link>
      </p>
    </div>
  );
}
