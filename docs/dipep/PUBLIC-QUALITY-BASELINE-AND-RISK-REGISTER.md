# DIPEP — Measured Quality Baseline & Risk Register

**Task:** S0-02  
**Assessment date:** 2026-12-23 (UTC, audit timestamps)  
**Source baseline:** `portfolio` at `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`  
**Production deployment observed:** `4703b81eff6bd33e253997979e92299f55516487`  
**Production project:** Vercel project `arfat`  
**Assessment scope:** Public website only  
**Status:** One completed site audit and one 20-result Lighthouse sample; repeatability and full route coverage remain pending

## 1. Evidence classification

| Evidence label | Meaning |
|---|---|
| Source-inspected | Read from the baseline repository; runtime behavior not inferred |
| CI-verified | A GitHub Actions workflow completed successfully for the named PR commit |
| Preview-sampled | Retrieved from a Vercel Preview deployment |
| Production-observed | Retrieved from the current public deployment or production domain |
| Measured | Captured from a specific OpenSEO/Lighthouse audit with date and scope |
| Pending | Not yet evidenced |

Do not convert a source inspection into a security or production claim. Do not treat a single Lighthouse run as a stable long-term performance trend.

## 2. Deployment identity and branch drift

At the time of inspection:
- Production Vercel deployment state: **READY**.
- Production deployment commit: `4703b81eff6bd33e253997979e92299f55516487`.
- Production branch: `portfolio`.
- Repository `portfolio` baseline HEAD: `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`.

The public production deployment is therefore behind the inspected branch baseline. This record does not authorize alias promotion or production deployment. Every change proposed in the engineering PRs remains separate from production until reviewed and explicitly released.

## 3. Completed OpenSEO crawl

Audit:
- Audit ID: `5d61d54d-0805-45e7-9d77-68567da86443`.
- Start URL: `https://arfat-phi.vercel.app/ar`.
- Pages crawled: **50 / 73**.
- URLs not crawled: **23**, because the crawl stopped at the configured/account page limit.
- Lighthouse sample: **20 results** — 10 mobile and 10 desktop.
- Lighthouse failures: **0**.

### Crawl issue summary

| Finding | Count | Severity |
|---|---:|---|
| Duplicate meta descriptions | 8 pages | Warning |
| Thin content | 1 page | Warning |
| Meta descriptions too long | 3 pages | Info |
| Meta descriptions too short | 2 pages | Info |
| Title too long | 1 page | Info |
| Crawl stopped at page limit | 1 | Warning |

The audit did not report missing page titles, broken internal links, or images missing alt text in the crawled sample. This is not proof that the 23 uncrawled URLs or every interaction are defect-free.

### Specific SEO findings

- Eight English project detail pages shared a generic meta description. A targeted fix reuses project-specific English summaries through a single metadata helper.
- Arabic Labs description: 163 characters.
- English Labs description: 191 characters.
- Arabic CryptoLab-Pro description: 191 characters.
- Arabic Python Essentials 1 description: 69 characters.
- Arabic AEGIS-TITAN title: 61 characters.
- English AEGIS-TITAN description: 67 characters.

Targeted PRs #52 and #56 address these metadata issues. Their fixes are not considered verified until the updated branch passes CI and a Preview crawl confirms the rendered metadata.

## 4. Lighthouse baseline

One completed Lighthouse audit sampled 10 priority pages on mobile and desktop. Scores below are ranges across those sampled pages, not whole-site scores.

| Metric | Mobile sample | Desktop sample |
|---|---:|---:|
| Performance score | 97–99 | 99–100 |
| Accessibility score | 92–100 | 92–100 |
| Best Practices score | 96–100 | 96–100 |
| SEO score | 100 | 100 |
| LCP | 1.83–2.59 s | 0.41–0.64 s |
| CLS | 0–0.0032 | 0–0.0023 |
| INP | Not returned by this lab run | Not returned by this lab run |

### Page-specific accessibility findings

- `/ar/credentials`: 92 mobile / 92 desktop. Findings included a prohibited ARIA attribute on decorative Cisco artwork and low-contrast directory labels.
- `/ar/cv`: 92 mobile / 92 desktop. Findings included low-contrast eyebrow text and undersized contact-link targets.
- `/ar`: 100 mobile / 100 desktop, with an accessible-name mismatch on the ORCID link.
- `/ar/about`, `/ar/contact`, `/ar/labs`, and `/ar/organizations/edunivora`: 96 mobile accessibility scores, each with color-contrast findings.

PR #53 addresses the first three page-specific findings. It does not yet address all remaining 96-score pages; those should be handled as a coordinated contrast pass after Preview validation.

### Performance opportunities

- Credentials directory previews are delivered through raw local PNG `img` elements. Lighthouse estimated image-delivery savings of approximately **2.3–2.7 MiB** on the credentials page, with several original preview files around 400 KiB.
- PR #54 changes the directory previews to Next.js Image with responsive sizing. It must be checked visually and remeasured on Preview before acceptance.
- Lighthouse also reported unused global CSS and render-blocking CSS. The current page scores are already high, so CSS splitting must be measured carefully to avoid broad regressions.
- Back/forward cache warnings referenced `Cache-Control: no-store` on the main resource and a JavaScript request. Lighthouse marked these findings as not actionable in its result. Do not weaken security/session cache controls without a separate cache/security review.

## 5. CI baseline

Repository workflows inspected:
- `.github/workflows/portfolio-ci.yml`: TypeScript validation, production build, and runtime `scripts/security-smoke.mjs`.
- `.github/workflows/security.yml`: dependency audit and Gitleaks.
- `.github/workflows/build.yml`: production-branch build.

Observed CI outcomes:
- PR #52 initial source revision: security and Portfolio CI completed successfully; latest metadata refinement is undergoing a new run.
- PR #53: Security checks and both existing Portfolio CI jobs completed successfully.
- PR #54: Security checks and both existing Portfolio CI jobs completed successfully.
- PR #56: security workflow completed successfully; full Portfolio CI is still in progress at the time of this record.

The existing `build.yml` and `portfolio-ci.yml` both triggered build work on pull requests. PR #55 removes the duplicate PR trigger from `build.yml`, retaining its production-branch push build. Confirm event behavior after merge.

The baseline repository has no root lockfile. Current workflows use `npm install`, so dependency resolution is not yet fully reproducible. Do not switch to `npm ci` until a reviewed lockfile is generated and committed.

## 6. Preview availability

During this assessment, Vercel returned a `build-rate-limit` error for new Preview deployments. No Preview deployment was created for PRs #52–#56 at the time of inspection. GitHub Actions results are available independently, but they do not replace Preview verification.

Do not bypass this limitation by promoting a branch to production or changing deployment settings without review. Retry Preview builds when the Vercel build limit permits.

## 7. Risk register

| ID | Risk | Impact | Priority | Evidence / action |
|---|---|---|---|---|
| R-01 | Production deployment is behind the current `portfolio` branch HEAD | Vercel Production is at 4703b81eff6bd33e253997979e92299f55516487; GitHub comparison shows portfolio is 17 commits ahead | High | Reconcile deployed SHA with reviewed release commit; no promotion until final verification and owner approval |
| R-02 | 23 sitemap URLs were not crawled | SEO defects may exist outside the 50-page sample | Medium | Re-run crawl with a larger budget or targeted subfolder audits |
| R-03 | Preview build-rate limit blocks visual verification | UI and metadata fixes cannot be accepted from CI alone | High | Retry Vercel Preview when build capacity returns |
| R-04 | No root lockfile; `npm install` in CI | Dependency graph can drift | High | Generate/review lockfile, then migrate to `npm ci` |
| R-05 | Accessibility contrast issues remain on multiple routes | Reduced readability and WCAG conformance | Medium | Fix credentials/CV/home first; then coordinated contrast pass for About/Contact/Labs/EduNivora |
| R-06 | Large credential preview PNGs | Extra data use and slower image delivery | Medium | Validate PR #54 optimized responses and visual output |
| R-07 | Duplicate project SEO descriptions | Reduced page-specific search relevance | Medium | Validate PR #52 and #56 metadata in Preview |
| R-08 | OAuth/contact controls only source-inspected | Negative-path weaknesses may remain undetected | High | Controlled integration tests under S0-03 |
| R-09 | One Lighthouse run only | Scores may reflect run-to-run variation | Medium | Complete two additional controlled runs on priority pages |
| R-10 | INP absent from lab result | Field responsiveness not measured | Medium | Use privacy-reviewed field data or suitable interaction test; do not infer INP from LCP |

## 8. Required next verification

1. Complete two additional controlled Lighthouse runs on the agreed priority pages and record run variance.
2. Re-run SEO crawl with sufficient page budget or targeted subfolder audits for the 23 omitted URLs.
3. Obtain Preview deployments for PRs #52–#56 and validate localized metadata, accessibility, image delivery, and responsive layout.
4. Complete S0-03 OAuth/contact negative-path tests and owner decision on Google sign-in.
5. Complete the lockfile/reproducible-install decision in S0-06.
6. Reconcile the production deployment SHA with the reviewed release commit before any production promotion.

## 9. Change impact and rollback

Documentation-only:
- No application code, dependencies, workflows, Vercel settings, environment variables, DNS, Neon, or production behavior changed.
- Rollback: revert this document-only commit/PR.

## 10. Status

**S0-02: Measured baseline established, not complete.** One 50-page crawl and one 20-result Lighthouse sample provide an actionable baseline. Repeatability, remaining 23 URLs, Preview validation, INP evidence, and the reproducible-install decision remain open.


### Additional contact-boundary risks — 2026-12-24

| ID | Risk | Impact | Priority | Evidence / action |
|---|---|---|---|---|
| R-11 | New streamed 24 KB contact-body ceiling has not been runtime-verified | Incorrect stream/parser behavior could reject valid multipart submissions or fail to enforce the intended bound | Medium | Source implementation added in 4f1c219 and adjusted to 24 KB in 236b472; verify valid browser multipart, missing/inaccurate Content-Length, chunked oversized and malformed requests in isolated tests |
| R-12 | Per-IP throttling relies on Vercel request-IP headers | Direct Vercel documents that it overwrites x-forwarded-for and that x-real-ip is identical; residual uncertainty exists only if another proxy is placed in front | Low | Direct Vercel behavior documented; if an upstream proxy is introduced, prefer the Vercel-preserved x-vercel-forwarded-for contract and revalidate |
| R-14 | Vercel project-specific environment inventory returned no variables | Google OAuth, session signing, and Redis-backed contact controls depend on deployment configuration; shared-variable linkage was not enumerable in this review | High | Reconcile project + shared variables and Production/Preview targets by name only; do not expose or copy secret values |
| R-15 | Vercel Git integration automatically creates Preview deployments for integration-branch pushes | Preview deployments may be generated despite the current no-Preview verification pause; SSO protection is enabled for previews | Medium | Confirm whether automatic previews should be suppressed for this branch; no Vercel setting changed |
| R-16 | Vercel project runtime Node 26.x differs from GitHub Actions Node 20 | Environment parity is reduced and compatibility assumptions may differ | Medium | Confirm supported runtime policy, then align CI/runtime in a separately approved change |
| R-13 | Formspree endpoint silently falls back when FORMSPREE_FORM_ID is missing | Messages may be routed to an unintended configured-in-source endpoint instead of failing closed | Medium | Owner confirms endpoint; decide explicit production env requirement |


### Vercel and authentication configuration findings — 2026-12-24

The Vercel project inventory reported no project-specific environment variables and zero hidden production variables; shared-variable linkage was not conclusively established. This is a high-priority configuration reconciliation item, not proof that production secrets are absent. The project reports Node 26.x while GitHub Actions uses Node 20. A read-only deployment history also shows Git integration automatically generating a READY Preview for the integration branch, despite the current pause on manual Preview verification; no deployment was created or opened by this review. Project custom Firewall is unconfigured and Vercel reports that the default firewall applies; SSO protection is enabled except on custom domains.

| R-17 | Redis rate-limit counter response has not been exercised against the live Upstash REST API | A malformed/null response must fail closed rather than permit a contact request | Medium | Source now accepts only positive integer JSON numbers or positive decimal strings and rejects other result types in 09f9a00; verify expected numeric response and outage behavior in isolated tests |

| R-18 | Listed integration Preview is stale relative to current integration source | Vercel Preview is at 60139db181a5db0cc35fb186d09f4336db6a6b23, while integration is 25 commits ahead; it cannot verify current code | High | Do not treat existing Preview as evidence for latest source; follow the explicit no-Preview pause and later verify a current approved revision |

| R-19 | Integration branch has diverged from portfolio | Current compare shows integration 190 commits ahead and 2 behind portfolio; blind merge/rebase risks losing or reintroducing changes | High | Preserve the integration branch; reconcile the two portfolio-side commits and all changed paths before any release merge |


| R-20 | Signed-session email validator used doubled regex escapes | Valid Google-authenticated sessions could be rejected by `getSession()`; whitespace validation did not match the intended rule | Medium | Corrected `lib/google-auth.ts` in commit `51e91148b57260b2367316d496f90d1e53164641`; source re-fetch confirms the intended expression. Runtime session acceptance/rejection remains untested under the current verification pause |


| R-21 | OAuth callback URL was HTTPS-checked but not constrained to the canonical site origin/path | Misconfiguration could send the post-authentication browser redirect to an unintended HTTPS origin | Reduced in source | Shared validator now constrains exact callback path and production origin to `siteUrl`; local mode permits HTTPS or loopback HTTP only. Source commits `e4f0f4b`, `60caa02` (normalized validated URI), `6fdbb60`, `37e90f3`. Runtime OAuth verification pending |
| R-22 | Vercel project environment inventory does not expose configured variables | Required OAuth/Redis/Formspree runtime configuration cannot be confirmed from the available project-scoped inventory | High / owner reconciliation | Repeated team-scoped, non-decrypting inventory for Production and integration Preview returned empty arrays and hidden production count 0; no custom environments exist. Available connector does not expose a shared-variable listing, so shared env linkage remains unknown. Do not infer secrets are absent; verify in Vercel dashboard without revealing values |
| R-23 | Vercel Node runtime and CI Node runtime differ | Vercel project reports Node 26.x; GitHub workflows pin Node 20. Differences may surface only in deployed runtime/build | Medium / pending decision | No runtime change made. Decide and document a supported common Node major, then align Vercel and GitHub Actions during an approved CI phase |
| R-24 | Integration branch does not receive the existing CI workflow triggers | Current workflow push filters target `portfolio` and legacy feature branches; PR validation targets PRs into `portfolio` | Known / intentionally paused | No CI was run or triggered under the current pause. Revisit branch-aware validation when the user authorizes the test/CI phase |
