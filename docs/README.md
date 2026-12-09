# Lead Generation — Documentation

## Project Overview

A lead-generation app for Canadian local businesses: users describe what they sell in a 7-step onboarding, then search runs find matching businesses (Google Places + their websites) and show them in a lead table. Data lives in our NestJS lead API (repo `lead-generation-clean`, Postgres); Firebase is used for sign-in only.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components) |
| Language | TypeScript (strict) |
| Auth | Firebase Authentication + server session cookie |
| Data | Lead API (NestJS + Postgres), called from the Next server via `services/api/backend.ts` |
| Mutations | Next.js Server Actions |
| Styling | Tailwind CSS 4 |
| Validation | Zod |
| Hosting | Vercel |

## Architectural Principles

1. **Layered separation** — UI, domain logic, infrastructure and shared utilities live in distinct layers.
2. **Domain-driven modules** — each domain (`auth`, `searchProfile`, `search`) owns its API, actions, model, UI and lib.
3. **Server-first** — Server Components by default; the browser never calls the lead API, the Next server does.
4. **Type safety end-to-end** — Zod validates lead API responses and user input; types are inferred from the schemas and DTOs are mapped to UI models.
5. **Explicit authorization** — every protected page and server action calls `requireSession()`; the lead API scopes data to the signed-in user.

## Design

Mockups live in the Claude Design artifact **leadscout landing**: https://claude.ai/artifact/Am1vzsxj71PrnDj25jesii

| Path inside the artifact | Contents |
|---|---|
| `project/Main.dc.html` | Landing page |
| `project/onboarding/Onboarding.dc.html` | Onboarding flow: Step1–Step7 with states (Error, Filled, Loading, NoSuggestions, SmallMarket, NoMustHave, Uploaded), Scanning, Leads, Final, Mobile variants |
| `project/canvas.json` | Artboard layout |

When talking to an AI assistant, "design/onboarding" refers to this artifact.

## Documentation Map

| Document | Purpose |
|---|---|
| [Architecture Overview](./architecture/overview.md) | Layers and responsibilities |
| [Folder Structure](./architecture/folder-structure.md) | Where every file goes |
| [Auth Flow](./architecture/auth-flow.md) | Firebase login, session cookie, proxy, guards |
| [Data Flow](./architecture/data-flow.md) | Reads, writes, validation, mapping |
| [Search Profile](./architecture/search-profile.md) | Onboarding data model and its API |
| [Search Pipeline](./architecture/search-pipeline.md) | Search runs: start, Scanning, lead table |
| [Module Pattern](./conventions/module-pattern.md) | How to structure a domain module |
| [Environment](./infrastructure/environment.md) | Environment variables |
| [Deployment](./infrastructure/deployment.md) | Vercel + Firebase setup |
| [ADR-001](./decisions/adr-001-architecture.md) | Layered architecture decision |
| [ADR-002](./decisions/adr-002-auth-strategy.md) | Session cookie auth decision |
