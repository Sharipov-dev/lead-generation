# ADR-002: Firebase Auth with Server Session Cookies

## Status
Accepted

## Context
Firebase Auth keeps its session in the browser (IndexedDB), which Server Components and the proxy cannot read. Protected pages must be rendered on the server.

## Decision
After a client-side Firebase sign-in, the ID token is exchanged for a Firebase **session cookie** (`adminAuth.createSessionCookie`) stored as httpOnly `__session`. Server code verifies it with `verifySessionCookie`. The proxy checks only cookie presence; `requireSession()` is authoritative.

## Alternatives
- **Send the ID token on every request (Bearer header)** — rejected: unusable for server-rendered navigation; token expires hourly.
- **Verify the cookie in the proxy** — rejected: would load `firebase-admin` on every request; layout + page verification is sufficient and cheaper.
- **Third-party auth (NextAuth, Clerk)** — rejected: Firebase Auth is already part of the chosen backend.

## Consequences
+ Works with Server Components, route handlers, server actions.
+ Secrets stay on the server; cookie is httpOnly.
− Sessions are not revoked instantly (see auth-flow.md → Revocation).
− Users must hit `/api/auth/session` after sign-in; this is encapsulated in `modules/auth/api/auth.api.ts`.
