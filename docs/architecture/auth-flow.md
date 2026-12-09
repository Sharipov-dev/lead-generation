# Authentication Flow

```
┌──────────┐   1. sign in    ┌──────────────┐
│ Browser  │────────────────▶│ Firebase Auth│
│ (Web SDK)│◀────────────────│              │
└────┬─────┘   2. ID token   └──────────────┘
     │ 3. POST /api/auth/session { idToken }
     ▼
┌──────────────────┐  4. verify + createSessionCookie  ┌──────────────┐
│ Next.js (Vercel) │──────────────────────────────────▶│ Admin SDK    │
│ route handler    │◀──────────────────────────────────│              │
└────┬─────────────┘  5. Set-Cookie: __session (httpOnly)└─────────────┘
     │
     ▼ subsequent requests carry the cookie
┌──────────────────┐
│ proxy.ts         │  cookie present?  → routing redirects only
│ requireSession() │  verifySessionCookie → SessionUser (authoritative)
└──────────────────┘
```

## Login

1. `LoginForm` calls `signInWithEmail` / `signUpWithEmail` / `signInWithGoogle` from `modules/auth/api/auth.api.ts`.
2. The Firebase Web SDK authenticates and returns a `UserCredential`.
3. `createSessionCookie(idToken)` posts the ID token to `app/api/auth/session`.
4. The handler verifies the token with `getAdminAuth().createSessionCookie()` and sets `__session` (httpOnly, `sameSite=lax`, 5 days).
5. `router.push(result.redirectTo)` + `router.refresh()`. The handler answers with `redirectTo`: the dashboard, or onboarding until it is completed.

## Session on the server

- `services/auth/getSession.ts` reads `__session` with `cookies()` and calls `verifySessionCookie`. Invalid or missing → `null`.
- `services/auth/requireSession.ts` wraps it and `redirect(ROUTES.login)`s.
- Because `cookies()` is runtime data, callers must sit under `<Suspense>` (Cache Components). The `(protected)` layout wraps `SessionGate` in Suspense; pages wrap their async data component.

## Two guards, two jobs

| Guard | Where | Checks | Protects |
|---|---|---|---|
| `proxy.ts` | every non-static request | cookie exists (no verification) | navigation UX: `/login` ↔ `/dashboard` redirects |
| `requireSession()` | `(protected)/layout.tsx`, every protected page, every protected server action | cookie is valid (Admin SDK) | data |

The proxy runs on Node (Next 16) but deliberately does not import `firebase-admin`; `services/auth/sessionCookie.ts` keeps the cookie name free of SDK imports for that reason.

## Lead API

The NestJS API's `FirebaseAuthGuard` accepts a Firebase ID token or a session cookie. `services/api/backend.ts`
sends the request's `__session` cookie as `Authorization: Bearer <cookie>`, so the API sees the same user as
`requireSession()`. Right after sign-in the cookie is not on the request yet, so `POST /api/auth/session` passes the
new cookie explicitly (`getSearchProfile({ credential })`) to pick the landing route.

## Logout

`Header` → `signOut()` (`modules/auth`) → `firebaseSignOut()` + `DELETE /api/auth/session` → redirect to `/login`.

## Revocation

`verifySessionCookie` is called without `checkRevoked` to avoid a network round-trip on every render. Sessions therefore remain valid until expiry (5 days) even after a password change. Pass `true` in `getSession.ts` if stricter behaviour is required.
