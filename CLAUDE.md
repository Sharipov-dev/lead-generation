# CLAUDE.md — Project Rules for AI-Assisted Development

## Project Overview

Lead Generation app. Next.js 16 App Router (Cache Components on), TypeScript strict, Tailwind CSS 4, Firebase Auth for sign-in, app data in our NestJS lead API (`services/api/backend.ts`, see docs/architecture/search-pipeline.md), deployed to Vercel.

## Project Rules

- Server Components by default. Only use `'use client'` when interactivity is required.
- All imports use `@/` path alias. No relative traversals (`../../`).
- No `any` types. No `as Type` assertions on lead API responses. Use Zod validation.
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
| `src/app/` | Pages, layouts, route handlers, `proxy.ts` lives beside it | Business logic, direct lead API calls (`backendRequest`), reusable components |
| `src/modules/` | Domain logic: lead API calls, server actions, types, schemas, mappers, domain UI | Firebase initialization, generic UI, route definitions |
| `src/services/` | Firebase client/admin init, session helpers, auth guards, lead API client (`api/backend.ts`) | Business logic, UI components, domain types |
| `src/shared/` | Generic UI, config, hooks, utilities | Domain logic, Firebase code |
| `src/widgets/` | Layout blocks (Header, Sidebar, PageShell), landing page sections (Landing) | Business logic, data access |

## Firebase Rules

- Browser: `@/services/firebase/client.ts` → `getClientAuth()`. **Auth only.**
- Server: `@/services/firebase/admin.ts` → `getAdminAuth()`. Auth only too (session cookies, ID tokens). Files that use it must `import 'server-only'`.
- Firebase holds no app data. Data (search profile, skip list, search runs, found places) lives in the lead API, reached only from the server through `backendRequest` in `@/services/api/backend`. It sends the user's session cookie as the bearer credential, and **the API authorizes each request** and scopes data to that user. Protected server actions and pages still call `requireSession()` first.
- Only `modules/auth/`, `services/auth/` and the session route handler (`app/api/auth/session`) touch Firebase Auth APIs.

## Data Access Rules

- Reads: `modules/<domain>/api/<domain>.api.ts` (server-only), called from Server Components wrapped in `<Suspense>`. These files are the only callers of `backendRequest`.
- Writes: `modules/<domain>/api/<domain>.actions.ts` (`'use server'`), invoked from forms / client components. Validate input with Zod, call the api function, then `revalidatePath`.
- Every lead API response is validated with a Zod schema (the `schema` option of `backendRequest`). A DTO that carries ISO date strings is mapped to a UI model with `Date`s (`lib/map<Entity>.ts`) before it reaches a component.
- DTO and input types are `z.infer` of the schemas in `model/schema.ts`. Do not write the same shape by hand a second time.
- Pages that render private data call `await requireSession()` themselves. The `(protected)` layout guards navigation, not data.

## Cache Components (Next 16)

- Anything that reads cookies or headers, or calls the lead API (`backendRequest` reads the session cookie), runs at request time and must sit under a `<Suspense>` boundary.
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
4. Use existing utilities (`backendRequest`, `requireSession`, `Button`, `ScoutFrame`, `inputClass`, `ROUTES`, `env`, `formatDate`, `formatCount`, `joinList`).
5. Validate lead API responses with Zod and map DTOs to UI models.
6. Export from `index.ts` barrel files.
7. Add new routes to `ROUTES` and the relevant path arrays in `routes.ts`.

## How To Add a New Module

```
src/modules/<domain>/
├── api/<domain>.api.ts       # server-only lead API calls (backendRequest), returns UI models
├── api/<domain>.actions.ts   # 'use server' actions: validate → api → revalidatePath
├── model/schema.ts           # Zod schemas for DTO (API response) and user input
├── model/types.ts            # DTO and input types (z.infer of the schemas) + UI model interfaces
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
```
