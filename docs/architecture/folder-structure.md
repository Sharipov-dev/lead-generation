# Folder Structure

```
/
├── docs/                      Documentation
├── firebase.json              Firebase CLI config (Firestore rules + indexes)
├── firestore.rules            Deny-all client rules
├── firestore.indexes.json
├── next.config.ts
├── .env.example
└── src/
    ├── proxy.ts               Routing guard (cookie presence only)
    ├── app/
    │   ├── layout.tsx         Root layout (fonts, globals.css)
    │   ├── globals.css        Tailwind 4 import + theme tokens
    │   ├── (public)/
    │   │   ├── layout.tsx
    │   │   └── page.tsx       Landing + LeadCaptureForm (/)
    │   ├── (auth)/
    │   │   └── login/page.tsx
    │   ├── (protected)/
    │   │   ├── layout.tsx     Suspense + requireSession + PageShell
    │   │   ├── dashboard/page.tsx   Leads table
    │   │   └── settings/page.tsx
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
    │   │   ├── api/searchProfile.api.ts
    │   │   ├── api/searchProfile.actions.ts
    │   │   ├── lib/mapSearchProfile.ts, lib/countSkipListRows.ts
    │   │   ├── model/types.ts, model/schema.ts
    │   │   └── index.ts
    │   └── lead/
    │       ├── api/lead.api.ts         server-only Firestore queries
    │       ├── api/lead.actions.ts     'use server' actions
    │       ├── lib/mapLead.ts          DTO → UI model
    │       ├── model/types.ts          LeadDTO, Lead, LeadInput, LeadStatus
    │       ├── model/schema.ts         Zod: leadDTOSchema, leadInputSchema
    │       ├── ui/LeadCaptureForm.tsx  public form (useActionState)
    │       ├── ui/LeadTable.tsx
    │       ├── ui/LeadStatusSelect.tsx
    │       └── index.ts
    ├── services/
    │   ├── firebase/client.ts   getClientAuth()
    │   ├── firebase/admin.ts    getAdminAuth(), getAdminDb()
    │   └── auth/
    │       ├── sessionCookie.ts  name, duration, cookie options (no firebase import)
    │       ├── getSession.ts     verifySessionCookie → SessionUser | null
    │       └── requireSession.ts redirect(ROUTES.login) if no session
    ├── shared/
    │   ├── config/env.ts         public env (Zod)
    │   ├── config/env.server.ts  server secrets (Zod, server-only)
    │   ├── config/routes.ts      ROUTES, AUTH_ROUTES, PROTECTED_PATHS
    │   ├── ui/Button, ui/Input
    │   ├── lib/formatDate.ts
    │   └── hooks/
    └── widgets/
        ├── Header/   (client: logout)
        ├── Sidebar/
        └── PageShell/
```

## Placement Rules

| Need | Put it in |
|---|---|
| A new page | `app/(group)/<route>/page.tsx` |
| Firestore query | `modules/<domain>/api/<domain>.api.ts` (server-only) |
| Mutation from a form/button | `modules/<domain>/api/<domain>.actions.ts` (`'use server'`) |
| Firestore document shape | `modules/<domain>/model/types.ts` + `schema.ts` |
| Domain component | `modules/<domain>/ui/` |
| Generic component | `shared/ui/<Name>/` |
| Firebase/service init | `services/<name>/` |
| Route constant / env var | `shared/config/` |
