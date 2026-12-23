# SEO + Security Integration Reconciliation — 2026-12-23

## Objective

Combine the public SEO corrections with CSP nonce/security middleware on top of the latest public production branch, without dropping recent locale-navigation fixes or existing Next.js configuration.

## Correct base and ancestry

- Production base at integration creation: `portfolio` commit `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- Security source: PR #40, branch `security/csp-nonce-clean-2026-12`, head `7348304e9bead3bda8ae90d74b59e0e0d3eda27e`. That branch was two commits behind the current production base.
- Integration branch: `integration/seo-security-current-base-2026-12`, created directly from the current `portfolio` branch.
- SEO source: PR #43, branch `fix/public-seo-metadata-2026-12`. Its page metadata and `/llms.txt` route were ported onto this current-base branch.
- Current-base comparison: 19 commits ahead, 0 behind. The latest base changes to locale-aware navigation and detail links are retained.
- Earlier intermediate branch `integration/seo-security-reconciliation-2026-12` was based on the older security head and is superseded. Do not use it for review or merge.

## Integrated changes

1. Preserve per-request CSP nonce generation and CSP directives from the security work.
2. Add exact-root HTTP 308 redirect to `/ar` through `next.config.ts` redirects, which run before Middleware and avoid interfering with locale rewrites.
3. Preserve locale-prefixed `/ar/*` and `/en/*` internal rewrites and locale cookie behavior.
4. Preserve the latest `portfolio` changes to localized navigation and project/credential detail links.
5. Preserve existing `next.config.ts` image formats and `htmlLimitedBots` while adding `poweredByHeader: false` and security response headers.
6. Upgrade Next.js to 15.5.31 and PostCSS to the security branch's patched version range; add the PostCSS override.
7. Port page-specific canonical, Open Graph, and Twitter metadata.
8. Add the factual `/llms.txt` App Router endpoint.
9. Add runtime smoke coverage for root redirect, `/llms.txt`, Arabic canonical/social metadata, CSP directives/nonces, locale cookie, English route, and same-origin API protections.
10. Extend bounded Next.js server readiness to five minutes, detect early server exit, and print logs on readiness failure. The previous CI log showed the server reporting Ready only after its old readiness loop had exhausted its attempts.

## Source-level reconciliation

- Middleware retains the security branch's `securityContext()`, nonce generation, locale cookie handling, and internal rewrites. The root redirect is configured in `next.config.ts`, not in Middleware, to avoid an internal rewrite loop on `/ar`.
- The first smoke run exposed a real loop when the redirect was placed in Middleware: `/ar` was internally rewritten to `/`, where the root redirect sent it back to `/ar`. The redirect was moved to Next.js config redirects, which execute before Middleware.
- `/llms.txt` contains a dot and is intentionally excluded by the middleware matcher, so it reaches its App Router route without locale rewriting.
- `next.config.ts` retains `images.formats` and `htmlLimitedBots` from the latest production base while adding the security settings.
- Root `app/layout.tsx` reads the nonce from request headers and applies it to the JSON-LD script.
- The integration branch has no missing commits from `portfolio`.

## Verification state

- Source-level branch comparison and targeted checks confirm the current production base is retained, the middleware preserves nonce/security and locale rewrite logic, the layout emits the nonce, and the Next.js config preserves image/crawler settings while owning the root redirect.
- First combined CI run: TypeScript and production build passed; the extended runtime smoke suite reached the test script and correctly received HTTP 308 for `/`, but its first assertion compared the full absolute Location host. Next.js normalized the host from `127.0.0.1` to `localhost`, while preserving the required `/ar` path.\n- Corrected the test to assert the redirect pathname rather than an implementation-dependent host string. A fresh CI run for the corrected head is pending.
- The root 308 status was observed in the first runtime smoke attempt. The subsequent location-path assertion was corrected; the full smoke suite has not yet completed successfully.
- Previous standalone SEO CI passed TypeScript and production build.
- Previous security CI passed TypeScript/build and dependency/secret checks, but its runtime smoke test failed because its readiness loop expired before the Next.js server reported Ready. The new integration adjusts that bounded wait and improves diagnostics.

## Deferred checks

- Confirm latest integration-branch TypeScript and production build.
- Confirm runtime smoke suite passes end-to-end, including CSP nonce, root redirect, and `/llms.txt`.
- Review remaining overlap with PR #39 and PR #40 before considering merge.
- Inspect protected Vercel Preview when quota/access permits.
- Continue the DIPEP responsive, accessibility, performance, and CMS integration test plan in its planned phases.

## Change control

- No merge to `portfolio`.
- No production deployment or alias promotion.
- No database writes or migrations.
- No environment-variable, DNS, or Vercel project-setting changes.
