# DIPEP — Live Evidence Update (2026-12-24)

**Parent task:** S0-02 — Measured Quality Baseline & Risk Register  
**Scope:** Public website only  
**Purpose:** Append a dated operational update without rewriting the 2026-12-23 baseline.  
**No production changes:** This update records observed evidence only.

## 1. Production deployment re-check

At 2026-12-24 (UTC) the Vercel project `arfat` still reports the production deployment as **READY**:

- Production branch: `portfolio`
- Production commit: `4703b81eff6bd33e253997979e92299f55516487`
- Production URL: `https://arfat-13fe8ysqv-arfat-alkamly.vercel.app`
- The production deployment remains behind the inspected engineering branches. No new code PR was merged or promoted during this check.

## 2. Pull request and CI evidence

The following public-site code PR heads were re-checked on GitHub:

| PR | Workstream | GitHub Actions |
|---:|---|---|
| #52 | Project SEO metadata | Portfolio CI and Security checks: success |
| #53 | Accessibility findings | Portfolio CI and Security checks: success |
| #54 | Credential image delivery | Portfolio CI and Security checks: success |
| #55 | Duplicate PR build trigger | Portfolio CI and Security checks: success |
| #56 | Localized meta descriptions | Portfolio CI and Security checks: success |
| #59 | Host-prefixed authentication cookies | Portfolio CI and Security checks: success |

All six PRs remain open and unmerged. GitHub Actions success is CI evidence only; it does not replace Preview verification or production behavior checks.

## 3. Vercel Preview blocker

For the six code PR heads above, Vercel status checks report `build-rate-limit` for the linked `arfat` project (and the linked `dipep-admin` project). A direct Preview lookup for PR #59 returned no deployment for that commit.

This is an external Vercel build-capacity/plan limit, not a failed Next.js build. No plan upgrade, paid purchase, or billing change was performed or authorized. Until Preview capacity is restored, classify the changes as **CI-verified, Preview-pending**.

## 4. Updated evidence classification

- **Production-observed:** Current production deployment is READY at commit `4703b81...`.
- **CI-verified:** GitHub Actions passed for PRs #52–#56 and #59 at the checked heads.
- **Preview-verified:** Pending for those code PR heads; no Preview deployment was available.
- **OAuth runtime verification:** Pending, including Google OAuth round-trip and production `Set-Cookie` inspection for the `__Host-` cookie change in PR #59.
- **Repeated Lighthouse baseline:** Pending; the existing 20-result sample remains a single audit, not a repeatability study.
- **Full crawl coverage:** The existing audit crawled 50 of 73 discovered URLs. The remaining 23 were not crawled because of the audit page cap.
- **Production release:** Not authorized by this evidence update; no code was merged or deployed.

## 5. Next Stage 0 actions

1. Restore or otherwise obtain an approved Vercel Preview build path without making an unapproved paid-plan change.
2. Verify PR #52–#56 rendered metadata, accessibility, and optimized credential assets in Preview.
3. Verify PR #59 cookie attributes and complete positive/negative OAuth tests in an isolated Preview environment.
4. Run controlled repeated Lighthouse samples and record variance.
5. Resolve full route coverage using a permitted crawl strategy; do not silently treat uncrawled URLs as clean.
6. Close the remaining Stage 0 evidence gaps before starting Stage 1.

## 6. Release guardrail

No PR in this update is merged. No production deployment, alias promotion, database migration, Admin/CMS work, or paid-plan change was performed. Keep the public-site-first sequence and the existing evidence labels.
