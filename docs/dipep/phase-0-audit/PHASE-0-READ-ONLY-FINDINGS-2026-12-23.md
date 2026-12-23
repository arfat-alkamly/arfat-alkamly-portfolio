# DIPEP Phase 0 — Read-only Findings Addendum

Date: 2026-12-23
Preparation branch: `dipep/phase-0-audit-prep-2026-12`
Production baseline: `portfolio` at `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`
Admin branch inspected: `feat/admin-vercel-runtime` at `796a64e1e68f609a23b332f263fef2c3064c763a`
Scope: GitHub source, branch graph, selected documentation, workflow history, and repository tree. No source/runtime/database mutation.

## 1. Verified production-branch source inventory

The `portfolio` tree contains 162 entries and includes:
- Next.js application routes, `middleware.ts`, `next.config.ts`, `app/sitemap.ts`, `app/robots.ts`, `lib/seo.ts`, and structured-data modules.
- Root `package.json` with Next.js 15.5.28 and React 19.1.2.
- No root `package-lock.json`, `pnpm-lock.yaml`, or `yarn.lock`.
- No root `vercel.json`.
- No `apps/admin`, root Drizzle schema, or database migration directory.
- No `llms.txt` file or `app/llms.txt/route.ts`.

These are observations of the checked-in production branch tree, not proof that external Vercel settings or external services do not exist.

## 2. Admin implementation and branch topology

The `feat/admin-vercel-runtime` tree contains a separate React/Vite admin SPA, Vercel Node.js API adapter, Drizzle schema, eight SQL migrations, Neon Auth integration, content API/worker handlers, unit tests, Playwright E2E configuration, and dedicated GitHub Actions workflows.

Current admin branch HEAD: `796a64e1e68f609a23b332f263fef2c3064c763a`.

The branch comparison results must be recorded precisely:
- `portfolio` → `feat/admin-platform-foundation`: 163 commits ahead, 0 behind.
- `feat/admin-platform-foundation` → `feat/admin-vercel-runtime`: diverged; admin-vercel-runtime is 172 commits ahead and 11 commits behind the foundation branch relative to their merge base.
- `portfolio` → `ee/security-ci-foundation`: 55 commits ahead, 0 behind.
- `portfolio` → `dipep/phase-0-audit-prep-2026-12`: 3 commits ahead, 0 behind at the time of comparison.

The prior initial reconciliation note that described admin-vercel-runtime as 324 commits ahead and 0 behind is inaccurate and must not be used. The two admin branches have diverged; do not assume a simple linear upgrade or merge them wholesale. Review the 11 commits unique to the foundation branch and the 172 commits unique to the Vercel branch before any integration decision.

## 3. Admin CI evidence

The GitHub Actions API returned successful runs on commit `7c5a775050281328102895bdd702697343804477`:
- Admin Vercel validation: run 51201479192 — success.
- Admin browser E2E: run 51201478946 — success.
- Admin CodeQL: run 51201478982 — success.
- Admin security checks: run 51201478992 — success.
- Cross-project compatibility: run 51201479002 — success.

The current branch HEAD `796a64e1e68f609a23b332f263fef2c3064c763a` is newer than the cited workflow commit. These results are evidence for the earlier commit only; they do not establish that the current HEAD has passed all workflows. CI success also does not prove live owner sign-in, successful production CRUD, media readiness, or production acceptance.

## 4. Admin runtime and data findings from branch documentation

The admin README and runbook specify:
- Separate Vercel project `dipep-admin`.
- Root directory `apps/admin`.
- Vercel Node.js Function adapter at `apps/admin/api/router.ts`.
- Neon development branch `br-orange-cake-bhkl0lsz`, database `neondb`.
- Runtime environment variable names `DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_JWKS_URL`, and `NEON_AUTH_COOKIE_SECRET`; their presence in documentation is not proof that current Vercel environment values are valid.
- Public sign-up disabled in the inspected development Auth configuration; MFA not configured.
- Media upload pipeline not implemented; managed media/taxonomy/relation workflows are not ready.

The read-only database audit document reports 60 content records, 120 translations, and 60 revisions. All 60 content records are draft/owner_private: 9 projects, 17 credentials, 17 labs, 13 research items, and 4 skill groups. It also records Drizzle/live-database index-name drift and CHECK constraints not fully represented in Drizzle. These facts are sourced from the committed read-only audit report; this addendum did not independently query Neon.

## 5. Public-site integration status

The committed public-site integration audit states:
- Public Next.js pages still read local TypeScript/data modules; they do not currently fetch from Neon.
- The admin public-content endpoint selects only published/public content with complete translations.
- All 60 current database content rows are draft/private, so the public endpoint is expected to return zero records for that dataset.
- The first integration slice exists on separate branch `test/dipep-public-integration`, with six contract tests and a READY Preview, but its API URL is not configured; it therefore uses static fallbacks and is not proof of live database integration.
- No Production deployment, public-branch merge, database write, or public Vercel environment change is recorded.

## 6. DIPEP register reconciliation

The `ee/security-ci-foundation` execution register describes Phase 0 as ACCEPTED and Phase 1 as IN_PROGRESS. It also records admin-only CI tasks as VERIFIED on `feat/admin-vercel-runtime`, while the same plan still lists some public-site, database, and authentication work as blocked or not started.

This is a documentation state that must be reconciled with the branch-specific admin implementation and its current verification evidence. Do not reinterpret a Phase 0 acceptance as permission to merge, deploy, mutate Neon, or change authentication-provider settings.

## 7. Confirmed blockers and next audit work

1. Correct the admin branch ancestry record and review the 11 commits missing from the Vercel branch.
2. Inspect all eight migrations and the full Drizzle schema against the read-only DB compatibility audit.
3. Reconcile data provenance for the 60 records before any import, update, publish, archive, or migration.
4. Resolve stale Cloudflare ADR/design references by a superseding ADR; preserve history.
5. Verify current Vercel Preview deployment and current HEAD workflow evidence before relying on the admin branch.
6. Verify live Neon Auth owner sign-in, email-verification policy, session behavior, and MFA design only through separately authorized checks.
7. Continue the public Next.js Phase 0 review: middleware, locale routing, metadata, sitemap, robots, JSON-LD, page navigation, public CI and build reproducibility.
8. Verify custom-domain availability and Google Search Console ownership separately; no purchase or DNS changes are authorized.

## 8. Safety boundary

This addendum records source and historical CI evidence only. No edits were made to `portfolio`; no PR was merged; no Vercel setting, deployment, domain, DNS, Neon schema/data, credential, Auth-provider setting, or production configuration was changed.
