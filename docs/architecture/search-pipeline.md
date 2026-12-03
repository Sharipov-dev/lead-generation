# Search Pipeline (lead search)

How a lead search runs, from the "Find leads" button to a ranked list. Module: `src/modules/search/`.

## Flow

```
App (Next.js)                     Firestore                       Worker (local Node process)
startSearchAction() ───────────▶ searches/{id}  status: queued ──▶ claimNextSearch() (transaction)
Scanning screen ◀── polling ──── status, counts, cost ◀────────── stages report progress
Leads table ◀─────────────────── candidates/{placeId} ◀────────── addCandidates / updateCandidates
```

The module has two entry points:

- `@/modules/search`: app side (reads with ownership checks, `startSearchAction`).
- `@/modules/search/queue`: worker side (claim, progress, candidates). It has no Next.js runtime imports, because the
  worker is a plain Node process (`tsx --conditions=react-server`, the condition that lets `server-only` load).

Firestore is the queue. For now the worker runs on a developer machine (`npm run worker`), so searches only
progress while it is running. Stages are plain functions, so the runner can later move to Inngest, Cloud Run or similar
without changing them.

## Stages

| Status | Stage | Source | Cost |
|---|---|---|---|
| `queued` | waiting for a worker | — | — |
| `discovering` | find businesses | Google Places Text Search (minimal field mask) | Places requests |
| `filtering` | rule filters: skip list, `avoid`, chains, closed, size | candidate data | free |
| `enriching` | contacts and tech signals | the business's own website | free (bandwidth) |
| `scoring` | 0–100 score + reason | cheap model; reviews via Place Details only for the top | AI tokens, Places |
| `drafting` | outreach drafts for the top 10–20 | stronger model | AI tokens |
| `done` / `failed` | finished; `error` set on failure | — | — |

## Firestore layout

```
searches/{searchId}                       one per run, owned by `userId`
  └── candidates/{placeId}                one per business found
```

### `searches/{searchId}`

| Field | Type | Notes |
|---|---|---|
| `userId` | string | owner; reads check it |
| `status` | SearchStatus | see stages |
| `error` | string \| null | set by `failSearch` |
| `counts` | `{ found, kept, enriched, scored, drafted }` | absolute values |
| `cost` | `{ placesRequests, aiInputTokens, aiOutputTokens, usd }` | per-search cost log |
| `workerId` | string \| null | worker that claimed it |
| `createdAt`, `startedAt`, `finishedAt`, `updatedAt` | Timestamp | |

One active search per user (`queued` or a running stage); `createSearch` enforces it in a transaction.

### `candidates/{placeId}`

| Field | Type | Written by |
|---|---|---|
| `placeId`, `name`, `address`, `website`, `types`, `rating`, `reviewCount` | Places data | discovering |
| `filterReason` | string \| null | filtering (`null` = still in the funnel) |
| `contact` | `{ emails, phones }` \| null | enriching |
| `matchedSignals`, `score`, `reason` | string[], 0–100, string | scoring |
| `emailDraft` | `{ subject, body }` \| null | drafting |

## Open question: Google Places ToS

Places ToS allows storing only `place_id` indefinitely (lat/lng for 30 days). `name`, `address`, `rating` and the rest
are Google content. Before launch decide how to handle it: short retention and re-fetch, or show them live
(Maps link by `place_id`) and keep only our derived fields and website data.

## Indexes

`firestore.indexes.json`: `searches (userId ASC, createdAt DESC)` for the latest search,
`searches (status ASC, createdAt ASC)` for the queue.
