# Data Flow

## Read path (Server Component)

```
DashboardPage                          app/(protected)/dashboard/page.tsx
    │  <Suspense> async Leads()
    ▼
requireSession()                       services/auth/requireSession.ts
    │  (verifies cookie, marks render as request-time)
    ▼
listLeads()                            modules/lead/api/lead.api.ts  (server-only)
    │  getAdminDb().collection('leads').orderBy('createdAt','desc').get()
    ▼
leadDTOSchema.parse(doc.data())        modules/lead/model/schema.ts
    │  (validates Firestore document shape)
    ▼
mapLead(doc.id, dto)                   modules/lead/lib/mapLead.ts
    │  (Timestamp → Date, adds id)
    ▼
<LeadTable leads={...} />              modules/lead/ui/LeadTable.tsx
```

## Write path (Server Action)

```
LeadCaptureForm (client, useActionState)
    │  <form action={submitLeadAction}>
    ▼
submitLeadAction(prev, formData)       modules/lead/api/lead.actions.ts ('use server')
    │  leadInputSchema.safeParse(...)  → return { status: 'error', message } on failure
    ▼
createLead(input, 'landing')           modules/lead/api/lead.api.ts
    │  add({ ..., status: 'new', createdAt: serverTimestamp() })
    ▼
revalidatePath(ROUTES.dashboard)       → dashboard shows the new lead on next render
```

Protected actions (`updateLeadStatusAction`) call `await requireSession()` before touching Firestore.

## Why no client-side Firestore

- The Admin SDK on the server is the single data access point; Firestore rules deny everything else, so there is no second authorization model to keep in sync.
- Secrets never reach the browser; the public Firebase config is only used for Auth.
- Server Components stream HTML; no loading spinners for the initial read.

If a feature truly needs live updates in the browser, add a Route Handler that calls the module API, or open client-side Firestore for that collection with explicit security rules — and document it.

## Key Principles

1. Firestore is accessed only in `modules/*/api/*.api.ts` files marked `server-only`.
2. Every document is Zod-validated, then mapped. Components never see DTOs or `Timestamp`s.
3. Every protected read/write calls `requireSession()` itself.
4. Writes go through server actions that validate input with Zod and `revalidatePath` afterwards.
