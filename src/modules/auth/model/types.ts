export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  /** Where to go after a successful sign-in (onboarding until it is completed). */
  redirectTo?: string;
}
