# DIPEP Administration — Vercel Runtime

The administration application is an independent React/Vite SPA with a Vercel Node.js API function. It is isolated from the public Next.js site and is deployed from `feat/admin-platform-foundation`.

## Runtime architecture

- **Hosting:** Vercel project `dipep-admin`, application root `apps/admin`.
- **Frontend:** React 19 + Vite; static build output in `dist/`.
- **API:** `api/[...path].ts` adapts Vercel Node.js requests to Web `Request`/`Response` and invokes the existing API handler.
- **Authentication:** Managed Neon Auth through the same-origin `/api/auth/*` proxy. Do not call Neon Auth directly from the browser; the proxy enforces persistent failed-login lockout.
- **Database:** Neon PostgreSQL on the `development` branch, using the least-privilege `dipep_admin_runtime` connection.
- **Authorization:** verified Neon Auth identity plus an active matching `admin_accounts` owner row. Deny by default.
- **Browser checks:** Playwright; CI runs typecheck, production build and Chromium E2E tests.

## Vercel environment variables

Configure these as server-side Vercel variables only:

- `DATABASE_URL`: least-privilege Neon development runtime connection string.
- `NEON_AUTH_BASE_URL`: Neon Auth development endpoint.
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
- Keep the same-origin auth proxy and login lockout guard intact.
- The public website and its `portfolio` branch are not part of this project.
- Do not import content or connect public-site reads until the owner has reviewed the canonical import manifest and public content contract.
- Media upload remains unavailable until a private storage provider and upload pipeline are selected and tested.
- No production deployment or production database access is authorized by this setup.
