# ADR-001: Layered Architecture with Domain Modules

> **Note (2026-12-09):** app data later moved from Firestore to the lead API (NestJS + Postgres); Firebase is now used for sign-in only. See [Architecture Overview](../architecture/overview.md). The text below is the original record.

## Status
Accepted

## Context
The project needs a small, predictable structure that scales with features, keeps Firebase infrastructure out of domain code, and follows Next.js 16 App Router conventions.

## Decision
Five layers with a strict downward dependency direction: `app → widgets → modules → services → shared`. Each module has `api/` (reads + server actions), `model/`, `lib/`, `ui/`, `index.ts`. This mirrors the team's base template (`base-repo-react-real-projects`), swapping Supabase + custom backend for Firebase Auth + Firestore via the Admin SDK.

## Alternatives
- **Client-side Firestore with security rules** — rejected for now: two authorization models (rules + server) to keep in sync; harder to validate/mapping consistently.
- **Separate API server (Cloud Functions / Express)** — rejected: unnecessary hop; Next.js server actions and route handlers on Vercel already run server-side with the Admin SDK.
- **Feature-Sliced Design** — over-constraining at this scale.

## Consequences
+ Clear file placement; infrastructure changes stay in `services/`.
+ A single authorization point (`requireSession`).
− Every Firestore access requires a server round-trip (no realtime listeners by default).
− Barrel files and Suspense boundaries add small boilerplate.
