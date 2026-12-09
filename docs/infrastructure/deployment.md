# Deployment

## Firebase (one-time)

Firebase is used for sign-in only.

1. Create a project in the Firebase Console.
2. **Authentication → Sign-in method**: enable *Email/Password*; optionally *Google*.
3. **Authentication → Settings → Authorized domains**: add your Vercel domain(s) so Google sign-in works there.

## Vercel

1. Import the Git repository in Vercel. Framework preset *Next.js* is auto-detected.
2. Settings → Environment Variables: add every variable from `.env.example` (see [environment.md](./environment.md)). Paste `FIREBASE_PRIVATE_KEY` as a single line with `\n` sequences, in quotes. `LEAD_API_URL` must be the base URL of a lead API (repo `lead-generation-clean`) that the Next server can reach.
3. Deploy. `npm run build` runs type checking; the build fails if env validation fails at prerender time.

`src/proxy.ts` and all routes run on the Node.js runtime (required by Cache Components and `firebase-admin`).

## Local

```bash
npm run dev      # http://localhost:3000
npm run build && npm start
```

The lead API must be running at `LEAD_API_URL`. Both apps default to port 3000 locally, so run the API on another port (`PORT=3001` in its `.env`).

`GET /api/health` returns `{ "status": "ok", "timestamp": ... }` for uptime checks.

## Route map

| Route | Rendering |
|---|---|
| `/`, `/login`, `/signup` | static |
| `/dashboard`, `/settings`, `/onboarding`, `/searches/:id`, `/searches/:id/leads` | partial prerender: static shell + streamed, session-gated content |
| `/api/auth/session`, `/api/health` | dynamic |
