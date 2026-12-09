export const ROUTES = {
  landing: '/',
  login: '/login',
  signup: '/signup',
  dashboard: '/dashboard',
  onboarding: '/onboarding',
  settings: '/settings',
  /** Search runs; a run's pages live below it. */
  searches: '/searches',
  /** Scanning screen of one search run (progress, polls the API). */
  searchRun: (runId: string) => `/searches/${encodeURIComponent(runId)}`,
  /** Lead table of a finished search run. */
  searchRunLeads: (runId: string) => `/searches/${encodeURIComponent(runId)}/leads`,
  /** Route handler that exchanges a Firebase ID token for the session cookie (POST) and clears it (DELETE). */
  sessionApi: '/api/auth/session',
} as const;

/** Auth-only routes: redirect to dashboard if already logged in */
export const AUTH_ROUTES = [ROUTES.login, ROUTES.signup] as const;

/** Protected routes (and everything below them): redirect to login if not logged in */
export const PROTECTED_PATHS = [ROUTES.dashboard, ROUTES.onboarding, ROUTES.settings, ROUTES.searches] as const;
