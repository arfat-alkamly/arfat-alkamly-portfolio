# DIPEP Administration — Vercel Runtime

The administration application is an independent React/Vite SPA with a Vercel Node.js API function. It is isolated from the public Next.js site and is deployed from `feat/admin-platform-foundation`.

## Runtime architecture

- **Hosting:** Vercel project `dipep-admin`, application root `apps/admin`.
- **Frontend:** React 19 + Vite; static build output in `dist/`.
- **API:** `api/[...path].ts` adapts Vercel Node.js requests to Web `Request`/`Response` and invokes the existing API handler.
- **Authentication:** The browser SDK connects directly to the development branch Neon Auth endpoint using the public `VITE_NEON_AUTH_URL` value. No same-origin auth proxy is used.
- **Database:** Neon PostgreSQL on the `development` branch, using the least-privilege `dipep_admin_runtime` connection.
- **Authorization:** the Vercel API verifies Neon Auth JWT signature, issuer, audience, and verified-email claim, then requires an active `admin_accounts` row matching both auth user ID and email. Deny by default.
- **Validation:** Run `npm run typecheck`, `npm run build`, and `npm run test:e2e` manually before release.

## Vercel environment variables

Configure these as server-side Vercel variables only:

- `DATABASE_URL`: least-privilege Neon development runtime connection string.
- `NEON_AUTH_BASE_URL`: server-only Neon Auth development endpoint, used to validate JWT issuer.
- `VITE_NEON_AUTH_URL`: public Neon Auth development endpoint, used by the browser SDK. It is not a secret.
- `NEON_AUTH_JWKS_URL`: Neon Auth development JWKS endpoint.

These variables are scoped to Vercel Preview and Development environments only. Do not add development database credentials to Production. Never expose them through `VITE_*` variables or commit them to Git.

## Local development

1. Use Node.js 22.
2. Copy `.env.example` to a local `.env.local` and fill it with development-only values.
3. Run `npm install`.
4. Run `npm run dev` for the Vite interface.
5. Run `npm run typecheck`, `npm run build`, and `npm run test:e2e` before submitting changes.

The Vite development server serves the UI. For full local API/auth integration, run the app through Vercel's local function runtime with the same development-only environment variables.

## Security and release boundaries

- Vercel Preview deployments are protected by Vercel team SSO.
- Public registration remains disabled; owner access is allowlisted.
- Keep owner authorization checks in the Vercel API intact. Neon Auth owns the sign-in/session flow; never move owner authorization into the browser.
- The public website and its `portfolio` branch are not part of this project.
- Do not import content or connect public-site reads until the owner has reviewed the canonical import manifest and public content contract.
- Media upload remains unavailable until a private storage provider and upload pipeline are selected and tested.
- No production deployment or production database access is authorized by this setup.
