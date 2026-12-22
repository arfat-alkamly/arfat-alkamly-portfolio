# DIPEP Stage 0 — Readiness Evidence Report

**Date:** 2026-12-23  
**Branch inspected:** feat/admin-vercel-runtime  
**Repository:** arfat-alkamly/arfat-alkamly-portfolio  
**Scope:** read-only repository, GitHub Actions, Vercel and Neon inspection  
**Status:** PARTIALLY EVIDENCED — implementation gate not yet cleared

## Executive result

The administration foundation is real and deployable as a Vite SPA plus a Vercel Node.js Function. It is not yet the complete Gate Hub defined by the DIPEP plan. The current UI has Overview, Content and Activity; the API covers owner authentication, content CRUD/lifecycle, revisions, audit and a public projection. Remaining product domains are not complete end-to-end.

## Evidence

### Runtime and source boundaries

- Repository default branch is portfolio; this inspection used feat/admin-vercel-runtime.
- Root package.json / next.config.ts belong to the public Next.js site. Admin has its own apps/admin/package.json, Vite configuration and Vercel configuration.
- Vercel project dipep-admin reports framework vite. apps/admin/vercel.json builds the Vite SPA and routes API requests to apps/admin/api/router.ts.
- The API adapter imports apps/admin/src/worker/index.ts and runs it through a Vercel Node.js Function. Historical Cloudflare ADR/config/workflow artifacts remain inconsistent with the active Vercel deployment.
- Latest inspected Preview deployment: dpl_7UfZG4KQRNvNUzvAyhurckqYWHkm, READY, branch feat/admin-vercel-runtime, commit 32e68998c2a5cfe0f973010375e0b72aad356733. This is not a production deployment.

### CI evidence

- GitHub Actions run 51126326771, commit 0c2417b677ca2a2fbe47540de6253e5b67ebec86: success.
- The job passed dependency installation, Vercel SPA build and TypeScript typecheck.
- This does not establish E2E, security, accessibility, performance or full regression success. No dedicated test/e2e directory or test script was found in the inspected admin tree.

### UI and API coverage

- UI: Overview, Content, Activity.
- Inspected API: auth proxy, owner setup, health, owner identity, overview, content list/detail/create/update, publish, archive, revisions, audit and public content projection.
- Planned modules not yet evidenced as complete end-to-end include profile/CV, education, experience, skills/taxonomy, organizations, dedicated project/lab/research managers, media, pages/navigation, localization, SEO/publishing queue, visitor intelligence and protected system operations.

### Neon development inventory

Project wandering-poetry-36251011, branch br-orange-cake-bhkl0lsz (development), database neondb.

| Relation | Rows |
|---|---:|
| content_items | 60 |
| content_translations | 120 |
| content_revisions | 60 |
| audit_events | 1 |
| admin_accounts | 1 |
| media_assets | 0 |
| media_translations | 0 |
| taxonomy_terms | 0 |
| content_media | 0 |
| content_relations | 0 |
| content_terms | 0 |
| site_settings | 0 |

The 60 content records are draft/private: 9 projects, 17 credentials, 17 labs, 13 research and 4 skills. All carry source_reference=github:portfolio and the same creation timestamp 2026-12-22T18:07:47.062Z. This is partial provenance only; exact source commit, manifest hash and importer lineage remain unverified. No re-import or data write is authorized.

Neon snapshots listing returned no project snapshots. Neon object storage is enabled and a private bucket dipep-admin-media exists, but the application media pipeline has not been verified.

### Auth and operational risks

- Email/password is enabled; public sign-up is disabled.
- Live Auth settings have email verification disabled, while ADR-0005/runbook language says verification is required. The inspected owner authorization validates JWT signature/issuer/audience and active owner mapping but does not visibly enforce an email-verified claim.
- Browser admin requests use a Bearer session token. The planned HttpOnly cookie/BFF/CSRF design is not implemented/evidenced.
- Vercel aggregated historical errors show 6 application-exit-code-1 occurrences and 2 owner-setup database permission errors (42501) on older deployments. No runtime logs were returned in the latest 45-minute query; that is not a health guarantee.

## Prioritized next work

1. Resolve ADR-001 and reconcile stale Cloudflare artifacts with the active Vercel runtime.
2. Resolve Auth verification policy and ADR-003 before any authentication refactor.
3. Match the 60 records to the exact source manifest/commit; establish a verified recovery path before data changes.
4. Decide Neon Storage vs R2 and design secure upload/download before implementing media.
5. Define stable API/domain contracts and split Stage 1 into non-overlapping workstreams.
6. Add dedicated tests and browser acceptance evidence; retain successful CI build/typecheck as baseline evidence only.

## Change and approval statement

This report records read-only evidence. No source code, database schema/data, credentials, Auth settings, Vercel settings, deployments, merges or public portfolio branch were changed. It does not authorize implementation, migrations, imports, provider changes or production release.
