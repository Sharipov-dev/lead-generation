# Folder Structure

```
/
├── docs/                      Documentation
├── next.config.ts
├── .env.example
└── src/
    ├── proxy.ts               Routing guard (cookie presence only)
    ├── app/
    │   ├── layout.tsx         Root layout (fonts, globals.css)
    │   ├── globals.css        Tailwind 4 import + theme tokens
    │   ├── (public)/
    │   │   ├── layout.tsx
    │   │   └── page.tsx       Landing (/), composed from widgets/Landing
    │   ├── (auth)/
    │   │   ├── layout.tsx     Frame shared by /login and /signup
    │   │   ├── login/page.tsx
    │   │   └── signup/page.tsx
    │   ├── (onboarding)/
    │   │   ├── layout.tsx
    │   │   └── onboarding/page.tsx     OnboardingWizard
    │   ├── (protected)/
    │   │   ├── layout.tsx     Suspense + requireSession + onboarding gate + PageShell
    │   │   ├── dashboard/page.tsx      Latest searches, quota, "Find new leads"
    │   │   └── settings/page.tsx
    │   ├── (search)/
    │   │   ├── layout.tsx
    │   │   └── searches/[id]/
    │   │       ├── page.tsx            Scanning screen
    │   │       └── leads/page.tsx      Lead table
    │   └── api/
    │       ├── auth/session/route.ts   POST (create cookie) / DELETE (clear)
    │       └── health/route.ts
    ├── modules/
    │   ├── auth/
    │   │   ├── api/auth.api.ts         Firebase client sign-in/up/out
    │   │   ├── api/session.api.ts      Calls /api/auth/session
    │   │   ├── lib/authErrorMessage.ts
    │   │   ├── model/types.ts
    │   │   ├── ui/LoginForm.tsx
    │   │   └── index.ts
    │   ├── searchProfile/              onboarding data (see search-profile.md)
    │   │   ├── api/searchProfile.api.ts       server-only lead API calls (/search-profile)
    │   │   ├── api/searchProfile.actions.ts   'use server' actions
    │   │   ├── lib/mapSearchProfile.ts        DTO → UI model
    │   │   ├── lib/onboardingDraft.ts, lib/describeProfile.ts, lib/countSkipListRows.ts
    │   │   ├── model/schema.ts         Zod: API responses, per-step input
    │   │   ├── model/types.ts          closed lists, types inferred from the schemas, UI models
    │   │   ├── model/catalog.ts        labels and option lists shown in the onboarding
    │   │   ├── ui/                     OnboardingWizard, Step*.tsx, FinalReview, ProfilePanel, ...
    │   │   └── index.ts
    │   └── search/                     search runs (see search-pipeline.md)
    │       ├── api/search.api.ts       server-only lead API calls (/search-runs)
    │       ├── api/search.actions.ts   'use server' actions
    │       ├── lib/mapSearchRun.ts     DTO → UI model
    │       ├── lib/describeRun.ts, lib/placeTags.ts
    │       ├── model/schema.ts         Zod: API responses, start-run input
    │       ├── model/types.ts          statuses and stages, types inferred from the schemas, UI models
    │       ├── ui/                     ScanningView, RunLeadsView, SearchRunList, QuotaSummary, StartSearchButton, ...
    │       └── index.ts
    ├── services/
    │   ├── firebase/client.ts   getClientAuth()
    │   ├── firebase/admin.ts    getAdminAuth()
    │   ├── api/backend.ts       backendRequest(), BackendError classes (lead API client, server-only)
    │   └── auth/
    │       ├── sessionCookie.ts  name, duration, cookie options (no firebase import)
    │       ├── getSession.ts     verifySessionCookie → SessionUser | null
    │       └── requireSession.ts redirect(ROUTES.login) if no session
    ├── shared/
    │   ├── config/env.ts         public env (Zod)
    │   ├── config/env.server.ts  server secrets (Zod, server-only)
    │   ├── config/routes.ts      ROUTES, AUTH_ROUTES, PROTECTED_PATHS
    │   ├── ui/Button, ui/ScoutFrame
    │   ├── ui/styles.ts          inputClass (text field look)
    │   ├── lib/formatDate.ts, lib/formatCount.ts, lib/joinList.ts
    │   └── hooks/
    └── widgets/
        ├── Header/   (client: logout)
        ├── Sidebar/
        ├── PageShell/
        └── Landing/  sections of the landing page (LandingNav, LandingHero, LandingWhy, LandingProduct, LandingCta, LandingFooter)
```

## Placement Rules

| Need | Put it in |
|---|---|
| A new page | `app/(group)/<route>/page.tsx` |
| Lead API call | `modules/<domain>/api/<domain>.api.ts` (server-only, through `backendRequest`) |
| Mutation from a form/button | `modules/<domain>/api/<domain>.actions.ts` (`'use server'`) |
| API response or input shape | `modules/<domain>/model/schema.ts` (Zod) + `types.ts` (inferred types, UI models) |
| Domain component | `modules/<domain>/ui/` |
| Generic component | `shared/ui/<Name>/` |
| Firebase/service init | `services/<name>/` |
| Route constant / env var | `shared/config/` |
