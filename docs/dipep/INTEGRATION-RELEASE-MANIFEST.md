# DIPEP — Unified Integration Release Manifest

**Integration branch:** `integration/dipep-public-site-2026-12`  
**Production branch:** `portfolio` (unchanged)  
**Release posture:** Integration assembly only — not approved for production deployment.

## Purpose

This branch is the single assembly point for the selected DIPEP public-website work. The final Vercel deployment must be produced from this combined branch state after all selected changes have been incorporated together. A restored Vercel build allowance must never be used to deploy only the most recent feature branch or an incomplete subset.

## Integration rules

1. Keep feature work isolated in its own pull request until it is ready to be incorporated.
2. Incorporate each approved PR into this branch in a recorded order; preserve its source PR and commit references.
3. Resolve overlapping changes against the combined branch, not independently against stale snapshots of `portfolio`.
4. Do not merge this branch into `portfolio` or deploy it to production until the owner authorizes release.
5. Do not treat GitHub Actions success as a substitute for a future unified Preview review.
6. No Vercel plan upgrade, paid build purchase, DNS change, environment change, or production operation is authorized by this manifest.

## Current assembly record

| PR | Workstream | Current state | Notes |
|---|---|---|---|
| #47 | Approved public-site engineering plan | Merged into integration | Merge commit `3381e8b5f2f40c77b5f03785f0f36577127690ac` |
| #48 | Stage 0/1 execution backlog | Open | Retains its dependency on #47; not yet in integration |
| #49 | Security and privacy controls | Merged into integration |
| #50 | CMS portability and exit contract | Merged into integration |
| #51 | Content source-of-truth map | Merged into integration |
| #57 | Route/component/data map | Merged into integration |
| #58 | Measured baseline and risk register | Merged into integration |
| #60 | Live Stage 0 evidence update | Merged into integration |
| #52 | Unique project SEO metadata | Merged into integration |
| #53 | Accessibility corrections | Merged into integration |
| #54 | Credential image optimization | Merged into integration |
| #55 | Avoid duplicate PR builds | Merged to `portfolio`; same workflow change mirrored into integration |
| #56 | Localized SEO descriptions | Merged into integration |
| #59 | Host-prefixed authentication cookies | Merged into integration | Preview OAuth round-trip and Set-Cookie verification remain outstanding |

## Vercel capacity constraint

The current Vercel Preview blocker is a build-rate/plan limit, not evidence of a failed application build. Until Preview capacity is available, continue source-level assembly and independent GitHub workflow work without repeatedly triggering Vercel builds. Once capacity returns, create or use one Preview for this complete integration branch and validate the combined release candidate there. Only after that unified review should a production release be considered.

## Verification policy

Per the current execution instruction, this assembly step does not initiate additional tests. Existing CI evidence is recorded as historical evidence only; it does not certify the combined integration branch. The integrated release remains unverified until the later unified verification stage.

## Current snapshot

- Integration branch created from `portfolio` baseline `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`.
- 13 PRs (#47–#54 and #56–#60) were merged into this branch. PR #55's workflow-only change was mirrored separately.
- PR #55 was merged to `portfolio` before its base was retargeted; its only change was the duplicate-build workflow trigger. That exact workflow change has now been mirrored into this integration branch as commit `e997448e4752c3e541b08be9122fcd562066cbec`.
- The combined branch now contains the selected documentation, SEO, accessibility, image-delivery, CI, and authentication-cookie changes.
- No application-code change was merged to `portfolio` in this work. PR #55 changed only the GitHub Actions build trigger on `portfolio`; the latest Vercel production deployment remains on its previously recorded commit.
- The integration branch contains the same #55 workflow adjustment so the final candidate has the complete intended CI configuration.
- No new tests were run during this assembly, per the current execution instruction.

## Reconciliation with the latest production baseline

The current `portfolio` head is `4703b81eff6bd33e253997979e92299f55516487` (PR #45). PR #45 is the authoritative SEO + CSP integration. Older PRs #39, #40, #43, and #44 are overlapping/superseded sources and must not be merged independently.

A source-content comparison against the current `portfolio` branch confirms exact matching content for these core integration files:
- `middleware.ts`
- `app/layout.tsx`
- `next.config.ts`
- `package.json`
- `.github/workflows/portfolio-ci.yml`
- `.github/workflows/security.yml`
- `scripts/security-smoke.mjs`
- `app/llms.txt/route.ts`

This confirms that the integration branch already contains the current production implementation for those eight critical security/SEO files. The branches still have divergent commit ancestry (integration is ahead by 45 and behind by 2 relative to `portfolio`), and the GitHub comparison reports 22 changed paths overall. Do not force-merge or rebase blindly. Remaining path-level reconciliation must preserve the feature changes already assembled in this branch.

The older open PRs #24 and #26 are broad, overlapping historical branches. They are not automatically included: their changes must be evaluated against the current integrated source and retained only when they add still-missing, non-conflicting value. PRs #39/#40/#43/#44 are superseded by #45 and must not be reintroduced separately.

No new tests were run as part of this reconciliation note. The current production deployment remains the existing READY deployment on `portfolio`; this integration branch is not deployed.


## Detailed legacy PR disposition — #24 and #26

### PR #24 — credentials archive and mobile navigation

Source-level comparison against the integration branch reports five legacy paths. The current integration has since moved the credentials page to `CredentialsCenter`, so the old `CertificatePreview.tsx` and legacy credentials page components are not the active rendering path. The contrast/accessibility work overlaps with PR #53, and certificate image delivery was independently modernized in PR #54. The old PR's active-navigation `scrollIntoView` effect is not copied: the current header already owns locale and document-direction synchronization, and automatic scrolling needs a dedicated UX review before reintroduction.

**Disposition:** do not merge PR #24. No remaining change from it is currently approved for direct port. Reassess active-nav centering only if mobile navigation evidence shows a real usability gap.

### PR #26 — technical SEO and OPSEC

This branch contains 30 changed paths against its old merge base and must not be treated as a safe patch set. The current integration already contains the shared 17-lab directory and bilingual explorers (`app/labs/page.tsx` imports `data/labs-directory.ts`), plus the accessible topic selector and session-persistent topic behavior in `components/ContactForm.tsx`. Its older page/layout/SEO changes overlap with the newer production reconciliation in PR #45 and the current `lib/seo.ts`, `app/robots.ts`, `app/sitemap.ts`, and `lib/structured-data.ts` implementations.

The remaining architectural value is narrower:
- Research proposals are still embedded separately in the Arabic and English research page modules. PR #26's move toward explicit proposal data and research-specific structured data is a candidate for a fresh, carefully scoped refactor.
- The old PR's identity/job-title strings and author metadata must not be copied; they need to follow the current approved public identity and truthful role wording.
- No whole-PR merge, cherry-pick, or direct replacement of current SEO/security files is authorized by this reconciliation.

**Disposition:** do not merge PR #26. Extract only independently reviewed research-content/data improvements into a new branch based on the current integration head. Keep the current production SEO/CSP implementation authoritative.

## Current source-of-truth observations

- Skills: `app/skills/SkillsExplorer.tsx` and `app/skills/SkillsExplorerEnglish.tsx` each hold their own localized skill-domain content. `data/skills.ts` is a separate legacy flat catalogue and is not the active Skills page source. The CV also has a separate curated skill summary. These are distinct content views, not yet one canonical dataset; do not replace one with another without a field-level reconciliation.
- Labs: `data/labs-directory.ts` is the active shared dataset consumed by both locale explorers. The older `data/labs.ts` should be treated as legacy until import usage is confirmed.
- Research: Arabic proposals remain inline in `app/research/page.tsx`; English proposals remain inline in `app/research/ResearchPageEnglish.tsx`. The current `lib/structured-data.ts` does not yet expose research-proposal JSON-LD. A future refactor must preserve all 13 proposals in both locales, their statuses, and the explicit distinction between proposals and published research.

No tests were run for this source-level reconciliation. No application changes were made to `portfolio`, no Preview was deployed, and no production release was performed.


## Research content source refactor — active feature branch

**Branch:** `refactor/research-content-source-2026-12`  
**Base:** current DIPEP integration branch after the legacy PR reconciliation note.  
**Status:** source-level implementation assembled; no tests or CI initiated; not merged and not deployed.

Changes in this branch:
- Added `data/research-proposals.ts` as the shared bilingual source for all 13 Arabic and 13 English proposal records.
- Updated both research page variants to consume the shared data instead of maintaining separate inline arrays.
- Added stable `proposal-XX` anchors to both locale renderings.
- Added locale-aware ItemList JSON-LD that describes each entry as a cybersecurity research proposal / CreativeWork, not as a published scholarly article.
- Reused the current site's existing author identity record and retained each proposal's title, summary, question, method, expected outcome, tags, and status.

Source-level review confirms the old inline arrays were removed from both page modules, both locale pages import their canonical data arrays, and both structured-data calls and anchors are present. This is not a build or runtime verification. Do not merge or deploy until the user resumes verification and the complete integration candidate is reviewed.


### Content-preservation evidence for the research refactor

A direct source comparison was performed between the pre-refactor integration versions and the new shared data module. The extracted Arabic array is byte-for-byte identical after removing only the declaration prefix; the same is true for the English array. Both sides contain exactly 13 records. This is source-content preservation evidence only; no compiler, build, automated test, browser, or Preview run was started.
