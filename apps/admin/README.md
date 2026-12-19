# Independent DIPEP Administration Application

This is a separate React/Vite SPA with a Vercel Node.js Functions API. It is deployed as its own Vercel project and is not part of the public Next.js site.

## Verified infrastructure state (2026-12-19)

- Vercel project: `dipep-admin`; project ID: `prj_HiOSbbhtoScZcNhbE0X0f1hx5bqy`.
- Source branch: `feat/admin-platform-foundation`; application root: `apps/admin`.
- Neon PostgreSQL project: `wandering-poetry-36251011`; target branch: `development` (`br-orange-cake-bhkl0lsz`); database: `neondb`.
- Initial database migrations 0001–0003 and the additive login-lockout migration 0004 are applied.
- The active owner allowlist row is provisioned in `public.admin_accounts`, and the matching Neon Auth user exists. The Auth user is currently **not email-verified**; complete the email OTP verification flow before first successful owner sign-in. The Worker requires a valid, verified session whose subject and email match the allowlist row.
- The twelve application tables exist. At the latest read-only verification, `admin_accounts` contained the owner row and the content, revision, media, settings, taxonomy and audit tables contained zero rows.
- The canonical bilingual content manifest builder and guarded importer are present. The manifest has not been generated/reviewed and no content records have been imported.
- Owner-only content CRUD, revision, archive/publish and audit APIs plus the bilingual registry UI are implemented in source. Runtime behavior has not yet been verified by a deployed Worker.
- A public read API exists, but the public website is not connected.
- Runtime DB role: `dipep_admin_runtime`; use only this least-privilege role for the Worker.
- Vercel project `dipep-admin` is created and linked to this repository with root directory `apps/admin`. The Vercel preview deployment is being validated.
- Cloudflare R2 API reports that R2 must first be enabled in the Cloudflare Dashboard. No R2 bucket is currently verifiable in this account; uploads remain unavailable. No paid subscription has been initiated.
- Tests and deployment remain pending. Do not claim production readiness.

See [DEPLOYMENT_RUNBOOK.md](./DEPLOYMENT_RUNBOOK.md) for the remaining safe sequence.

## Local setup

1. Use Node.js 22.19+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Configure Cloudflare and Neon development credentials locally without committing them.
5. Run `npm run dev`.

## Secrets

Install the runtime database URL only as a Cloudflare Worker secret named `DATABASE_URL`. Never commit it or place it in a Vite variable. Auth base/JWKS URLs are public branch configuration and currently appear in `cloudflare.config.ts`.

## Architecture

- Browser: React + Vite + Neon Auth client; auth traffic uses the same-origin `/api/auth` Worker proxy and retrieves JWTs from `getSession().session.token`.
- API: Vercel Node.js Function proxies managed Neon Auth requests, applies persistent failed-password lockout, and verifies admin API sessions server-side through Neon Auth JWKS.
- Data: Neon PostgreSQL through the Neon serverless HTTP driver and Drizzle.
- Authorization: valid verified Auth identity plus active matching `admin_accounts` row. Deny by default.
- Media: Cloudflare R2 is the intended provider; enablement, private bucket provisioning and upload pipeline are pending.

## Import and disclosure controls

- Generate and review the canonical manifest before importing. The guarded importer requires both `--apply` and `DIPEP_IMPORT_APPROVED=YES`.
- Import only to Neon development, using the least-privilege runtime role.
- Do not import unreviewed or unverified personal claims, credentials, ownership, or media references.
- Preserve the AEGIS-TITAN public-summary-only disclosure boundary.
- Do not connect the admin API to the public website until content mapping, import reconciliation, media handling and public read contracts are verified.
- No merge into the public-site branch or production deployment is authorized by this document.
