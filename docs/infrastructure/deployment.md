# Deployment

## Firebase (one-time)

1. Create a project in the Firebase Console.
2. **Authentication → Sign-in method**: enable *Email/Password*; optionally *Google*.
3. **Firestore Database**: create (production mode).
4. **Authentication → Settings → Authorized domains**: add your Vercel domain(s) so Google sign-in works there.
5. Push rules and indexes:
   ```bash
   firebase login
   firebase use <project-id>          # writes .firebaserc (git-ignored)
   firebase deploy --only firestore
   ```

## Vercel

1. Import the Git repository in Vercel. Framework preset *Next.js* is auto-detected.
2. Settings → Environment Variables: add every variable from `.env.example` (see [environment.md](./environment.md)). Paste `FIREBASE_PRIVATE_KEY` as a single line with `\n` sequences, in quotes.
3. Deploy. `npm run build` runs type checking; the build fails if env validation fails at prerender time.

`src/proxy.ts` and all routes run on the Node.js runtime (required by Cache Components and `firebase-admin`).

## Local

```bash
npm run dev      # http://localhost:3000
npm run build && npm start
```

`GET /api/health` returns `{ "status": "ok", "timestamp": ... }` for uptime checks.

## Route map

| Route | Rendering |
|---|---|
| `/`, `/login` | static |
| `/dashboard`, `/settings` | partial prerender: static shell + streamed, session-gated content |
| `/api/auth/session`, `/api/health` | dynamic |
