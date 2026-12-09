# Architecture Overview

## Layered Architecture

```
┌─────────────────────────────────────────┐
│  app/                                   │  Routing, layouts, route handlers
│  (public) │ (auth) │ (protected) │ api  │  + proxy.ts (routing guard)
│  (onboarding) │ (search)                │
├─────────────────────────────────────────┤
│  widgets/                               │  Layout composition
│  Header │ Sidebar │ PageShell │ Landing │  (no business logic)
├─────────────────────────────────────────┤
│  modules/                               │  Domain logic
│  auth/ │ searchProfile/ │ search/       │  api, actions, model, ui, lib
├─────────────────────────────────────────┤
│  services/                              │  Infrastructure
│  firebase/ │ auth/ │ api/               │  Firebase SDKs, session, lead API client
├─────────────────────────────────────────┤
│  shared/                                │  Cross-cutting
│  ui/ │ config/ │ lib/ │ hooks/          │  Reusable, domain-agnostic
└─────────────────────────────────────────┘
```

Dependency direction is strictly downwards: `app → widgets → modules → services → shared`.

## Layer Responsibilities

### `app/` — Routing
- Route groups `(public)`, `(auth)`, `(onboarding)`, `(protected)`, `(search)` give each area its own layout and access rules without affecting URLs.
- Pages are thin: they compose module UI and call module API functions inside `<Suspense>`.
- `api/auth/session` exchanges a Firebase ID token for an httpOnly session cookie.
- `src/proxy.ts` (Next 16 replacement for middleware) redirects based on cookie presence only.

### `widgets/` — Composition
- Header, Sidebar, PageShell. Receive data as props. The Header is the only widget that calls a module (`signOut`).
- Landing: the sections of the landing page (`/`), with illustrative sample data (`sampleData.ts`).

### `modules/` — Domain
- `auth/`: login form, Firebase client auth flows, session cookie sync.
- `searchProfile/`: 7-step onboarding; reads and writes `/search-profile` on the lead API.
- `search/`: search runs on the lead API (`/search-runs`): Scanning screen, lead table, dashboard list and quota.
- Modules never import each other.

### `services/` — Infrastructure
- `firebase/client.ts`: Web SDK, auth only.
- `firebase/admin.ts`: Admin SDK (server-only), auth only, lazily initialised.
- `auth/`: session cookie constants, `getSession()`, `requireSession()`.
- `api/backend.ts`: server-only client for the lead API (`LEAD_API_URL`), typed errors per status.

### `shared/` — Cross-cutting
- `ui/` (Button, ScoutFrame, `styles.ts` with the text-field class), `config/` (env, routes), `lib/` (formatDate, formatCount, joinList), `hooks/` (empty for now).

## Backend

App data (search profile, skip list, search runs, found places) lives in the lead API (NestJS + Postgres, repo `lead-generation-clean`). Firebase Auth issues identities; the Next.js server (Server Components, Server Actions, Route Handlers) is the only client of the API and forwards the user's session cookie (`services/api/backend.ts`).

## Scaling Strategy

- New domain → `modules/<name>/`.
- New page → the matching route group; add to `ROUTES`.
- New infrastructure (Storage, Cloud Functions, email) → `services/<name>/`.
- Client-side data fetching, if ever needed → a Route Handler in `app/api/` that calls the module API, plus a query hook in the module.
