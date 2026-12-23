# SEO + Security Integration Reconciliation — 2026-12-23

## Objective

Combine the public SEO corrections with CSP nonce/security middleware on top of the latest public production branch, without dropping recent locale-navigation fixes or existing Next.js configuration.

## Correct base and ancestry

- Production base at integration creation: `portfolio` commit `1498ccb4a7bbfe13e59ef1becdbe2587064cca5a`.
- Security source: PR #40, branch `security/csp-nonce-clean-2026-12`, head `7348304e9bead3bda8ae90d74b59e0e0d3eda27e`. That branch was two commits behind the current production base.
- Integration branch: `integration/seo-security-current-base-2026-12`, created directly from the current `portfolio` branch.
- SEO source: PR #43, branch `fix/public-seo-metadata-2026-12`. Its page metadata and `/llms.txt` route were ported onto this current-base branch.
- Current-base comparison: no commits are missing from `portfolio`. The latest base changes to locale-aware navigation and detail links are retained.
- Earlier intermediate branch `integration/seo-security-reconciliation-2026-12` was based on the older security head and is superseded. Do not use it for review or merge.

## Integrated changes

1. Preserve per-request CSP nonce generation and CSP directives from the security work.
2. Add exact-root HTTP 308 redirect to `/ar` in Middleware, with an explicit internal-rewrite marker so `/ar` can rewrite to `/` without being redirected back.
3. Preserve locale-prefixed `/ar/*` and `/en/*` internal rewrites and locale cookie behavior.
4. Preserve the latest `portfolio` changes to localized navigation and project/credential detail links.
5. Preserve existing `next.config.ts` image formats and `htmlLimitedBots` while adding `poweredByHeader: false` and security response headers.
6. Upgrade Next.js to 15.5.31 and PostCSS to the security branch's patched version range; add the PostCSS override.
7. Port page-specific canonical, Open Graph, and Twitter metadata across all existing public sections; complete EduNivora's previously missing social URLs/images.
8. Add the factual `/llms.txt` App Router endpoint.
9. Add runtime smoke coverage for root redirect, `/llms.txt`, `robots.txt`, localized XML sitemap routes/alternates, Arabic and English home metadata, six localized project/credential/organization detail routes, CSP directives/nonces, locale cookie, and same-origin API protections.
10. Extend bounded Next.js server readiness to five minutes, detect early server exit, and print logs on readiness failure. The previous CI log showed the server reporting Ready only after its old readiness loop had exhausted its attempts.
11. Ensure mobile navigation uses a single non-wrapping horizontally scrollable row at the mobile breakpoint, preventing links from wrapping out of the intended swipe-navigation pattern.

## Source-level reconciliation

- Middleware retains the security branch's `securityContext()`, nonce generation, locale cookie handling, and internal rewrites. A direct `/` visit receives 308 to `/ar`. When `/ar` is internally rewritten to `/`, a request marker identifies that internal pass; it continues with `NextResponse.next()` and re-establishes a matching CSP nonce/header instead of redirecting. The default non-locale branch also uses `NextResponse.next()` rather than rewriting a URL to itself, preventing a self-rewrite loop on nested detail routes.
- Two runtime experiments exposed redirect-loop behavior: placing the root redirect in Middleware without a marker caused `/ar` to loop; moving it to `next.config.ts` redirects also caused a loop because the redirect rule was re-applied to the internal rewrite destination. The final approach keeps the redirect in Middleware but distinguishes the internal rewrite pass.
- A broader smoke test then exposed a self-rewrite in the default Middleware branch, which was using `NextResponse.rewrite(request.nextUrl)` after locale routing. Restoring `NextResponse.next()` fixed the nested route timeout without removing CSP headers.
- `/llms.txt` contains a dot and is intentionally excluded by the middleware matcher, so it reaches its App Router route without locale rewriting.
- `next.config.ts` retains `images.formats` and `htmlLimitedBots` from the latest production base while adding the security settings.
- Root `app/layout.tsx` reads the nonce from request headers and applies it to the JSON-LD script.
- The integration branch has no missing commits from `portfolio`.

## Verification state

The latest source-code commit with the corrected middleware, full sitemap metadata/i18n checks, social-image validation, and mobile navigation adjustment is `0faa85b63fba26a9056e1fa79f3b73d0af1ff850`.

- GitHub Actions Portfolio CI run `51333962295`: **success**. Dependency installation, TypeScript validation, Next.js production build, and runtime smoke suite all passed.
- GitHub Actions Portfolio build run `51333961921`: **success**.
- GitHub Actions Security checks run `51333961940`: **success**. Dependency vulnerability audit and Gitleaks secret scan both passed.
- The production build generated all 53 static pages and included `/llms.txt`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, and Middleware.
- Runtime smoke assertions passed:
  - Direct root returns HTTP 308 to `/ar`.
  - `/llms.txt` returns HTTP 200 and plain-text content.
  - `/ar` returns HTTP 200 with canonical URL, Open Graph title/URL/image, and Twitter card/image.
  - `/en` returns HTTP 200 with its own canonical URL, Open Graph title/URL/image, and Twitter card/image.
  - Arabic and English project detail routes for `aegis-titan` pass canonical, Open Graph, and Twitter metadata assertions.
  - Arabic and English credential detail routes for `network-defense` pass canonical, Open Graph, and Twitter metadata assertions.
  - Arabic and English EduNivora organization routes pass canonical, Open Graph, and Twitter metadata assertions.
  - CSP directives are present; all 23 rendered script elements on the Arabic home response carry a nonce.
  - Production locale cookie is Secure.
  - English and Arabic home responses receive different per-response CSP nonces.
  - Session endpoint returns 200 with no-store behavior.
  - Logout and contact endpoints reject requests without same-origin protection.
- A non-failing Node.js `punycode` deprecation warning appears in the test logs; it did not fail CI.
- Vercel checks for both public and admin projects remain blocked by the team's daily deployment API quota. This is not a source build failure. No latest Preview deployment or protected-preview HTTP/browser inspection is claimed.

## Deferred checks

- Obtain a fresh Vercel Preview after the deployment API quota resets and inspect actual HTTP response headers and rendered metadata.
- Complete the protected-preview route check and validate the 72 sitemap URLs against HTTP status.
- Run responsive, accessibility, performance, and full visual regression checks in their planned DIPEP phases.
- Review PR #45 as the single integration candidate; do not merge PR #39, #40, #43, or #44 independently.
## Change control

- No merge to `portfolio`.
- No production deployment or alias promotion.
- No database writes or migrations.
- No environment-variable, DNS, or Vercel project-setting changes.

## PR #39 overlap review

- PR #39 and PR #40 diverged from a common ancestor; neither is a safe direct merge into the current production base.
- The session endpoint version present in PR #39 matches the current `portfolio` implementation, including no-store behavior and same-origin protection for DELETE.
- PR #39's middleware has a narrower `connect-src` list than PR #40 (it omits the Credly CDN origin), while PR #40 includes that origin and is the security source ported here.
- PR #39's Next.js config also omits the current production base's image-format and `htmlLimitedBots` settings. The integration retains those existing settings.
- The security workflow and smoke-test intent from PR #39 are covered by the newer combined integration. PR #39 is therefore retained for traceability and should not be merged independently.
