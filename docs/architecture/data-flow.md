# Data Flow

App data lives in the lead API (NestJS + Postgres). The examples below are the dashboard's list of search runs
(read) and saving one onboarding step (write).

## Read path (Server Component)

```
DashboardPage                          app/(protected)/dashboard/page.tsx
    │  <Suspense> async Searches()
    ▼
requireSession()                       services/auth/requireSession.ts
    │  (verifies cookie, marks render as request-time)
    ▼
listSearchRuns()                       modules/search/api/search.api.ts  (server-only)
    │  backendRequest('/search-runs', { schema: searchRunListDTOSchema })
    ▼
backendRequest()                       services/api/backend.ts  (server-only)
    │  GET {LEAD_API_URL}/search-runs with Authorization: Bearer <session cookie>
    │  non-2xx → throws BackendError; 2xx → body validated with the Zod schema
    ▼
mapSearchRun(dto)                      modules/search/lib/mapSearchRun.ts
    │  (ISO date strings → Date); the list is sorted newest first
    ▼
<SearchRunList runs={...} />           modules/search/ui/SearchRunList.tsx
```

The same component loads the monthly quota in parallel with `getPlaceQuota()` (`GET /search-runs/quota`).

## Write path (Server Action)

```
OnboardingWizard (client)              modules/searchProfile/ui/OnboardingWizard.tsx
    │  "Continue" → saveStepAction(stepInput(step, draft)) in a transition
    ▼
saveStepAction(input)                  modules/searchProfile/api/searchProfile.actions.ts ('use server')
    │  requireSession()
    │  stepInputSchema.safeParse(input) → return { ok: false, message } on failure
    ▼
saveSearchProfileStep(parsed.data)     modules/searchProfile/api/searchProfile.api.ts
    │  backendRequest('/search-profile', { method: 'PATCH', body: { step, data }, schema })
    │  BackendError → return { ok: false, message }
    ▼
revalidatePath(ROUTES.onboarding)      → return { ok: true }; the wizard opens the next step
```

For a `BackendError` the action returns the API's own message when the status is below 500 and a generic retry
message otherwise. Every server action calls `await requireSession()` before it calls the API.

## Why the browser never calls the lead API

- The Next server is the API's only client. It sends the httpOnly session cookie as the bearer credential; the API
  authorizes the request and scopes data to that user.
- `LEAD_API_URL` and the Firebase service account stay on the server; the public Firebase config is only used for Auth.
- No CORS is involved.

When a client component needs fresh data, it calls a server action that calls the module API. The Scanning screen
polls its run this way (`getSearchRunAction`, every 1.5 s).

## Key Principles

1. The lead API is called only in `modules/*/api/*.api.ts` files marked `server-only`, through `backendRequest`.
2. Every response is Zod-validated (the `schema` option). DTOs with dates are mapped to UI models; components never see ISO date strings.
3. Every protected page and server action calls `requireSession()` itself.
4. Writes go through server actions that validate input with Zod and `revalidatePath` afterwards.
