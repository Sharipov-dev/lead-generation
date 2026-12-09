# Search Profile (onboarding data)

Everything the 7-step onboarding (see [Design](../README.md#design)) collects about a user. Module: `src/modules/searchProfile/`.

## Storage

The profile lives in the lead API (NestJS, repo `lead-generation-clean`, Postgres tables `search_profiles` and
`exclusions`), not in Firestore. The API scopes everything to the signed-in user, identified by the session cookie
the Next server forwards (see `services/api/backend.ts`).

| Endpoint | Used by |
|---|---|
| `GET /search-profile` (404 = no profile yet) | `getSearchProfile()` |
| `PATCH /search-profile` with `{ step, data }` | `saveSearchProfileStep()` |
| `POST /search-profile/complete` | `completeSearchProfile()` |
| `GET /search-profile/exclusions` | `listExclusions()` |
| `POST /search-profile/exclusions/import` with `{ text, source }` | `importSkipList()` (the API parses one business per line) |
| `DELETE /search-profile/exclusions/:id` | — (no UI for it yet, see “Not yet built”) |

## Profile fields

| Step | Field | Type | Values / notes |
|---|---|---|---|
| 1 | `website` | string \| null | optional |
| 1 | `filledFromSite` | boolean | profile was prefilled by reading the site |
| 1 | `services` | ServiceId[] | construction, trades, cleaning, supplies, pro, web, seo, ads, social, rep, crm, photo, other |
| 1 | `otherService` | string \| null | when `services` contains `other` |
| 1 | `offer` | string \| null | free text, what they sell |
| 1 | `price` | PriceRange \| null | under_500, 500_2k, 2k_5k, 5k_plus, retainer |
| 2 | `industries` | string[] | target business categories |
| 2 | `pastClients` | string[] | up to 3 names |
| 2 | `avoid` | string[] | categories to exclude |
| 3 | `areas` | `{ city, region, radiusKm }[]` | at least one; no "anywhere in Canada" option |
| 3 | `languages` | Language[] | English, French, Other |
| 3 | `languageOther` | string \| null | |
| 4 | `signals` | `Partial<Record<SignalId, 'must' \| 'nice' \| 'ignore'>>` | projects, mentions, multisite, growing, site, reviews, rating, claimed, replies, booking, ads, new |
| 5 | `popularity` | PopularityLevel[] | low, medium, high — Google reviews vs. the same niche + city (33rd / 66th percentile); default all three |
| 5 | `noChains` | boolean | default true |
| 6 | `channels` | OutreachChannel[] | email, phone, dm |
| 7 | `skipListFile` | string \| null | Storage path of the uploaded CSV |
| — | `currentStep` | 1..7 | next step to show when resuming |
| — | `completedAt` | ISO date \| null | set by `POST /search-profile/complete` |
| — | `createdAt`, `updatedAt` | ISO date | |

## Exclusion fields

| Field | Type |
|---|---|
| `name`, `domain`, `mapsUrl` | string \| null (at least one set) |
| `source` | `csv` \| `manual` |
| `createdAt` | ISO date |

## API (server-only, `api/searchProfile.api.ts`)

- `getSearchProfile({ credential? })` → `SearchProfile | null` (`credential` is for the sign-in route, before the cookie is on the request)
- `saveSearchProfileStep({ step, data })` — the API creates the profile on the first call and advances `currentStep`
- `completeSearchProfile()`
- `listExclusions()`, `importSkipList(text, source)`

## Server actions (`api/searchProfile.actions.ts`)

All call `requireSession()`; API 4xx messages are returned to the form, 5xx become a generic retry message.

- `saveStepAction({ step, data })` — validated by `stepInputSchema` (discriminated union per step, same as the API)
- `completeOnboardingAction()`
- `addSkipListAction(text, source)` — returns how many businesses the API added

## Not yet built

- Removing one business from the skip list: the API has `DELETE /search-profile/exclusions/:id`, the app has no screen or client function for it.
- CSV file upload (`skipListFile`); today only the parsed rows are stored.
- Editing a finished profile: `/onboarding` redirects completed users to the dashboard.
