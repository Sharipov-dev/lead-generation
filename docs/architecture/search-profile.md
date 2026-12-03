# Search Profile (onboarding data)

Everything the 7-step onboarding (see [Design](../README.md#design)) collects about a user. Module: `src/modules/searchProfile/`.

## Firestore layout

```
searchProfiles/{uid}                 one document per user, id = Firebase uid
  └── exclusions/{id}                businesses to skip (from CSV or pasted list)
```

## `searchProfiles/{uid}` fields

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
| — | `completedAt` | Timestamp \| null | set by `completeSearchProfile` |
| — | `createdAt`, `updatedAt` | Timestamp | |

## `exclusions/{id}` fields

| Field | Type |
|---|---|
| `name`, `domain`, `mapsUrl` | string \| null (at least one set) |
| `source` | `csv` \| `manual` |
| `createdAt` | Timestamp |

## API (server-only, `api/searchProfile.api.ts`)

- `getSearchProfile(uid)` → `SearchProfile | null`
- `saveSearchProfileStep(uid, { step, data })` — creates the document on first call, merges the step's fields, advances `currentStep`
- `completeSearchProfile(uid)`
- `listExclusions(uid)`, `addExclusions(uid, items)`, `removeExclusion(uid, id)`

## Server actions (`api/searchProfile.actions.ts`)

All call `requireSession()` and act on the signed-in user's own profile.

- `saveStepAction({ step, data })` — validated by `stepInputSchema` (discriminated union per step)
- `completeOnboardingAction()`
- `addSkipListAction(text, source)` — parses one business per line via `parseSkipList`
- `removeExclusionAction(id)`

## Not yet built

- Onboarding pages under `app/(protected)/onboarding/` (route `ROUTES.onboarding` is reserved).
- CSV upload to Firebase Storage; today only the parsed rows are stored.
- Scan / leads results — a separate module when the search pipeline exists.
