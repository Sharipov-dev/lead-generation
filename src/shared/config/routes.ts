export const ROUTES = {
  landing: '/',
  login: '/login',
  signup: '/signup',
  dashboard: '/dashboard',
  onboarding: '/onboarding',
  settings: '/settings',
} as const;

/** Auth-only routes: redirect to dashboard if already logged in */
export const AUTH_ROUTES = [ROUTES.login, ROUTES.signup] as const;

/** Protected routes: redirect to login if not logged in */
export const PROTECTED_PATHS = [ROUTES.dashboard, ROUTES.onboarding, ROUTES.settings] as const;
