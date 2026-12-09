# Module Pattern

```
modules/<domain>/
├── api/
│   ├── <domain>.api.ts        server-only lead API calls, return UI models
│   └── <domain>.actions.ts    'use server' actions (validate → api → revalidate)
├── model/
│   ├── schema.ts              Zod schemas for DTO (API response) and input validation
│   └── types.ts               DTO and input types (z.infer of the schemas), UI model, closed lists
├── lib/
│   └── map<Entity>.ts         DTO → UI model
├── ui/
│   └── <Component>.tsx        Domain components ('use client' only when interactive)
└── index.ts                   Public API
```

## Rules

1. **Modules never import other modules.** Shared types go in `shared/`.
2. **Lead API access only in `api/*.api.ts`** with `import 'server-only'`. Use `backendRequest` from `@/services/api/backend`.
3. **Mutations are server actions** in `api/*.actions.ts`. They validate input with Zod, check `requireSession()` when protected, call the api function and `revalidatePath`.
4. **DTO ≠ UI model.** DTO mirrors the API response (dates are ISO strings), UI model is what components get (`Date`). DTO and input types are inferred from the Zod schemas with `z.infer`, so a field is declared once, in `schema.ts`.
5. **Validate before mapping.** Pass the `schema` to `backendRequest`, then `map<Entity>(dto)`.
6. **`index.ts` is the only entry point.** `app/` imports `@/modules/<domain>`, never internal paths. Server-only exports in the barrel are fine because pages are Server Components; client components inside the module import siblings relatively.

## Example: `search`

```typescript
// model/schema.ts
const searchRunDTOSchema = z.object({ id: z.string(), status: z.enum(SEARCH_RUN_STATUSES), ..., createdAt: z.iso.datetime() });
const searchRunListDTOSchema = z.array(searchRunDTOSchema);
const startSearchRunInputSchema = z.object({ count: z.number().int().min(1).max(100).optional() });

// model/types.ts
type SearchRunDTO = z.infer<typeof searchRunDTOSchema>;
interface SearchRun extends Omit<SearchRunDTO, 'createdAt' | ...> { createdAt: Date; ... }
type StartSearchRunInput = z.infer<typeof startSearchRunInputSchema>;

// api/search.api.ts  (server-only)
async function listSearchRuns(): Promise<SearchRun[]> {
  const runs = await backendRequest('/search-runs', { schema: searchRunListDTOSchema });
  return runs.map(mapSearchRun).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

// api/search.actions.ts  ('use server')
async function startSearchRunAction(input: unknown = {}) {
  await requireSession();
  const parsed = startSearchRunInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, reason: 'error', message: 'Invalid search size' };
  try {
    const run = await startSearchRun(parsed.data);
    revalidatePath(ROUTES.dashboard);
    return { ok: true, runId: run.id };
  } catch (error) {
    ...   // BackendError → { ok: false, reason, message }
  }
}
```

## Naming

| Item | Convention | Example |
|---|---|---|
| DTO | `<Entity>DTO` | `SearchRunDTO` |
| UI model | `<Entity>` | `SearchRun` |
| Zod schema | `<entity>DTOSchema`, `<entity>InputSchema` | `searchRunDTOSchema`, `startSearchRunInputSchema` |
| Mapper | `map<Entity>` | `mapSearchRun` |
| API function | verb + noun | `listSearchRuns`, `startSearchRun` |
| Server action | verb + noun + `Action` | `startSearchRunAction` |
| Component | PascalCase | `SearchRunList` |
