# ADR-0003 — Neon PostgreSQL

**Status:** approved for development implementation · **Date:** 2026-12-19

## Decision

Use Neon PostgreSQL 17 in AWS EU Central (Frankfurt). The new project is `arfat-digital-identity-platform`. Preserve the default `main` branch and perform current implementation writes only on `development`.

## Consequences

- The database is isolated from the public site's current static TypeScript content and Vercel runtime.
- Schema changes are versioned as SQL/Drizzle migrations and first applied to development.
- The application uses the dedicated `dipep_admin_runtime` role, scoped to read/write on `public`.
- The Neon owner role is reserved for provisioning and migrations; never use it in request handlers.
- Production/main-branch migrations and public integration require later approval.