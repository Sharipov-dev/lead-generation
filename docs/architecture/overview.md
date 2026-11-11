# Architecture Overview

## Layered Architecture

```
┌─────────────────────────────────────────┐
│  app/                                   │  Routing, layouts, route handlers
│  (public) │ (auth) │ (protected) │ api  │  + proxy.ts (routing guard)
├─────────────────────────────────────────┤
│  widgets/                               │  Layout composition
│  Header │ Sidebar │ PageShell           │  (no business logic)
├─────────────────────────────────────────┤
│  modules/                               │  Domain logic
│  auth/ │ lead/                          │  api, actions, model, ui, lib
├─────────────────────────────────────────┤
│  services/                              │  Infrastructure
│  firebase/ │ auth/                      │  Admin/client SDK, session
├─────────────────────────────────────────┤
│  shared/                                │  Cross-cutting
│  ui/ │ config/ │ lib/ │ hooks/          │  Reusable, domain-agnostic
└─────────────────────────────────────────┘
```

Dependency direction is strictly downwards: `app → widgets → modules → services → shared`.

## Layer Responsibilities

### `app/` — Routing
- Route groups `(public)`, `(auth)`, `(protected)` give each area its own layout and access rules without affecting URLs.
- Pages are thin: they compose module UI and call module API functions inside `<Suspense>`.
- `api/auth/session` exchanges a Firebase ID token for an httpOnly session cookie.
- `src/proxy.ts` (Next 16 replacement for middleware) redirects based on cookie presence only.

### `widgets/` — Composition
- Header, Sidebar, PageShell. Receive data as props. The Header is the only widget that calls a module (`signOut`).

### `modules/` — Domain
- `auth/`: login form, Firebase client auth flows, session cookie sync.
- `lead/`: Firestore reads (`lead.api.ts`), server actions (`lead.actions.ts`), schemas, mapper, table and capture form.
- Modules never import each other.

### `services/` — Infrastructure
- `firebase/client.ts`: Web SDK, auth only.
- `firebase/admin.ts`: Admin SDK (server-only), lazily initialised.
- `auth/`: session cookie constants, `getSession()`, `requireSession()`.

### `shared/` — Cross-cutting
- `ui/` (Button, Input, Textarea), `config/` (env, routes), `lib/` (formatDate), `hooks/`.

## Why Firebase Is "The Backend"

There is no custom API server. Firestore is the database, Firebase Auth issues identities, and the Next.js server (Server Components, Server Actions, Route Handlers running on Vercel) is the only client of the Admin SDK. This keeps all authorization logic in one place (`requireSession`) and lets Firestore rules deny everything else.

## Scaling Strategy

- New domain → `modules/<name>/`.
- New page → the matching route group; add to `ROUTES`.
- New infrastructure (Storage, Cloud Functions, email) → `services/<name>/`.
- Client-side data fetching, if ever needed → a Route Handler in `app/api/` that calls the module API, plus a query hook in the module.
