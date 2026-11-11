# Lead Generation

Next.js 16 frontend with Firebase (Auth + Firestore) as the backend, deployed to Vercel.

## Quick start

```bash
cp .env.example .env.local   # fill in Firebase web config + service account
npm install
npm run dev
```

Firebase setup: enable **Email/Password** (and optionally **Google**) in Authentication → Sign-in method, create a **Firestore** database, then `firebase use <project>` and `firebase deploy --only firestore:rules`.

## Documentation

See [`docs/README.md`](./docs/README.md) for architecture, auth flow, data flow, conventions and deployment. AI-assistant rules live in [`CLAUDE.md`](./CLAUDE.md).

## Structure

```
src/
  app/        → Routes, layouts, route handlers (+ proxy.ts beside it)
  modules/    → Domain logic (auth, lead)
  services/   → Infrastructure (firebase, auth/session)
  shared/     → UI components, config, utilities
  widgets/    → Layout blocks (Header, Sidebar, PageShell)
```
