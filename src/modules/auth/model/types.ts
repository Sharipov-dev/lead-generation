export interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthSuccess {
  ok: true;
  /** Where to go after a successful sign-in (onboarding until it is completed). */
  redirectTo: string;
}

export type AuthResult = AuthSuccess | { ok: false; error: string };
