import 'server-only';
import { cookies } from 'next/headers';
import type { z } from 'zod';
import { SESSION_COOKIE_NAME } from '@/services/auth/sessionCookie';
import { serverEnv } from '@/shared/config/env.server';

/**
 * Server-side client for our NestJS API (`LEAD_API_URL`).
 *
 * Every call is authenticated with the user's Firebase session cookie (`__session`), sent as
 * `Authorization: Bearer <cookie>`; the API accepts both ID tokens and session cookies.
 * Calls run on the Next server only (Server Components, Server Actions, Route Handlers),
 * so the browser never talks to the API and no CORS is involved.
 */

const TIMEOUT_MS = 15_000;

/** Any non-2xx answer from the API. `status` is the HTTP status, `message` the API's message. */
export class BackendError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly body: unknown = null,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

/** 400: the request failed validation or a precondition (e.g. onboarding not finished). */
export class BackendBadRequestError extends BackendError {}
/** 401: no credential, or the API rejected it (expired / revoked session). */
export class BackendUnauthorizedError extends BackendError {}
/** 402: the monthly quota is used up. */
export class BackendQuotaError extends BackendError {}
/** 404: not found, or not owned by the signed-in user. */
export class BackendNotFoundError extends BackendError {}
/** 409: conflicts with the current state (e.g. a search is already running). */
export class BackendConflictError extends BackendError {}
/** The API could not be reached, timed out or answered with a body we could not parse. */
export class BackendUnavailableError extends BackendError {}

const ERRORS: Record<number, typeof BackendError> = {
  400: BackendBadRequestError,
  401: BackendUnauthorizedError,
  402: BackendQuotaError,
  404: BackendNotFoundError,
  409: BackendConflictError,
};

export interface BackendRequestOptions<T> {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  /** Validates the response body. Omit for empty responses (204). */
  schema?: z.ZodType<T>;
  /** Credential to send instead of the request's session cookie (e.g. right after sign-in). */
  credential?: string;
}

async function sessionCredential(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
}

/** Nest errors look like `{ statusCode, message, error }`; `message` may be a string or a list. */
function errorMessage(body: unknown, fallback: string): string {
  if (typeof body === 'object' && body !== null && 'message' in body) {
    const { message } = body;
    if (typeof message === 'string' && message) return message;
    if (Array.isArray(message) && typeof message[0] === 'string') return message[0];
  }
  return fallback;
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function backendRequest<T>(path: string, options: BackendRequestOptions<T> & { schema: z.ZodType<T> }): Promise<T>;
export async function backendRequest(path: string, options?: BackendRequestOptions<never>): Promise<void>;
export async function backendRequest<T>(path: string, options: BackendRequestOptions<T> = {}): Promise<T | void> {
  const { method = 'GET', body, schema, credential } = options;

  const token = credential ?? (await sessionCredential());
  if (!token) throw new BackendUnauthorizedError(401, 'Not signed in');

  const headers: Record<string, string> = { Authorization: `Bearer ${token}`, Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let response: Response;
  try {
    response = await fetch(`${serverEnv.LEAD_API_URL.replace(/\/+$/, '')}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    throw new BackendUnavailableError(503, 'The lead API is not reachable', error instanceof Error ? error.message : null);
  }

  const payload = await readJson(response);

  if (!response.ok) {
    const ErrorClass = ERRORS[response.status] ?? BackendError;
    throw new ErrorClass(response.status, errorMessage(payload, `Lead API error ${response.status}`), payload);
  }

  if (!schema) return;

  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    throw new BackendUnavailableError(502, `Unexpected response from ${method} ${path}`, parsed.error.issues);
  }
  return parsed.data;
}
