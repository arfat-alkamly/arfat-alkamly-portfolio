# DIPEP Administration — Gate Hub

The administration application is a separate React/Vite SPA with a Vercel Node.js Function API. It is not part of the public Next.js portfolio.

## Source and runtime

- Repository: `arfat-alkamly/arfat-alkamly-portfolio`
- Administration branch: `feat/admin-vercel-runtime`
- Vercel project: `dipep-admin`
- Application root: `apps/admin`
- Hosting/runtime: Vercel only; Cloudflare is not a deployment target. Legacy Cloudflare Vite/config files and their unused dependencies have been removed from this admin package.
- API entrypoint: `api/router.ts`, which adapts Vercel requests to the shared API worker handler.
- Database: Neon project `wandering-poetry-36251011`, development branch `br-orange-cake-bhkl0lsz`, database `neondb`.
- Runtime DB role: `dipep_admin_vercel_runtime`.

The protected public-site branch `portfolio` is separate. Changes to the administration branch do not authorize a merge, public-site deployment, or public database integration.

## Runtime configuration

The Vercel Function reads these server-side environment variables:

- `DATABASE_URL` — connection string for the Neon development branch using the least-privilege runtime role.
- `NEON_AUTH_BASE_URL` — Neon Auth base URL for the same development branch.
- `NEON_AUTH_JWKS_URL` — matching Neon Auth JWKS endpoint.
- `NEON_AUTH_COOKIE_SECRET` — private secret used by the same-origin Neon Auth proxy.

Never expose these values through Vite-prefixed variables, client code, logs, or committed files. Do not use the Neon database-owner role for application traffic.

## Authentication and authorization

- Neon Managed Auth is the identity provider.
- Public sign-up is disabled on the development branch.
- Browser auth requests use the same-origin `/api/auth` proxy.
- Admin API requests require a valid Neon Auth JWT verified against the branch JWKS and an active matching `admin_accounts` owner row.
- The owner allowlist is checked on every protected API request; UI navigation is not an authorization boundary.
- MFA is not currently configured in the Neon Auth integration. Production security acceptance remains blocked until a stronger approved control is designed.
- Do not change provider settings, owner credentials, or database roles without explicit authorization.

## Database and content safety

The development database contains the existing content records and revisions. Their provenance must be reconciled before any import, overwrite, deletion, migration, or public exposure. Do not rerun the content importer.

The database currently has no populated media, taxonomy, site-settings, or content-relation workflows. A media upload pipeline is not implemented and must not be represented as available.

Preserve the AEGIS-TITAN public-summary-only disclosure boundary. Keep all new content private/draft until bilingual completeness, disclosure policy, and publication approval are verified.

## Local development

- Node.js: 22.23.x or newer Node 22 patch release.
- Install exact dependencies with `npm ci`.
- Start the SPA with `npm run dev`.
- Build the Vercel SPA with `npm run build`.
- Type-check with `npm run typecheck` (including the Vercel API adapter, worker contracts and Playwright configuration).
- Run unit/worker contract tests with `npm run test:unit`.
- Run browser tests with `npx playwright install chromium` followed by `npm run test:e2e`.

Never commit `.env.local`, runtime secrets, authentication tokens, or database credentials.

## Verification

GitHub Actions validates the Vite build, TypeScript, unit/worker contracts, Playwright browser smoke tests, CodeQL, Semgrep and production dependency audit. Passing these checks does not establish successful owner authentication against the live Neon Auth service, successful CRUD against the live database, media readiness, or production readiness.

See:
- [Deployment runbook](./DEPLOYMENT_RUNBOOK.md)
- [DIPEP administration plan](../../docs/DIPEP/ADMIN_COMPLETE_IMPLEMENTATION_PLAN.md)
- [Execution registers](../../docs/DIPEP/EXECUTION_REGISTERS.md)
