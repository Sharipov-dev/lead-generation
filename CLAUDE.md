# CLAUDE.md — Project Rules for AI-Assisted Development

## Project Overview

Lead Generation app. Next.js 16 App Router (Cache Components on), TypeScript strict, Tailwind CSS 4, Firebase Auth for sign-in, app data in our NestJS lead API (`services/api/backend.ts`, see docs/architecture/search-pipeline.md), deployed to Vercel.

## Project Rules

- Server Components by default. Only use `'use client'` when interactivity is required.
- All imports use `@/` path alias. No relative traversals (`../../`).
- No `any` types. No `as Type` assertions on Firestore data. Use Zod validation.
- No `console.log` in production code.
- All route paths come from `@/shared/config/routes.ts`. No hardcoded path strings.
- All env vars come from `@/shared/config/env.ts` (public) or `env.server.ts` (secrets). No direct `process.env` access elsewhere.

## Architecture Rules

Five layers, strict dependency direction:

```
app/ → widgets/ → modules/ → services/ → shared/
```

- `app/` imports from any layer.
- `widgets/` imports from `shared/` (and `modules/auth` for sign-out only). Receives data as props.
- `modules/` imports from `services/` and `shared/`. Never from other modules.
- `services/` imports from `shared/` only.
- `shared/` imports from nothing internal. Only external packages.

## Folder Responsibilities

| Folder | Contains | Does NOT contain |
|---|---|---|
| `src/app/` | Pages, layouts, route handlers, `proxy.ts` lives beside it | Business logic, Firestore queries, reusable components |
| `src/modules/` | Domain logic: Firestore API, server actions, types, schemas, mappers, domain UI | Firebase initialization, generic UI, route definitions |
| `src/services/` | Firebase client/admin init, session helpers, auth guards | Business logic, UI components, domain types |
| `src/shared/` | Generic UI, config, hooks, utilities | Domain logic, Firebase code |
| `src/widgets/` | Layout blocks (Header, Sidebar, PageShell) | Business logic, data access, page content |

## Firebase Rules

- Browser: `@/services/firebase/client.ts` → `getClientAuth()`. **Auth only.** No Firestore in the browser.
- Server: `@/services/firebase/admin.ts` → `getAdminAuth()`, `getAdminDb()`. Files that use it must `import 'server-only'`.
- Firestore rules deny all client access (`firestore.rules`). Every read/write goes through the Admin SDK on the server, so **authorization is the caller's job**: protected server actions and pages call `requireSession()` first.
- Only `modules/auth/` and `services/auth/` touch Firebase Auth APIs.

## Data Access Rules

- Reads: `modules/<domain>/api/<domain>.api.ts` (server-only), called from Server Components wrapped in `<Suspense>`.
- Writes: `modules/<domain>/api/<domain>.actions.ts` (`'use server'`), invoked from forms / client components. Validate input with Zod, call the api function, then `revalidatePath`.
- Every Firestore document is validated with a Zod DTO schema and mapped to a UI model (`lib/map<Entity>.ts`) before it reaches a component.
- Pages that render private data call `await requireSession()` themselves. The `(protected)` layout guards navigation, not data.

## Cache Components (Next 16)

- Anything that reads cookies, headers, or Firestore runs at request time and must sit under a `<Suspense>` boundary.
- Do not add `export const dynamic` / `runtime` segment configs. Use `connection()` only for handlers with no other dynamic access (see `api/health`).

## Code Generation Constraints

- Do not rewrite files you did not change. Output only modified files.
- Do not add features beyond what was requested.
- Do not refactor surrounding code when fixing a bug or adding a feature.
- Do not create utility abstractions for one-time operations.
- Keep responses concise.

## How Claude Should Respond

1. Read relevant files before modifying them.
2. Follow existing patterns in the codebase.
3. Place files in the correct layer per the architecture rules.
4. Use existing utilities (`getAdminDb`, `requireSession`, `Button`, `Input`, `ROUTES`, `env`).
5. Validate Firestore data with Zod and map DTOs to UI models.
6. Export from `index.ts` barrel files.
7. Add new routes to `ROUTES` and the relevant path arrays in `routes.ts`.

## How To Add a New Module

```
src/modules/<domain>/
├── api/<domain>.api.ts       # server-only Firestore reads/writes, returns UI models
├── api/<domain>.actions.ts   # 'use server' actions: validate → api → revalidatePath
├── model/types.ts            # DTO (Firestore doc) + UI model interfaces
├── model/schema.ts           # Zod schemas for DTO and user input
├── lib/map<Entity>.ts        # DTO → UI model mapper
├── ui/<Component>.tsx        # Domain-specific React components
└── index.ts                  # Public exports only
```

## How To Add a New Protected Route

1. Create `src/app/(protected)/<route>/page.tsx`. Fetch data in an async child wrapped in `<Suspense>` and call `requireSession()` first.
2. Add the path to `PROTECTED_PATHS` and a key to `ROUTES` in `src/shared/config/routes.ts`.
3. Add a navigation entry in `widgets/Sidebar/Sidebar.tsx` if needed.

## Commands

```bash
npm run dev       # Start development server
npm run build     # Production build (includes type checking)
npm run lint      # ESLint
npm start         # Start production server
firebase deploy --only firestore:rules   # Push Firestore rules
```
