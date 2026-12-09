# Search Pipeline (lead search)

How a lead search runs, from "Find my first leads" to the lead table. The work happens in the lead API
(NestJS, repo `lead-generation-clean`, module `src/modules/search/`); this app starts runs, polls them and shows
the results. Module: `src/modules/search/`.

## Flow

```
App (Next.js server)                              Lead API (NestJS)                   
startSearchRunAction() ── POST /search-runs ────▶ 202, run queued (BullMQ, Redis)
Scanning screen ──────── GET /search-runs/:id ──▶ status + progress.stage, every 1.5 s
Lead table ───────────── GET /search-runs/:id/places ▶ delivered places + website summary
Dashboard ────────────── GET /search-runs, GET /search-runs/quota
```

All calls go from the Next server through `services/api/backend.ts` with the user's session cookie as the bearer
credential (see [Auth Flow](./auth-flow.md#lead-api)). The browser never calls the API.

## Screens and routes

| Route | Screen | Notes |
|---|---|---|
| `ROUTES.searchRun(id)` = `/searches/:id` | Scanning | `ScanningView` polls `getSearchRunAction` while the run is `queued`/`running`; opens the lead table when it ends `done`/`exhausted`; a `failed` run stays here with "Try again". |
| `ROUTES.searchRunLeads(id)` = `/searches/:id/leads` | Lead table | Redirects back to Scanning while the run is not finished. `exhausted` shows a notice. |
| `ROUTES.dashboard` | Dashboard | Latest runs (links to Scanning or the lead table), monthly quota, "Find new leads". |

The onboarding's final step completes the profile, then calls the `startSearch` prop (the page passes
`startSearchRunAction`) and opens Scanning. Both screens live in the `(search)` route group with the onboarding's
dark frame (`shared/ui/ScoutFrame`).

## Run statuses and stages

| `status` | Meaning |
|---|---|
| `queued`, `running` | active; only one per user (a second `POST` answers 409, the action then returns the active run) |
| `done` | delivered the requested number of places |
| `exhausted` | finished, but the area ran out of matching places |
| `failed` | stopped with an error |

`progress.stage`: `queued → coverage → enrichment → selection → sites → scoring → delivery → done`, plus counters
(`placesFound`, `candidates`, `sitesAnalyzed`, …). The progress bar maps the stage to a rough percentage
(`lib/describeRun.ts`); the API does not report one.

## Errors

`backendRequest` throws a `BackendError` (it carries the HTTP `status`) for every non-2xx answer. These statuses
have their own exported subclass: 400 `BackendBadRequestError` (e.g. onboarding not finished), 402 `BackendQuotaError`
(monthly quota used up), 404 `BackendNotFoundError`, 409 `BackendConflictError`. A missing or rejected session (401),
an API that cannot be reached (reported as 503) and an unexpected response body (502) use subclasses that
`backend.ts` does not export, so callers catch them as `BackendError`.
`startSearchRunAction` turns the errors into `{ ok: false, reason, message }` for the UI.

## Google Places content

Names, addresses, ratings and Maps links in the lead table are Google Places content served by the API. The app
renders them and does not store them.
