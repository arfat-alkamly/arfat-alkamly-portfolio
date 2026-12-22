# DIPEP Administration — Vercel Deployment Runbook

**Hosting:** Vercel only  
**Vercel project:** `dipep-admin`  
**Project ID:** `prj_HiOSbbhtoScZcNhbE0X0f1hx5bqy`  
**Repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Branch:** `feat/admin-vercel-runtime`  
**Root directory:** `apps/admin`  
**Database target:** Neon development branch `br-orange-cake-bhkl0lsz` only

## Deployment architecture

- Frontend: React + Vite static SPA.
- API: Vercel Node.js Function at `api/router.ts`; `vercel.json` forwards `/api/*` requests to this adapter.
- Authentication: Neon Auth through the same-origin `/api/auth` proxy.
- Database: Neon PostgreSQL using runtime role `dipep_admin_vercel_runtime`.
- The public Next.js portfolio is a separate Vercel project. Do not change its `portfolio` branch or promote this admin project as part of routine development.
- Cloudflare Workers and Render are not deployment targets for DIPEP Admin.

## Required server-side environment

The Vercel Function expects:

- `DATABASE_URL` — Neon development connection string using `dipep_admin_vercel_runtime`; secret.
- `NEON_AUTH_BASE_URL` — Neon Auth base URL for the same development branch.
- `NEON_AUTH_JWKS_URL` — matching JWKS endpoint.
- `NEON_AUTH_COOKIE_SECRET` — private cookie-signing secret for the same-origin auth proxy.

This runbook describes required variables, not proof that each Vercel environment currently has them configured. Verify Preview configuration and health before relying on a deployment. Never put secrets in Vite variables or commit them.

## Build settings

- Framework: Vite
- Node.js: 22.23.x or newer Node 22 patch release
- Install: `npm ci --no-audit --no-fund`
- Build: `npm run build`
- Output: `dist`

## Authentication and access controls

The development Neon Auth configuration was read-only inspected on 2026-12-23:

- Email/password sign-in enabled.
- Public sign-up disabled.
- Email verification is not required by the current provider configuration.
- MFA is not configured.
- Trusted origins include the Vercel project domain and the admin branch preview domain.

The Worker verifies Neon Auth JWT signatures and requires an active matching owner record in `public.admin_accounts`. Keep Preview protected; do not bypass SSO or expose the admin API publicly. MFA/stronger owner assurance remains a production-security blocker and requires a separately approved design. Do not alter Neon Auth settings without explicit authorization.

## Data safety

- Use Neon development only. Never point this admin project at the Neon main branch.
- The development database currently contains 60 content records, 120 translations and 60 revisions. Their import provenance still needs reconciliation.
- Do not re-import, overwrite, delete, migrate or publish existing content until provenance and a restorable backup have been verified.
- Generate and review the canonical manifest before any future import. The guarded importer requires both `--apply` and `DIPEP_IMPORT_APPROVED=YES`.
- Preserve the AEGIS-TITAN public-summary-only disclosure boundary.
- Media tables are empty and the upload pipeline is not implemented. Do not claim uploads are available.

## Verification and release gates

Before relying on a Preview, verify:

1. Vercel build reaches READY for the current commit.
2. `/api/health` returns the expected configured state.
3. Neon Auth sign-in and session restoration work in the real browser.
4. Owner-only API authorization rejects missing, invalid and non-owner sessions.
5. Content create/update/revision/archive/publish operations work against development data, with audit events and optimistic concurrency.
6. CSP, cookie attributes, origin checks and rate limiting behave as intended.
7. Browser E2E, unit/contract tests, CodeQL, Semgrep and dependency audit pass.
8. Data provenance and backup/restore have been verified before any data mutation.

No Production deployment, merge into `portfolio`, public-site integration, database DDL/data mutation, auth-provider setting change, or Vercel environment change is authorized by this runbook.
