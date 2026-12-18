# Independent DIPEP Administration Application

This is a separate React/Vite SPA and Cloudflare Worker API. It is not part of the public Next.js runtime or Vercel deployment.

## Current state

- Worker target: `arfat-admin`; intended hostname: `https://arfat-admin.arfat-alkamly.workers.dev`.
- Neon PostgreSQL 17 project: `arfat-digital-identity-platform`, Frankfurt.
- Implementation writes target the Neon `development` branch.
- Neon Managed Better Auth is provisioned; public sign-up is disabled and email verification is required.
- Initial database migrations 0001–0003 are applied; no content records have been imported.
- Owner-only content list/detail/create/update/archive/publish/revision/audit endpoints and a bilingual registry UI are implemented; revision/audit writes are part of the same Neon HTTP transaction batch.
- A public read API is implemented with allowlisted projections, but the public website is not connected.
- The profile/About, education and leadership source data is centralized and included in the 103-record import preparation workflow.
- The CV consumes canonical project, credential, skill, education and leadership sources.
- Content manifest and explicitly gated import scripts are present; the manifest/import have not been run.
- Runtime DB role: `dipep_admin_runtime`; privileges are narrowed to content CRUD, owner lookup, and append-only revision/audit writes. It cannot delete records or mutate owner allowlist/audit history.
- Owner allowlist row is not yet provisioned; the login UI now includes email-verification OTP and password-reset flows needed after the owner account is created.
- R2 is not enabled on the Cloudflare account; bucket provisioning and upload API are blocked until R2 is enabled in the Cloudflare Dashboard. No paid subscription was initiated.
- Worker build and deployment are pending; `workers.dev` hostname is reserved but not live.
- Tests are deferred by owner direction.

See [DEPLOYMENT_RUNBOOK.md](./DEPLOYMENT_RUNBOOK.md) for the remaining account-level prerequisites and safe deployment sequence.

## Local setup

1. Use Node.js 22.19+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Authenticate Cloudflare CLI with `cf auth login`.
5. Run `npm run dev`.

## Secrets

Install the runtime database URL only as a Cloudflare Worker secret named `DATABASE_URL`. Never commit it or place it in a Vite variable. Auth base/JWKS URLs are public branch configuration and currently appear in `cloudflare.config.ts`.

## Architecture

- Browser: React + Vite + Neon Auth client; cross-origin requests include credentials and retrieve JWTs from the documented `getSession().session.token` API.
- API: Cloudflare Worker with server-side EdDSA JWT verification through Neon Auth JWKS.
- Data: Neon PostgreSQL through the Neon serverless HTTP driver and Drizzle.
- Authorization: valid verified Auth identity plus active matching `admin_accounts` row. Deny by default.
- Media: Cloudflare R2 is the intended provider; provisioning and upload pipeline are pending.

Do not connect the admin API to the public website until content mapping, import reconciliation and public read contracts are complete. Do not expose private drafts, sensitive media, audit records or operational settings. Preserve the AEGIS-TITAN disclosure boundary. No merge or production deployment without DIPEP approval.