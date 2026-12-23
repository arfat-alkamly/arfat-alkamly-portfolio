# SEO + Security Integration Reconciliation — 2026-12-23

## Objective

Combine the approved public SEO corrections with the CSP nonce/security middleware without replacing or weakening either implementation. This is an isolated integration branch for review; it is not a production merge.

## Branch ancestry

- Current public base at reconciliation: `portfolio` commit `0c9ef242d219f75d875fed00c1060cd148fa3027`.
- Security source: PR #40, branch `security/csp-nonce-clean-2026-12`, head `7348304e9bead3bda8ae90d74b59e0e0d3eda27e`.
- Integration branch: `integration/seo-security-reconciliation-2026-12`, created directly from the PR #40 head.
- SEO source: PR #43, branch `fix/public-seo-metadata-2026-12`. The public route metadata and `/llms.txt` endpoint were ported onto the security-based integration branch.
- The root redirect was not copied from the SEO branch wholesale. It was inserted into the security middleware while retaining its CSP nonce generation, locale rewrite behavior, cookie handling, and matcher.
- The original PR #43 remains a draft and is not the integration target. No production branch was changed.

## Integrated changes

1. Preserve the security middleware's per-request nonce and CSP directives.
2. Add an exact-root HTTP 308 redirect to `/ar` before the security/locale rewrite flow.
3. Keep locale-prefixed `/ar/*` and `/en/*` internal rewrites intact.
4. Keep dotted paths (including `/llms.txt`) outside middleware rewriting, so the App Router route can serve the plain-text endpoint.
5. Port the page-specific canonical, Open Graph, and Twitter metadata improvements to existing public routes.
6. Port the factual `/llms.txt` endpoint.
7. Extend the runtime smoke suite to cover:
   - root 308 redirect and exact `Location`;
   - `/llms.txt` status and plain-text content type;
   - Arabic canonical and social metadata;
   - existing CSP directives, nonce attributes, locale cookie, English route, and same-origin API protections.
8. Increase the bounded Next.js server readiness window from roughly 2.5 minutes to 5 minutes, add early-exit diagnostics, and print logs on readiness failure. The prior CI log showed the server reporting Ready only after the readiness loop had already exhausted its attempts.

## Verification state

- Source files have been ported and reviewed for the intended composition.
- The runtime test harness has been corrected to tolerate slower server startup while remaining bounded.
- CI for this new integration branch is pending the draft pull request.
- No HTTP or browser result is claimed until the new CI and/or an authorized Preview test actually runs.
- The previous standalone SEO branch passed TypeScript and production build.
- The previous security branch passed TypeScript/build and security scans, but its runtime smoke job failed at server readiness. This integration branch addresses that readiness timeout and adds SEO assertions.

## Deferred checks

- Confirm latest integration-branch TypeScript and production build.
- Confirm smoke suite passes end-to-end, including CSP nonce and root/llms checks.
- Reconcile any remaining overlap with PR #39 and PR #40 before considering merge.
- Inspect protected Vercel Preview when access/quota permits.
- Run the full DIPEP responsive, accessibility, performance, and content-management test plan in the planned phases.

## Change control

- No merge to `portfolio`.
- No production deployment or alias promotion.
- No database writes or migrations.
- No environment-variable, DNS, or Vercel project-setting changes.
