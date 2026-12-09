# Lead Generation

Next.js 16 frontend of the lead-generation app, deployed to Vercel. Firebase Auth handles sign-in; app data comes from our NestJS lead API (repo `lead-generation-clean`).

## Quick start

```bash
cp .env.example .env.local   # fill in Firebase web config, service account and LEAD_API_URL
npm install
npm run dev
```

Firebase setup: enable **Email/Password** (and optionally **Google**) in Authentication → Sign-in method.

The lead API must be running at `LEAD_API_URL`. Both apps default to port 3000 locally, so run the API on another port (e.g. 3001).

## Documentation

See [`docs/README.md`](./docs/README.md) for architecture, auth flow, data flow, conventions and deployment. AI-assistant rules live in [`CLAUDE.md`](./CLAUDE.md).

## Structure

```
src/
  app/        → Routes, layouts, route handlers (+ proxy.ts beside it)
  modules/    → Domain logic (auth, searchProfile, search)
  services/   → Infrastructure (firebase, auth/session, lead API client)
  shared/     → UI components, config, utilities
  widgets/    → Layout blocks (Header, Sidebar, PageShell) and the landing sections (Landing)
```
