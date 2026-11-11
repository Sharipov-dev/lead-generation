# Module Pattern

```
modules/<domain>/
├── api/
│   ├── <domain>.api.ts        server-only Firestore functions, return UI models
│   └── <domain>.actions.ts    'use server' actions (validate → api → revalidate)
├── model/
│   ├── types.ts               DTO (Firestore doc), UI model, input types, enums
│   └── schema.ts              Zod schemas for DTO and input validation
├── lib/
│   └── map<Entity>.ts         DTO → UI model
├── ui/
│   └── <Component>.tsx        Domain components ('use client' only when interactive)
└── index.ts                   Public API
```

## Rules

1. **Modules never import other modules.** Shared types go in `shared/`.
2. **Firestore access only in `api/*.api.ts`** with `import 'server-only'`. Use `getAdminDb()`.
3. **Mutations are server actions** in `api/*.actions.ts`. They validate input with Zod, check `requireSession()` when protected, call the api function and `revalidatePath`.
4. **DTO ≠ UI model.** DTO mirrors the Firestore document (`Timestamp`), UI model is plain and serializable (`Date`, `id`).
5. **Validate before mapping.** `schema.parse(doc.data())` then `map<Entity>(doc.id, dto)`.
6. **`index.ts` is the only entry point.** `app/` imports `@/modules/<domain>`, never internal paths. Server-only exports in the barrel are fine because pages are Server Components; client components inside the module import siblings relatively.

## Example: `lead`

```typescript
// model/types.ts
interface LeadDTO { name: string; ...; createdAt: Timestamp }
interface Lead    { id: string; name: string; ...; createdAt: Date }

// model/schema.ts
const leadDTOSchema = z.object({ ..., createdAt: z.instanceof(Timestamp) });
const leadInputSchema = z.object({ name: z.string().min(2), email: z.email(), ... });

// api/lead.api.ts  (server-only)
async function listLeads(): Promise<Lead[]> {
  const snap = await getAdminDb().collection('leads').orderBy('createdAt', 'desc').get();
  return snap.docs.map((d) => mapLead(d.id, leadDTOSchema.parse(d.data())));
}

// api/lead.actions.ts  ('use server')
async function submitLeadAction(prev, formData) {
  const parsed = leadInputSchema.safeParse(...);
  if (!parsed.success) return { status: 'error', message: ... };
  await createLead(parsed.data, 'landing');
  revalidatePath(ROUTES.dashboard);
  return { status: 'success' };
}
```

## Naming

| Item | Convention | Example |
|---|---|---|
| DTO | `<Entity>DTO` | `LeadDTO` |
| UI model | `<Entity>` | `Lead` |
| Zod schema | `<entity>DTOSchema`, `<entity>InputSchema` | `leadDTOSchema` |
| Mapper | `map<Entity>` | `mapLead` |
| API function | verb + noun | `listLeads`, `createLead` |
| Server action | verb + noun + `Action` | `submitLeadAction` |
| Component | PascalCase | `LeadTable` |
