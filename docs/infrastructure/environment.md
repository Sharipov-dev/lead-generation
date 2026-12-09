# Environment Variables

## Public (bundled into the client) — `shared/config/env.ts`

| Variable | Source |
|---|---|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase Console → Project settings → Your apps → Web app |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | same (`<project>.firebaseapp.com`) |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | same |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | same |

These are public by design. They identify the project and are used for sign-in only; they do not grant data access. App data is protected by the session check on the server and in the lead API.

## Server secrets — `shared/config/env.server.ts`

| Variable | Source |
|---|---|
| `FIREBASE_PROJECT_ID` | service account JSON → `project_id` |
| `FIREBASE_CLIENT_EMAIL` | service account JSON → `client_email` |
| `FIREBASE_PRIVATE_KEY` | service account JSON → `private_key` (keep `\n` sequences; the loader restores newlines) |
| `LEAD_API_URL` | base URL of the lead API (NestJS, repo `lead-generation-clean`), e.g. `http://localhost:3001` locally |

Get the service account: Firebase Console → Project settings → Service accounts → *Generate new private key*. Never commit the JSON.

`env.server.ts` imports `server-only`, so importing it from a client component fails the build.

## Local

```bash
cp .env.example .env.local
```

Both schemas are validated with Zod on first import; a missing variable throws a descriptive error at startup.

## Adding a variable

1. Add it to `.env.example` and `.env.local`.
2. Add it to the matching Zod schema (`env.ts` or `env.server.ts`).
3. Add it in Vercel → Project → Settings → Environment Variables.
