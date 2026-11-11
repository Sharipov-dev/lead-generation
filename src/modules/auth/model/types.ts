export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
}
