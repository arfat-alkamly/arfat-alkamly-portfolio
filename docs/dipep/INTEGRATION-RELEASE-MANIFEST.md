# DIPEP — Unified Integration Release Manifest

**Integration branch:** `integration/dipep-public-site-2026-12`  
**Production branch:** `portfolio` (unchanged)  
**Release posture:** Integration assembly only — not approved for production deployment.

## Purpose

This branch is the single assembly point for the selected DIPEP public-website work. The final Vercel deployment must be produced from this combined branch state after all selected changes have been incorporated together. A restored Vercel build allowance must never be used to deploy only the most recent feature branch or an incomplete subset.

## Integration rules

1. `integration/dipep-public-site-2026-12` is the sole active working and assembly branch for the public-site program.
2. Do not create additional feature or workstream branches. Make coordinated, scoped changes directly on the central integration branch; use existing historical branches only as read-only sources for review.
3. Before bringing in any historical change, compare it with the current implementation and record one disposition: needed, already present, superseded, unnecessary, or conflicting. Do not import a whole PR when only a small independent part is still useful.
4. Preserve source PR/commit references and record each accepted integration in this manifest. Resolve overlaps against the current central branch, never against stale snapshots of `portfolio`.
5. Do not merge this branch into `portfolio` or deploy it to production until the owner authorizes release and the unified candidate has passed the agreed verification.
6. Do not run tests, CI, Preview builds, or deployments during the current implementation-only period unless the owner explicitly resumes verification.
7. No Vercel plan upgrade, paid build purchase, DNS change, environment change, or production operation is authorized by this manifest.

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

**Disposition:** do not merge PR #26. Any independently useful research-content/data improvement must be reconciled directly on the central integration branch, without creating another branch. Keep the current production SEO/CSP implementation authoritative.

## Current source-of-truth observations

- Skills: the active Arabic and English Skills explorers now consume the shared bilingual source `data/skills-directory.ts` (44 records per locale across seven matching domains). The legacy flat catalogue `data/skills.ts` remains separate and is not used to overwrite the curated explorer. The CV retains its own intentionally curated skills summary; it is not mechanically generated from the 44-item directory.
- Labs: `data/labs-directory.ts` is the active shared dataset consumed by both locale explorers. The older `data/labs.ts` should be treated as legacy until import usage is confirmed.
- Research: both locale pages now consume `data/research-proposals.ts`, containing 13 Arabic and 13 English records. Proposal-specific locale-aware ItemList JSON-LD and stable proposal anchors are present. Source-level preservation was checked; runtime/build verification remains pending.

No tests were run for this source-level reconciliation. No application changes were made to `portfolio`, no Preview was deployed, and no production release was performed.


## Research content source refactor — integrated into central branch

**Source PR:** #61 (`refactor/research-content-source-2026-12` → `integration/dipep-public-site-2026-12`)  
**Merge commit:** `7c85d6da5204d6f24927b3e81b17cfbd4d09c81a`  
**Status:** merged into the central integration branch only; no tests, CI, Preview, or deployment initiated.

Changes in this branch:
- Added `data/research-proposals.ts` as the shared bilingual source for all 13 Arabic and 13 English proposal records.
- Updated both research page variants to consume the shared data instead of maintaining separate inline arrays.
- Added stable `proposal-XX` anchors to both locale renderings.
- Added locale-aware ItemList JSON-LD that describes each entry as a cybersecurity research proposal / CreativeWork, not as a published scholarly article.
- Reused the current site's existing author identity record and retained each proposal's title, summary, question, method, expected outcome, tags, and status.

Source-level review confirms the old inline arrays were removed from both page modules, both locale pages import their canonical data arrays, and both structured-data calls and anchors are present. This is not a build or runtime verification. Do not merge to `portfolio` or deploy until the user resumes verification and the complete integration candidate is reviewed.


### Content-preservation evidence for the research refactor

A direct source comparison was performed between the pre-refactor integration versions and the new shared data module. The extracted Arabic array is byte-for-byte identical after removing only the declaration prefix; the same is true for the English array. Both sides contain exactly 13 records. This is source-content preservation evidence only; no compiler, build, automated test, browser, or Preview run was started.


## Historical branch consolidation and active-branch policy

- PR #61 is the only accepted contribution from the temporary research-content branch; it has been squashed into the central integration branch.
- The temporary branch `refactor/research-content-source-2026-12` is historical and must not receive further work. The GitHub connector available in this workspace does not expose a branch-deletion operation, so its remote deletion is not claimed.
- All subsequent public-site implementation work proceeds on `integration/dipep-public-site-2026-12` only. Historical branches are review inputs, not parallel workspaces.


## Next implementation unit — Skills content reconciliation

Source inspection on the central integration branch confirms:
- The Arabic Skills explorer contains 44 skill records across seven domains.
- The English Skills explorer contains 44 corresponding records across the same seven domains.
- Both localized explorers currently maintain separate copies of their domain/skill content.
- `data/skills.ts` is a separate legacy flat catalogue and is not the active Skills explorer source.
- The CV maintains a distinct, curated bilingual skills summary; it is intentionally not the same dataset as the 44-item interactive directory.

**Next action:** reconcile the Arabic/English explorer records field by field into one bilingual canonical source while preserving all 44 entries, domain grouping, proficiency levels, descriptions, evidence links, filters, and localized presentation. Keep the CV summary separate unless an explicit content mapping demonstrates that a shared subset is accurate. Do not replace the active directory with the legacy flat catalogue.

This is a source-map finding only. No tests, CI, Preview, or deployment were run.


## Skills directory source consolidation — integrated

**Central branch:** `integration/dipep-public-site-2026-12`  
**Source module:** `data/skills-directory.ts`

- Moved the existing Arabic and English domain/skill records into one shared bilingual data module.
- Updated `app/skills/SkillsExplorer.tsx` and `app/skills/SkillsExplorerEnglish.tsx` to consume the canonical locale datasets.
- Preserved 44 Arabic records and 44 English records across the same seven domain IDs: engineering, cyber-defense, security-testing, networking, systems, data, and research.
- Kept localized labels, descriptions, proficiency levels, skill notes, filtering labels, evidence links, interaction behavior, and visual presentation in their respective locale components.
- Kept the CV's three-group curated competency summary separate; it serves a different editorial purpose and should not be expanded automatically to all directory records.
- The old `data/skills.ts` flat catalogue remains legacy/unreferenced by the active explorer. It is not merged into the canonical directory because its broader technology inventory does not represent the same curated skill claims.

**Verification status:** source-level inspection only. The shared imports are present, the previous inline domain arrays are absent from both explorers, and the source records 44 entries per locale. No tests, build, CI, Preview, or deployment were run, in accordance with the current implementation-only instruction.


## Project detail locale coverage — integrated

- Reviewed the nine project slugs defined by `data/projects.ts`.
- The English project detail copy already provided dedicated entries for all nine slugs.
- The Arabic detail map previously contained five dedicated entries and relied on generic fallbacks for four projects.
- Added dedicated Arabic overview, purpose, architecture, and contribution copy for:
  - `virtual-pentesting-lab`
  - `network-security-projects`
  - `cybersecurity-portfolio`
  - `tourism-platform`
- Source-level comparison now confirms all nine project slugs have corresponding Arabic detail records and all nine have English detail records.
- No additional project records were created. The current code-defined project catalogue remains nine entries; any larger target count requires verified project source material and must not be fabricated.
- Existing evidence and research-brief maps remain unchanged; the Arabic/English evidence lists currently share the same five evidence-backed project keys.

**Verification status:** source-level key coverage only. No tests, build, CI, Preview, or deployment were run.


## CV credential source consolidation — integrated

- Replaced the duplicated hard-coded credential list in `app/cv/page.tsx` with records from `professionalCredentials` in `data/credentials.ts`.
- The CV now derives credential titles, issuer labels, and Credly badge identifiers from the same canonical records used by the credentials directory.
- Kept the CV's curated skill groups and selected-project list independent; these are editorial selections rather than mirrors of the full skills or projects directories.
- Preserved the existing concise issuer presentation for Cisco/Splunk and Cisco/OpenEDG while sourcing the underlying issuer values from the canonical data.
- The CV's badge URLs continue to use the canonical badge identifiers; no IDs remain hard-coded in the CV page.

**Verification status:** source-level import and duplication check only. No tests, build, CI, Preview, or deployment were run.


## Contact audit data minimization — integrated

- Reviewed all repository references to the Redis key `contact:audit`; the public repository contains only the contact route writer and no reader/consumer for the stored email or subject fields.
- Removed the raw verified email address and message subject from new audit records.
- Retained only a SHA-256 account identifier, timestamp, and the already-hashed IP identifier needed for abuse investigation.
- Preserved the existing 200-record cap and added a 30-day Redis key expiry. The expiry is key-level and is refreshed when a new audit record is written; it is not represented as an exact per-record deletion schedule.
- The contact delivery payload to Formspree remains unchanged; this change affects only the secondary Redis audit record.

**Verification status:** source-level inspection and repository-wide key-usage search only. No live Redis inspection, tests, build, CI, Preview, or deployment was performed. Existing audit entries were not deleted.


## Latest integration-to-production divergence snapshot

- Latest GitHub compare against `portfolio`: integration is **61 commits ahead and 2 commits behind**, with a merge base of `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`.
- The comparison reports 29 changed paths across application code, workflow configuration, source data, and DIPEP documentation.
- This confirms that the integration candidate must not be merged into `portfolio` using a blind merge, rebase, or force update. The two production-side commits must be individually inspected and reconciled against the current central branch before any release operation.
- No production merge, release, or deployment was attempted.


## Project profile evidence and validation refinement — integrated

- Completed a field-level source review of the nine project records in `data/projects.ts`.
- Confirmed all nine slugs have matching locale-specific detail records, research briefs, and evidence-status records in both Arabic and English.
- Added explicit evidence-status descriptions for the four profiles without a public repository link in the project catalogue: Virtual Pentesting Lab, Network Security Projects, Cybersecurity Portfolio, and Tourism Platform. These records do not invent URLs or claim public artifacts that are not linked.
- Refined the validation text for those four profiles to describe review criteria and the artifacts needed to substantiate results, rather than implying that specific test runs or outputs have already been completed.
- Preserved the existing repository links and evidence descriptions for AcademicOS, CryptoLab-Pro, CyberKey Suite Enterprise, and Vulnerability Research Lab.
- Kept AEGIS-TITAN's public profile intentionally high-level; no internal modules, implementation details, or sensitive project material were exposed.
- Corrected the Arabic project-detail object separator discovered during source review before proceeding. This was a source-level correction only; no build or test was run.

**Verification status:** source-level slug coverage and field-presence checks only. All nine projects now have Arabic/English detail, research-brief, and evidence-status entries. This does not establish runtime correctness or verify that external links remain live. No tests, build, CI, Preview, or deployment were run.


## Institutional profile wording safeguard

- Replaced the decorative `EST. DIGITAL INITIATIVE` label in the EduNivora profile with `COLLABORATIVE INITIATIVE`.
- This avoids implying an establishment date or formal registration status that the public profile does not document. The equal co-founder presentation and the three linked organization repositories remain unchanged.


## Credentials and bilingual labs refinement — integrated

- Replaced the Cisco-branded mark in the shared credentials-center hero with a neutral credential symbol. The directory contains multiple issuers, including Cisco digital badges and SHIRAA workshop certificates; the former Cisco-only mark incorrectly suggested the whole center belonged to one issuer.
- Audited all 17 credential records: 9 professional records have distinct badge IDs; 8 workshop records have distinct certificate codes. No duplicate slugs, badge IDs, or workshop codes were found. Required bilingual titles, issuer/program fields, dates, summaries, descriptions, and image paths are populated.
- Compared all 17 referenced certificate image paths against the integration branch's `public/certificates/previews` and `public/certificates/shiraa-2026` directories. All 17 referenced images exist in source (9 professional previews and 8 workshop images).
- Replaced repeated generic English lab details with project-specific English content for all 17 lab records: goal, environment, objectives, workflow, safety boundary, and expected outputs. English category/title/summary mappings and status translations were checked for full ID/category/status coverage.
- The Arabic and English lab explorers continue to use the shared `data/labs-directory.ts` records; the English explorer applies locale-specific detail records at presentation time. No lab count or Arabic source content was changed.
- Reviewed the English project archive component: project-card summaries and labels use its English copy map, and lifecycle labels use the English label field. No change was needed there.
- The EduNivora page still presents two co-founders equally and links the three organization repositories; the ambiguous establishment-style label had already been replaced in the preceding update.

**Verification status:** source-level checks and GitHub directory listings only. Certificate image paths exist in the integration branch; this does not verify image rendering or external Credly availability. All 17 lab IDs have English detail records and all observed status/category mappings are covered. No tests, build, CI, Preview, browser review, or deployment were run.


## Localized structured-data corrections — integrated

- Credential-center JSON-LD now accepts the active locale and localizes the ItemList name/description, each credential title/summary, issuer, credential category, canonical item URL, and `inLanguage`.
- Credential issue-date strings are converted to ISO date values before being emitted as `dateCreated`; all 17 current date strings were source-checked as parseable. English-only competency labels are omitted from Arabic JSON-LD rather than leaking untranslated values.
- English project-detail JSON-LD now receives the English project title/summary from the page's localized copy map instead of reusing the Arabic summary from the shared project catalogue.
- Arabic project JSON-LD continues to use the Arabic catalogue summary. Research JSON-LD was reviewed and already receives locale-matched Arabic/English proposal datasets and locale-specific URLs.
- The localized credential page passes its resolved locale to `credentialsJsonLd`.

**Verification status:** source-level call-site and field checks only. No structured-data validator, search-engine test, build, test suite, CI, Preview, browser verification, or deployment was run.


## Crawler scope refinement

- Updated `robots.ts` to disallow crawler discovery of the `/api` path while retaining the public-site allow rule and sitemap/host declarations.
- This is a crawler directive only, not an access-control or API security boundary. API authorization, rate limiting, and server-side controls remain independently required.


## Production divergence recheck — 2026-12-24

- Latest GitHub comparison reports `integration/dipep-public-site-2026-12` is 78 commits ahead of `portfolio` and 2 commits behind; branches remain diverged from merge base `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`.
- The production-only comparison lists only `.github/workflows/build.yml`. Its file blob SHA is identical on both branches (`3fdf5686465a97f985e0045a76221356c1ac8169`), so no unique production-side file content was found in this comparison.
- This does not justify a blind merge, rebase, or force update. Preserve the central integration branch and resolve divergence only during the planned release-integration stage after verification and owner approval.
- No production merge, deployment, test, build, CI, or Preview operation was performed.


## Labs locale data separation — integrated

- Extracted English lab categories, titles/summaries, and the 17 lab-specific detail records from the English UI component into `data/labs-directory.en.ts`.
- The English explorer now imports locale data and focuses on filtering, interaction, and presentation; the Arabic dataset remains in `data/labs-directory.ts`.
- Source-level coverage check: 17/17 lab IDs have English labels and detailed records; every Arabic category and status currently used by the dataset has an English mapping. No lab records were added or removed.
- This is a content-ownership refactor; no UI redesign or behavior change was intended.
- No build, tests, CI, Preview, or browser verification was run.


## Portfolio project-count reconciliation and repository candidate review — 2026-12-24

- The previously defined portfolio target is 12 projects: 5 cybersecurity, 4 software development, and 3 academic projects.
- Current `data/projects.ts` contains 9 records: 5 cybersecurity, 3 software, and 1 academic. Three records remain unaccounted for (one software and two academic). No placeholder records or invented descriptions were added.
- Reviewed the owner's current GitHub repository list for plausible missing entries:
  - `manar-schedule-system` is a fork of `Alosimi-Education-Technology/almanar-college-portal`, which is already represented in the EduNivora institutional profile; do not count it as a separate personal project without confirmed distinct ownership/contribution.
  - `bandit-enhanced` currently contains only a minimal README and no substantive project source in its repository root; insufficient evidence for a portfolio project.
  - `java` is a private tourism website repository corresponding to the existing Tourism Platform entry, not a distinct missing project.
  - `AcademicOS.` and `AcadmicOS` are minimal duplicate-name repository stubs, not additional projects.
  - The private `cyber-security-portfolio` and `arfat-alkamly-sec-hub` repositories were not used as public project evidence.
- Security observation outside this portfolio repository: the public `manar-schedule-system` fork contains a committed `.wwebjs_auth/session` directory and `.wwebjs_cache` artifact; its current `.gitignore` does not exclude these paths. This may expose WhatsApp Web session material. No session files were opened or copied. The fork was not linked from the portfolio and was not modified. Owner action is needed to revoke the linked session, remove sensitive artifacts from repository history, and prevent recommit.
- EduNivora repository visibility was checked: `AcademicOS` is public, while `almanar-college-portal` and `yemen-universities-student-system` are private. The public institutional page now labels each accurately and removes dead-end repository links for the private products while preserving the public AcademicOS link and organization link.

**Verification status:** GitHub repository metadata, README/source listings, and integration source checks only. The three missing portfolio project identities remain unresolved; do not fabricate them. No external repository was changed. No build, tests, CI, Preview, browser verification, or deployment was run.


## Historical project inclusion constraints — clarified from prior owner decisions

- The owner previously accepted removal of **Waynah**, **Manar Schedule System**, and **Student Management System** from the ARFAT ALKAMALI personal portfolio. Do not reintroduce these as personal-project cards.
- An older `PROJECTS.md` document in the profile repository lists Student Management System and three planned concepts (AI-Powered Threat Detection, Cloud-Native SIEM Dashboard, Mobile App Security Assessment Framework). That older document is not approval to restore deleted entries or to promote planned concepts into current project cards.
- The current nine project records and 5/3/1 category distribution are intentional after the prior removals. A later 12-project target (5 cybersecurity, 4 software, 3 academic) is recorded, but the identities and evidence for the three additional projects are not available in the retrieved approved context. Do not add the previously removed projects or invent substitutes.
- Current project-card work remains focused on accurate details and evidence for the nine existing entries. The target-count gap is an owner-content decision, not a reason to fabricate cards.


## Responsive navigation and language-control refinement — integrated 2026-12-24

**Change-impact review**
- Files changed: `components/SiteHeader.tsx` and `components/LanguageStyles.css`.
- Consumers: the shared public-site header across Arabic and English routes; no route data, content records, APIs, authentication, or persistence changed.
- Locale behavior: the server-resolved locale remains authoritative; language links continue to preserve the current route path.
- Accessibility impact: the language selector now exposes an explicit named group to assistive technology.
- Responsive impact: at widths up to 760px, the nine navigation links now remain in a single non-shrinking row inside the horizontally scrollable navigation region. This corrects the previous cascade in which the global `flex-wrap:wrap` declaration remained active despite `white-space:nowrap`, so the mobile navigation could wrap instead of reliably scrolling as intended.
- Scroll behavior is constrained to the navigation region with horizontal overscroll containment and a visible thin scrollbar where supported. No new menu interaction or hidden navigation state was introduced.

**Source-level verification:** re-fetched both updated files from the central integration branch. Confirmed `role="group"` and its localized accessible name on the language selector; confirmed mobile `flex-wrap:nowrap`, `overflow-x:auto`, `min-width:0`, and non-shrinking, non-wrapping navigation links. No tests, build, CI, Preview, browser review, or deployment was run. Keyboard scrolling, actual viewport behavior, and screen-reader announcement remain pending runtime verification.

**Release posture:** integration branch only. No changes to `portfolio`, no production merge, and no deployment.


## Latest branch reconciliation snapshot — 2026-12-24 (after responsive navigation update)

- Integration HEAD: `ffaf5cad1fcd05618aceab2dfc6f7b5537a76cbd`.
- Production `portfolio` HEAD: `678d08d63287b6a21aa5ca96af72a0f2638839d1`.
- GitHub compare reports the integration branch is 89 commits ahead and 2 commits behind, with the same merge base `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`.
- A reverse comparison (`integration` → `portfolio`) confirms the two production-side commits change only `.github/workflows/build.yml`; its blob SHA is `3fdf5686465a97f985e0045a76221356c1ac8169` on both branches. No production-only application source path was identified in this comparison.
- This supersedes earlier ahead-count snapshots in this manifest. It does not remove the need for deliberate release reconciliation or authorize merge/rebase/force update.
- The current integration HEAD includes the responsive navigation and language-control refinement recorded above. No tests, build, CI, Preview, deployment, or production operation was run.


## English profile tabs accessibility alignment — integrated 2026-12-24

**Change-impact review**
- File changed: `app/about/AboutTabsEnglish.tsx` only.
- Consumers: the English About/Profile page; Arabic tab markup was already using one stable panel ID per tab and was not changed.
- Updated each English tab's `aria-controls` to reference its matching `about-panel-{id}` panel, and updated the active panel ID to match the selected tab. The panel's `aria-labelledby` now references the selected tab through the same stable ID convention.
- This aligns the English tab-to-panel relationships with the Arabic implementation and the expected one-to-one tab/panel semantics. No tab content, order, keyboard handling, styling, routes, or data records changed.

**Source-level verification:** the English component was fetched before the change; the exact old tab/panel markup was matched and replaced. The resulting commit is `00d36b64a5e6bf0c0d8713b7bb56928be8fae5ed`. Runtime screen-reader and keyboard verification remains pending. No tests, build, CI, Preview, browser review, or deployment was run.

**Release posture:** central integration branch only. No production merge or deployment.


## Contact form error announcement refinement — integrated 2026-12-24

**Change-impact review**
- File changed: `components/ContactForm.tsx` only.
- Consumers: shared contact form in Arabic and English; request handling, authentication, validation, FormData fields, and API contracts are unchanged.
- Error notices now use `role="alert"` with an assertive live announcement so failed submissions are announced promptly to assistive technology. Success and informational notices retain the existing polite `role="status"` behavior.
- The change does not alter visible copy, status transitions, network requests, or message delivery.

**Source-level verification:** exact notice markup was fetched and matched before replacement. Change commit: `0abdf1390a474dcc36dd7bdab5e848f0bd7f2d2c`. Runtime announcement behavior remains pending assistive-technology verification. No tests, build, CI, Preview, browser review, or deployment was run.

**Release posture:** central integration branch only. No production merge or deployment.


## Integration reconciliation snapshot after accessibility refinements — 2026-12-24

- Latest central integration commit: `b578febcd4af3322c0124f99419e87d54c3f21d0` (manifest update).
- Latest app-source commits in this work: `00d36b64a5e6bf0c0d8713b7bb56928be8fae5ed` (English profile tab relationships) and `0abdf1390a474dcc36dd7bdab5e848f0bd7f2d2c` (contact error announcements).
- GitHub compare reports integration is 94 commits ahead and 2 commits behind `portfolio`; status remains `diverged`.
- The compare lists the known integration application/documentation changes plus the two production-side commits. The production-side workflow file remains part of the divergence and must be reconciled deliberately; this snapshot does not authorize merge, rebase, force update, or deployment.
- The two latest app changes were re-fetched from the central branch after writing. Source-level checks confirm the English tab IDs and `aria-controls` now match, and contact errors use assertive announcements while success/informational notices remain polite. The manifest contains both change records.
- No tests, typecheck, build, CI, Preview, browser review, accessibility tooling, or deployment was run. The branch remains an unverified integration candidate.


## CV contact-channel semantics — integrated 2026-12-24

**Change-impact review**
- File changed: `app/cv/page.tsx` only.
- Consumers: the bilingual CV route. The contact links, destinations, locale-specific accessible label, and visual styling are unchanged.
- Added `role="group"` to the labelled contact-channel container so its existing accessible name is exposed as a semantic group to assistive technology.
- No project data, credentials, metadata, or print layout changed.

**Source-level verification:** the exact existing contact container was fetched and matched before the one-attribute semantic update. Change commit: `295fcc93b5b7955c8b73c4f4e56e61c716b32a1e`. Runtime accessibility verification remains pending. No tests, typecheck, build, CI, Preview, browser review, or deployment was run.

**Release posture:** central integration branch only. No production merge or deployment.


## CV and future CMS content-model preparation — integrated 2026-12-24

### CV accessibility
- `app/cv/page.tsx`: the contact-channel container now exposes its existing locale-specific accessible name as a semantic `role="group"`.
- Source commit: `295fcc93b5b7955c8b73c4f4e56e61c716b32a1e`.

### CMS source-of-truth reconciliation
- Added `docs/dipep/CMS-CONTENT-MODEL-AND-MIGRATION-MAP.md` as a provider-neutral conceptual draft based on current active sources and consumers. It defines stable content identity, immutable revisions, explicit AR/EN payloads, typed family fields, assets/provenance/audit boundaries, public-reader adapter boundary, migration gates and deferred decisions.
- Updated `docs/dipep/PUBLIC-CONTENT-SOURCE-OF-TRUTH-INVENTORY.md` with a dated reconciliation: projects (9), credentials (17), skills (44 per locale across 7 domains), labs (17), research proposals (13 paired IDs), and route-local organization/profile/home/CV content. Explicitly distinguishes legacy `data/skills.ts` and `data/labs.ts` from active sources.
- Updated `docs/dipep/CMS-MIGRATION-LOCK-IN-EXIT-CONTRACT.md` with the same current-source correction and revised pre-implementation gates.
- These updates supersede outdated initial inventory notes where they conflict; they do not create a final SQL schema or authorize CMS implementation.

### Change-impact and release status
- Application behavior changed only in the CV semantic grouping described above; CMS changes are documentation-only.
- No database, CMS, API, auth, environment, dependency, or production configuration was changed.
- No tests, typecheck, build, CI, Preview, browser review or deployment was run.
- All changes remain on `integration/dipep-public-site-2026-12`; no production merge or deployment.


## Integration reconciliation snapshot — CMS model draft and CV semantics — 2026-12-24

- Latest central integration commit before this snapshot: `0d03cbaf8561d070612e8039ba5b400df32ad6a4`.
- Latest application-source change in this continuation: `295fcc93b5b7955c8b73c4f4e56e61c716b32a1e` (CV contact channels semantic group).
- Latest documentation addition: `CMS-CONTENT-MODEL-AND-MIGRATION-MAP.md`; current source map and CMS portability contract have dated reconciliations.
- GitHub compare: integration is 101 commits ahead and 2 commits behind `portfolio`; status remains `diverged`, with 43 paths in the comparison. The production-side divergence must be reconciled deliberately; no merge, rebase or force update is authorized by this snapshot.
- Re-fetched verification confirmed the CMS draft, current source inventory, updated portability contract, manifest entry and CV semantic group are present on the central integration branch.
- No tests, typecheck, build, CI, Preview, browser review or deployment was run. Integration remains an unverified candidate; production has not been changed by this work.

## OAuth callback redirect-origin hardening — integrated 2026-12-24

**Change-impact review**
- File changed: app/api/auth/google/callback/route.ts.
- Consumers: Google OAuth callback success and failure paths; the contact route, session format, OAuth state/nonce/PKCE validation, and provider token exchange are unchanged.
- Replaced redirects derived from the incoming request.url with a destination derived from the configured GOOGLE_REDIRECT_URI origin.
- Production rejects a missing/invalid callback configuration or a non-HTTPS callback URL and returns a generic 503 JSON response instead of redirecting to an origin derived from the request host.
- OAuth transaction cookies are cleared on both success and failure responses.
- Change commit: eb9db99f71bcde73e86aeb6cfb11766f0a73e66a.

**Security-matrix reconciliation**
- Updated docs/dipep/PUBLIC-SECURITY-PRIVACY-CONTROL-MATRIX.md to reflect the already-integrated production-only __Host- cookie naming and contact-audit data minimization.
- New contact audit entries store hashed account/IP identifiers and a timestamp, with a 30-day key-level expiry refreshed on writes. Existing records and external consumers remain unverified; expiry is not per-record TTL.
- The Formspree processor/privacy review remains open.

**Verification status:** source-level review only. No tests, typecheck, build, CI, Preview, OAuth round-trip, browser navigation, or production operation was run. Cookie emission, configured redirect behavior, and Host-header resistance require later Preview verification.

**Release posture:** central integration branch only. No merge to portfolio and no deployment.
## Provenance & Attribution Ledger — initial S1.3 deliverable — 2026-12-24

- Added `docs/dipep/PROVENANCE-AND-ATTRIBUTION-LEDGER.md` (commit `f43f2e3977925a69862a9738a60cca5f9a2c09f6`).
- Updated `docs/dipep/PUBLIC-CONTENT-SOURCE-OF-TRUTH-INVENTORY.md` to reference the ledger and clarify evidence classes and remaining owner-review work.
- The ledger maps public claim families to source locations, evidence types, disclosure rules, and unresolved review items. It separates repository presence from implementation, demonstration, validation, and production readiness.
- The ledger is source-mapped only, not owner-approved and not proof of independent verification. It does not expose private evidence or implement CMS/database functionality.
- No application behavior, database, CMS, dependency, workflow, environment, production setting, or deployment was changed in this documentation unit.
## Canonical localized Person structured data — 2026-12-24

**Change-impact review**
- Added `personJsonLd(locale)` in `lib/structured-data.ts` as the single source for the public Person entity.
- `app/layout.tsx` now consumes the shared locale-aware Person factory instead of maintaining a separate inline Person object.
- Credential, project, and research JSON-LD now reference the same localized Person definition.
- Preserved the existing public identity, contact email, profile links, and knowledge-area labels; localized the name, alternate name, and description for Arabic/English output.
- No route paths, page copy, project records, credential records, or runtime interaction behavior were intentionally changed.

**Source-level verification:** fetched the updated layout and structured-data files; confirmed one Person factory is exported and used by layout, credentials, projects, and research. No test, typecheck, build, CI, Preview, browser, or search-engine validation was run.

**Release posture:** central integration branch only; no merge to `portfolio` and no deployment.
### Research JSON-LD locale parity follow-up
- Localized the research ItemList description, genre, and parent ResearchProject name for Arabic and English output.
- Added the list-level `inLanguage` property so the collection and each nested proposal explicitly declare the selected locale.
- Source-only change in `lib/structured-data.ts`; no proposal records, visible page copy, routes, or proposal status values were changed.
- No tests, typecheck, build, CI, Preview, browser, or search-engine rich-result validation was run.
### OAuth callback configuration preflight correction — 2026-12-24
- A follow-up source review identified that `setSession()` ran before `authResult()` validated the configured callback origin. With an invalid production callback configuration, the response could report failure after a session had already been issued.
- Updated the callback handler to validate the presence and URL syntax of `GOOGLE_REDIRECT_URI`, and require HTTPS in production, before code exchange or session creation.
- Invalid callback configuration now exits through the existing failure response path before any authenticated session can be created.
- Change commit: `7296628f29ccbcb525484c89ff7f8270450646c2`.
- Source-level only. No tests, typecheck, build, CI, Preview, OAuth provider round-trip, browser, or production verification was run.
## Canonical site-origin configuration — 2026-12-24

**Change-impact review**
- Added `lib/site.ts` as the single source for the public canonical origin.
- Updated `app/layout.tsx`, `lib/structured-data.ts`, `app/sitemap.ts`, `app/robots.ts`, and `app/llms.txt/route.ts` to import the shared `siteUrl` constant.
- Preserves the current public origin (`https://arfat-phi.vercel.app`) and therefore does not intentionally change canonical URLs, sitemap locations, robots host, or discovery links.
- Reduces the risk that a future approved domain change updates only some SEO/discovery surfaces.
- No routes, content records, environment variables, DNS, Vercel settings, database, or CMS behavior changed.

**Source-level verification:** pending immediate re-fetch of all six files. No tests, typecheck, build, CI, Preview, browser, or search-engine validation was run.

**Release posture:** central integration branch only; no merge to `portfolio` and no deployment.
### Security matrix historical-status reconciliation
- Replaced the stale Section 5 wording that described PR #59 as merely proposed with the current integration-source state for production `__Host-` cookies, OAuth callback-origin/preflight hardening, and minimized contact audit records.
- Kept runtime verification, historical Redis records/external consumers, and Formspree processor review explicitly open.
- Documentation-only update to `docs/dipep/PUBLIC-SECURITY-PRIVACY-CONTROL-MATRIX.md`; no application behavior changed.
### Route metadata canonical-origin reconciliation — 2026-12-24
- Extended the shared `lib/site.ts` origin to route-level Open Graph metadata across Home, About, CV, Projects (index and detail), Skills, Labs, Research, Credentials (index and detail), Contact, and EduNivora.
- These route metadata URLs now derive from the same canonical origin used by the root metadata, JSON-LD, sitemap, robots policy, and `llms.txt`.
- Preserved locale paths, page slugs, titles, descriptions, image references, and existing canonical/hreflang alternates.
- No visible content, route behavior, external service, DNS, Vercel setting, or production domain was changed.
- Source-level re-fetch completed across 19 files: the canonical origin literal exists only in `lib/site.ts`; all 12 route-level metadata consumers and the five discovery/structured-data consumers import the shared value. The current origin and locale-specific URL paths were preserved in source. No tests, typecheck, build, CI, Preview, browser, or search-engine validation was run.

## Middleware, CSP, and localized metadata source review — 2026-12-24

**Files reviewed:** `middleware.ts`, `next.config.ts`, `lib/seo.ts`, `lib/site.ts`, `app/layout.tsx`, and the Home, About, Projects, Skills, Labs, Research, Credentials, and Contact route metadata consumers.

**Source findings**
- Locale routing explicitly rewrites `/ar/*` and `/en/*` to the existing route tree, sets the locale cookie, and passes an internal locale marker to prevent the root rewrite from redirecting back into a loop.
- Locale cookie attributes are scoped to `/`, use `SameSite=Lax`, and become `Secure` in production. The cookie is a presentation preference, not an authentication credential.
- Production CSP creates a per-request nonce, passes it through the request headers, and sets the CSP response header. The root layout reads the nonce and applies it to its inline Person JSON-LD script. The policy blocks objects, restricts base/form/frame behavior, and does not enable `unsafe-eval`.
- Baseline response security headers remain configured in `next.config.ts`, including HSTS, nosniff, frame denial, Referrer-Policy, and Permissions-Policy.
- `localizedAlternates()` generates locale-specific canonical, Arabic/English hreflang, and Arabic x-default paths. Root `metadataBase` is set from the shared `siteUrl`; route Open Graph URLs use the same canonical origin.
- The reviewed source does not justify changing middleware, CSP, locale routing, or metadata behavior in this unit. Avoid speculative edits to security-sensitive routing and nonce handling.

**Open verification items**
- No browser or Preview verification was run for direct locale entry, locale switching, CSP violations, nonce propagation to framework/third-party scripts, or credential embeds.
- `style-src 'unsafe-inline'` remains an explicit compatibility allowance in the current policy and should be assessed against actual style requirements before any tightening.
- The review is limited to source and does not establish runtime security or full route-wide metadata correctness.

**Change impact and release status:** documentation-only update to this manifest. No application source, routes, cookies, CSP, headers, dependencies, environment, tests, CI, Preview, or deployment were changed or run. Integration remains unverified and production remains untouched.


## Project-detail external-link isolation consistency — 2026-12-24

**Change-impact review**
- File changed: `app/projects/[slug]/page.tsx` only (Arabic project-detail renderer).
- Two external links—the evidence/reference links and optional project repository link—previously used `rel="noreferrer"` with `target="_blank"`. They now explicitly use `rel="noopener noreferrer"`, matching the English project-detail renderer and the site's other reviewed external links.
- Destinations, link labels, project data, navigation, and page rendering are unchanged. No user data, API, authentication, CSP, or route behavior is affected.
- The change makes the opener-isolation intent explicit and consistent. Modern browsers generally imply `noopener` from `noreferrer`; this is a consistency and defense-in-depth correction, not a claim that a confirmed exploit existed.

**Source-level verification:** re-fetched the updated Arabic renderer from the central integration branch; confirmed both external-link patterns now include `noopener noreferrer` and no reviewed `target="_blank" rel="noreferrer"` pattern remains. Commit: `8e8d33c43d4c8a172f6871518361fce914f704dc`. No tests, typecheck, build, CI, Preview, or browser verification was run.

**Release posture:** central integration branch only. No production merge or deployment.


## Credential media pipeline and lifecycle source review — 2026-12-24

**Files reviewed:** `components/CredentialsCenter.tsx`, `components/CredentialsDirectory.tsx`, `app/credentials/[slug]/page.tsx`, `data/credentials.ts`, `next.config.ts`, and the relevant credential image rules in `app/globals.css`.

**Active rendering path**
- The credentials index route renders `CredentialsCenter`, which renders `CredentialsDirectory`; directory thumbnails use `next/image` with `fill` and a responsive `sizes` declaration.
- Credential detail pages use `next/image` with explicit intrinsic dimensions, responsive `sizes`, quality 85, and a single primary document image. The image is linked to its full-size local source in a new tab with `noopener noreferrer`.
- The shared CSS gives the directory thumbnail parent a positioned, bounded frame and constrains the image with `object-fit: contain`; the detail image is also contained and height-limited. This is compatible with the current Next Image rendering contract at source level.
- The 17 canonical credential records continue to separate 9 professional badges from 8 SHIRAA workshop certificates. Their image paths are local public assets; professional PDF documents are separate external raw-GitHub URLs and Credly verification URLs are separate issuer destinations.
- `next.config.ts` retains Next Image optimization formats (WebP/AVIF) and does not introduce broad remote image host allowances.

**Legacy-path observations**
- `app/credentials/ShiraaWorkshops.tsx` contains a parallel hard-coded eight-workshop gallery using raw `img` elements and a separate data array. The active credentials index/detail routes reviewed above instead consume the canonical `data/credentials.ts` records through `CredentialsCenter` and the dynamic detail route.
- `app/credentials/CertificatePreview.tsx` is another raw-`img` preview component and is not imported by the active credential detail route, which directly uses `next/image`.
- These files are legacy-path candidates, not deleted in this unit. A repository-wide import/dependency proof and owner-approved cleanup should precede deletion; keeping them untouched avoids removing a potentially external or historical consumer prematurely.

**Lifecycle and portability considerations**
- The current content model distinguishes the local preview image from the downloadable PDF and issuer verification URL, which should remain separate asset/reference roles in the future CMS model.
- The raw-GitHub PDF base points to a named branch (`public-certificates-upload`), so document availability depends on that external branch and repository remaining public and stable. This is a portability dependency to capture in the future asset migration plan; no URLs were changed.
- The 17 local image paths were previously checked against the integration source asset directories. This review confirms the current active data/rendering contract, but does not re-fetch image bytes, inspect image dimensions/metadata, verify remote PDFs, or validate runtime delivery.

**Change impact and release status:** documentation-only review. No image assets, data records, URLs, components, CSS, dependencies, image configuration, tests, CI, Preview, or deployment were changed or run. No legacy files were deleted. Integration remains unverified; production remains untouched.


## External-link opener isolation consistency — active profile and institutional routes — 2026-12-24

**Change-impact review**
- Updated `app/cv/page.tsx` (7 links), `app/about/AboutTabs.tsx` (1 link), `app/about/AboutTabsEnglish.tsx` (1 link), and `app/organizations/edunivora/page.tsx` (5 links).
- Every reviewed external link using `target="_blank"` now explicitly pairs it with `rel="noopener noreferrer"`, matching the existing convention in Home, Research, English project details, and credential detail pages.
- Destinations, link labels, locale behavior, private-repository visibility handling, content, and page layout are unchanged. The update does not alter same-tab navigation or internal Next.js links.
- This is explicit opener isolation and consistency hardening. Because modern browsers generally imply `noopener` for `noreferrer`, this is not presented as a confirmed exploitable vulnerability.

**Source-level verification:** re-fetched all four updated files from the central integration branch. Confirmed 7, 1, 1, and 5 updated links respectively and zero remaining reviewed `target="_blank" rel="noreferrer"` patterns in those files. Commits: `c2d2a2dfd41fb0a8fe5ca057212fe66f31cb2017`, `9a8f5a37cbb6f0e26293b89caacc83126f0887a2`, `d993e5c22312f58284fe8ba497cbcc16910263fa`, `551ba6a1bb0950af4c0684dcdfa9023abba57229`.

**Scope note:** separate legacy/non-entrypoint candidates `app/credentials/ShiraaWorkshops.tsx` and other components were not modified merely because a repository search surfaced them. Their import graph should be established before cleanup or further changes.

**Verification and release status:** source-level only. No tests, typecheck, build, CI, Preview, browser review, or deployment was run. Central integration branch only; production remains untouched.


## Project evidence and bilingual link parity review — 2026-12-24

**Files reviewed:** `data/projects.ts`, `app/projects/[slug]/page.tsx`, and `app/projects/[slug]/ProjectDetailEnglish.tsx`.

**Source-level coverage findings**
- The active project catalogue contains 9 stable slugs. Both Arabic and English evidence maps contain exactly the same 9 keys: no project is missing evidence-map coverage and neither locale has an orphan evidence entry.
- The four projects with explicit repository/source evidence have matching link counts across locales: AcademicOS (8), CyberKey Suite Enterprise (5), CryptoLab-Pro (6), and Vulnerability Research Lab (3). Other projects intentionally have no explicit evidence-link list in these maps; their project-level repository link remains separately conditional on the project record.
- Both locale renderers use the same link key (`link.url`), open external evidence in a new tab, and explicitly set `rel="noopener noreferrer"`. Project repository links use the same isolation attributes.
- The four explicit evidence descriptions preserve important scope distinctions, including educational cryptography implementations and the DVWA intentionally vulnerable training target. These distinctions should not be removed during CMS migration or copy editing.

**Limits and follow-up**
- This is a structural parity review, not a live HTTP check. It does not establish that every GitHub path, branch, or external demo URL currently resolves, nor that repository contents remain unchanged.
- A future link-integrity pass should verify each external destination and record its last-checked date and provenance in the source ledger/CMS model. Do not automatically rewrite branch names or remove links based only on a failed transient request.
- No project names, slugs, content, URLs, evidence levels, or link targets were changed in this unit.

**Change impact and release status:** documentation-only. No application source, project data, routes, tests, CI, Preview, browser, or deployment were changed or run. Integration remains unverified; production remains untouched.


### External project-source link spot-check — 2026-12-24

A live GitHub contents-API spot-check was performed for 14 file destinations referenced by the active project evidence maps. All 14 requested files were retrievable on the exact branch named by the portfolio link:

- AcademicOS (`main`): `README.md`, `lib/main.dart`, `lib/presentation/home/home_screen.dart`, `lib/data/database/database_helper.dart` — 4/4 found.
- Crypto Master Enterprise (`main`): `README.md`, `main_gui.py`, `algorithms/aes_pure.py`, `algorithms/rsa_core.py` — 4/4 found.
- CryptoLab-Pro (`main`): `README.md`, `app.js`, `index.html`, `pro-suite.js` — 4/4 found.
- Vulnerability Research Lab (`portfolio`): `README.md`, `advisories/DVWA-Path-Traversal/README.md` — 2/2 found.

This confirms file-path existence and branch availability at the time of inspection, not the accuracy/completeness of each page's claims, runtime behavior, release status, or security quality. Directory links, the CryptoLab-Pro live demo, and all other external destinations were not part of this spot-check. No source repository was modified.

**Release status:** external source verification only; no portfolio application code changed. No tests/build/CI/Preview/browser or production deployment was run.


### Project-card image coverage — resolved scope check — 2026-12-24

A first-pass check compared all 9 project slugs against the photo path pattern and flagged the absence of `aegis-titan.jpg`. Follow-up inspection of both active project explorers established that this was a false positive: AEGIS-TITAN is intentionally rendered as the featured project and explicitly excluded from the photographic archive list (`projects.filter(p => p.slug !== 'aegis-titan')`). The archive therefore contains exactly 8 projects, and the `public/projects/photos/` directory contains exactly the 8 corresponding photographs. All 8 archive slugs have matching image files; there is no missing project-card photograph in the current source design.

The featured AEGIS-TITAN visual uses the dedicated `public/projects/project-artwork.svg` sprite through the `artworkCells` mapping, rather than the photographic archive pipeline. The photo provenance file states that the 8 archive images are editorial Unsplash photographs selected to match each project's subject, not screenshots of the actual project interfaces and not AI-generated artwork. Preserve that distinction in captions and CMS provenance fields.

**Correction to preliminary finding:** the missing `aegis-titan.jpg` path is intentional and requires no code or asset change. No fallback or replacement was added.


## Project-card responsive image sizing correction — 2026-12-24

**Change-impact review:** both active project archive renderers (Arabic and English) use the same project photo source and shared CSS. The CSS sets the rendered image frame to 106px at the mobile breakpoint (max-width 520px), 148px at the tablet breakpoint (max-width 760px), and 184px at desktop. The previous Next Image `sizes` declaration advertised 136px / 146px / 156px, so the browser could select an image candidate smaller than the actual rendered frame, particularly on desktop.

**Implemented on integration only:**
- Updated both locale renderers to `sizes="(max-width:520px) 106px, (max-width:760px) 148px, 184px"`.
- No source image, route, project record, card layout, or CSS dimensions changed.
- Arabic and English remain in parity.

**Source-level confirmation:** both updated files were re-fetched after the commits and the new sizes declaration was present. The shared CSS dimensions were re-fetched and matched all three declared breakpoints.

**Limits:** no browser network inspection, generated srcset inspection, visual regression, Lighthouse, build, tests, CI, Preview, or deployment was run. The correction aligns the browser's requested image candidate sizing with authored CSS; actual transfer-size or LCP improvement remains unmeasured.


## Credential-directory thumbnail responsive sizing correction — 2026-12-24

The active credential directory uses a 148px desktop grid column and a 100px mobile grid column (at the stylesheet's mobile breakpoint). Its previous Next Image `sizes` value advertised 110px mobile and 148px otherwise. Updated the declaration to `sizes="(max-width: 760px) 100px, 148px"` to align the responsive source-size hint with the authored grid dimensions.

**Impact:** one image hint in `components/CredentialsDirectory.tsx`; no image files, credential data, layout dimensions, routes, or accessibility labels changed. The file was re-fetched and the new declaration confirmed. The shared stylesheet was re-fetched and confirms the 100px mobile / 148px desktop dimensions.

**Limits:** source-level only; no browser srcset/network inspection, visual verification, Lighthouse, tests, build, CI, Preview, or deployment was run. Actual image-transfer or performance gains are not measured.


## Contact API security-boundary review — 2026-12-24

Reviewed the integration source for `app/api/contact/route.ts` and `lib/google-auth.ts` without running tests or changing runtime behavior. Recorded three open verification items in the security matrix and risk register:

- Historical finding (superseded): the request guard initially relied on Content-Length only. A streamed-byte ceiling was subsequently implemented and later increased to 24,000 bytes; see the later bounded-request sections below.
- Per-IP throttling trusts `x-real-ip` then `x-forwarded-for`; deployed proxy sanitization must be verified rather than assumed.
- Formspree uses a hard-coded fallback form identifier when `FORMSPREE_FORM_ID` is absent; owner must confirm whether production should fail closed.

These are open engineering risks/assumptions, not confirmed exploitable vulnerabilities. Existing account/global rate limits, session validation, same-origin check, field limits, provider timeout, and minimized audit payload remain present in source.

Documentation commits:
- Security matrix: `cd55eaa4857bb37eac1b3bd4359ede80d9f29f87`
- Risk register: `b78eb0e046cbbf4a51a7a77c4e6d89a5f8f04f45`

No application code, secrets, environment variables, Vercel settings, or external provider configuration changed. No tests/build/typecheck/CI/Preview/browser or deployment was run. S0-03 remains open.


### Bounded contact request parsing — implementation follow-up — 2026-12-24

After reviewing the Content-Length-only guard, added an actual streamed-byte ceiling in `app/api/contact/route.ts`:
- Initial implementation used a 12,000-byte hard limit measured while reading the request stream; superseded by the 24,000-byte limit documented below.
- Reader cancellation and HTTP 413 when actual streamed bytes exceed the limit.
- Explicit accepted content-type checks and HTTP 400 for unsupported/malformed form payloads.
- Existing Content-Length precheck retained only as an early rejection.

Implementation commit: `4f1c21957c7808339fc307be0afced614c712ab9`.
Documentation follow-ups:
- Security matrix: `cd3b673264b4e21c1a105ecee45b4cb9b305ec01`.
- Risk register: `5dd4919f4a3950e843ce6dd8dc33702be2e58342`.

Source re-fetch confirms the implementation. This is not yet runtime-verified: valid browser multipart, missing/inaccurate Content-Length, chunked oversized requests, malformed boundaries, and platform interaction remain required tests. Per-IP proxy-header trust and the Formspree fallback remain open. No tests/build/typecheck/CI/Preview/browser or deployment was run.


Follow-up robustness refinement: stream cancellation is now guarded so a cancellation error cannot replace the intended oversized-body exception/HTTP 413 path. Source commit: `60139db181a5db0cc35fb186d09f4336db6a6b23`. This remains untested at runtime.

## Trust-boundary and authentication hardening — 2026-12-24

### Implemented on integration
- Strict signed-session parsing and 30-minute expiry-window enforcement: e9dffc9d963fbfbf31ed85e090ffa351e64e2c46.
- OAuth initiation and callback responses use Cache-Control: no-store, Pragma: no-cache, and Referrer-Policy: no-referrer: ccb1fb8c648c8b1a0ca4b4f0ccf0227e5056d8f4, 649dfac3257e350d0bb15db70dbe50bda0c78a6a.
- Redis REST endpoint requires HTTPS, rejects URL credentials and redirects; Google JWKS/token requests and Formspree forwarding reject redirects: a2afa86fb03e8416a7dcf81a2bc41b0d37017655, 055e8d77204dd5f1320f610b9da23215c39a2251, 28594925ee47b8b5cfb42240fed758d06f17f6c5.
- Contact request stream ceiling is 24,000 bytes to preserve bounded parsing while accommodating valid Unicode content under existing field limits: 236b472d07539d9deac38b4482b1bb89372b7044.

### Read-only Vercel observations
- Project arfat reports Node 26.x, Hobby plan, no custom Firewall configuration (default applies), and SSO protection enabled for deployments except custom domains.
- Project-specific environment inventory returned no variables and zero hidden production variables. Shared environment-variable linkage remains unconfirmed; no secret values were decrypted.
- Latest listed Production deployment is from portfolio at 4703b81eff6bd33e253997979e92299f55516487.
- Vercel Git integration has automatically generated a READY Preview for the integration branch at 60139db181a5db0cc35fb186d09f4336db6a6b23. This review did not manually create, open, or test that Preview. No Vercel settings were changed.
- Vercel documentation confirms direct-platform x-forwarded-for overwrite behavior and x-real-ip equivalence. The previous generic IP-spoofing concern is narrowed to deployments with an additional upstream proxy.

### Remaining gates
Environment inventory and targets, automatic Preview policy, Formspree endpoint ownership, Node 20/26 runtime parity, OAuth/session negative-path verification, and the sufficiency of default Vercel Firewall coverage remain open. No tests/build/typecheck/CI/browser/Preview/production validation was run; no secrets or platform settings were changed.
### Redis rate-limit response validation — 2026-12-24
The rate helper now rejects null, undefined, empty, non-integer, and non-positive Redis counter results rather than coercing null to zero and treating the request as allowed. Invalid counter responses propagate to the contact handler's service-unavailable path, preserving fail-closed behavior. Source commit: 0ef6a99e3f5cda88705ca175048d86eca728afa5. Runtime behavior against Upstash remains unverified.

### Strict Redis counter type validation — 2026-12-24
- The shared Redis helper now exposes the parsed result as unknown; the rate-limit helper accepts only a positive integer JSON number or a positive decimal-integer string. Null, booleans, objects, empty strings, malformed numeric strings, non-integers, and non-positive values throw and fail closed.
- Source commit: 09f9a00ac8d630a271fa7830d824b7298c5493bf.
- Upstash runtime response shape and failure handling remain unverified.
### Atomic contact-audit retention — 2026-12-24
- Replaced three independent Redis commands (LPUSH, LTRIM, EXPIRE) with one Lua EVAL operation. Each successful audit write now appends the minimized record, enforces the 200-entry list cap, and refreshes the 30-day key expiry atomically.
- This prevents a partial command sequence from leaving a newly written audit key without its intended trim/expiry due to an intermediate request failure.
- Source commit: 978daefe4268eb944ca00cb16af67de6483250f1.
- No live Redis operation or test was run.
### Deployment/source revision drift — read-only comparison — 2026-12-24
- Vercel's latest listed Production deployment uses commit 4703b81eff6bd33e253997979e92299f55516487. GitHub comparison confirms the current portfolio branch is 17 commits ahead of that deployed revision.
- Vercel's latest listed Preview for integration/dipep-public-site-2026-12 uses commit 60139db181a5db0cc35fb186d09f4336db6a6b23. GitHub comparison confirms the current integration branch is 25 commits ahead of that Preview revision.
- Therefore neither listed deployment represents the latest integration source; the Preview must not be treated as validation of the current code. No Preview was opened or tested, and no deployment or alias was promoted.
Current branch comparison at final source review: integration is 190 commits ahead and 2 commits behind portfolio (diverged; merge base remains a2d5b71665fc88e3b69d418a09ea0da4d8e46478). Do not merge/rebase/force-update without explicit reconciliation of the two portfolio-side commits and the full integration diff.


## Signed-session email validation correction — 2026-12-24

During the continued trust-boundary review, source inspection identified a malformed regular-expression escape in `getSession()` within `lib/google-auth.ts`. The doubled escapes did not implement the intended whitespace and literal-dot checks. Corrected the session email validator to use the standard single-escaped expression; the Google ID-token claim validator already used the intended form.

- Code commit on `integration/dipep-public-site-2026-12`: `51e91148b57260b2367316d496f90d1e53164641`.
- Post-change source re-fetch confirmed the corrected expression.
- Static scan of the related auth/contact/middleware/config files found no other corresponding malformed escapes; the escaped dot in the middleware matcher is intentional string syntax.
- No tests, build, typecheck, CI, Preview, browser, OAuth flow, or live session verification was performed.
- No Vercel settings, environment variables, secrets, production deployment, or DNS were changed.


## Contact session lifecycle and logout handling — 2026-12-24

Reviewed the session-status and logout endpoints alongside the client contact form. The API returns session status with no-store caching and clears the correct production `__Host-` cookie (or local cookie name) only after same-origin validation. The client logout handler previously treated any completed HTTP response as success; it now checks `response.ok`, preserves the authenticated UI state when the request fails, and displays a localized error rather than falsely claiming the account was disconnected.

- Source commit: `814e85fb9c36ab88b481a29190bb5a4a8ddd4988`.
- Re-fetched the UI and API source after the change.
- The signed session remains stateless and cannot be revoked server-side before its 30-minute expiry; browser cookie clearing is the current logout mechanism.
- No browser, cookie, OAuth, expiry, cross-origin, test, build, typecheck, CI, Preview, or production verification was run.


## OAuth redirect trust boundary and Vercel configuration reconciliation — 2026-12-24

### OAuth callback URL constraint

A source review found that the prior callback preflight enforced HTTPS in production but accepted any HTTPS origin. A shared `configuredGoogleRedirectUri()` validator now constrains the URL to the exact `/api/auth/google/callback` path, rejects credentials/query/fragment, requires the canonical `siteUrl` origin over HTTPS in production, and permits HTTPS or HTTP loopback only in local non-production mode. OAuth start, callback preflight, token exchange and return redirect all use the shared validated value.

Commits:
- `e4f0f4bead036241ded3c7eac56936807ecee859` — shared validator and canonical origin reuse.
- `60caa022ce5275e1d4bf20b7398cf916e8dd63ff` — normalize the validated URL before using it in OAuth initiation and token exchange.
- `6fdbb604ada519f60068ea818cd89208c923c26b` — OAuth initiation uses validated redirect.
- `37e90f3c38ebd1d2e743b655be11b5a649069563` — callback uses validated redirect.

No OAuth/browser/runtime tests were run. A future canonical-domain migration must update `lib/site.ts` and Google OAuth client configuration together.

### Vercel environment inventory — read-only, non-decrypting

Repeated the project environment inventory with explicit team scope:
- Project: `arfat` (`prj_sSHfnVWqj2d71JgAjNJt424DJ3fw`).
- Production inventory: empty `envs`, `hiddenProductionEnvCount: 0`.
- Preview inventory filtered to `integration/dipep-public-site-2026-12`: empty `envs`.
- Custom environments: none.
- No values were decrypted, added, edited or deleted.

The available Vercel connector exposes retrieval of a shared environment variable only when its ID is already known; it does not expose a team shared-variable listing. Therefore shared environment-variable attachment and runtime availability remain **unknown**. Do not conclude that production secrets are absent. Owner must reconcile required variables in the Vercel dashboard without sharing secret values in chat.

### Runtime / CI parity

Project configuration reports Node `26.x`; the inspected GitHub Actions workflows pin Node `20`. Existing workflow push filters do not run on the integration branch, and PR validation is configured for PRs targeting `portfolio`. No workflow was triggered or modified during this pause. Align the Node major and add an approved integration validation gate in the later test/CI phase.

### Project search semantics and focus — 2026-12-24

- AR/EN project search uses a labelled search input inside a non-label container; the clear button is no longer nested inside a label.
- Added visible focus-within and clear-button focus-visible styles in `app/globals.css`.
- Source commits: `8939bdba3fa01664bdeb40d9f18849508b1c454e`, `37c71345d6e173b2e7d36d1827ed68fa666b643a`, `1b76e7cbc9c7e114f54b246e7c9d9157031d2af2`.
- Source review only. Keyboard interaction, rendering and assistive technology verification remain deferred; no tests, build, CI, Preview or production release performed.


### Credential directory search accessibility — 2026-12-24

Separated the clear button from the search label, named the input directly in both locales, and added a visible keyboard focus indicator for the clear action. Source inspection only; interactive verification remains deferred. No content or filtering logic changed.


### Skills empty-state recovery — 2026-12-24

Arabic and English skills explorers now offer a reset action when search and domain filters produce no results. It clears the query and selects all domains. Source-only change; interactive checks deferred.

## Central integration continuation — 2026-12-25

### Accepted documentation reconciliation — PR #63

- PR #63 superseded the stale PR #62 snapshot and was merged into the central integration branch.
- Merge commit: `71c1ffc617a2b5f967dfecacddb3aacb8f7329e2`.
- Preserved the previously merged Section 14 integrity/provenance update and added Section 15 plus the project-documentation plan files.
- PR #62 was closed as superseded; do not reintroduce its stale plan snapshot.

### Accepted sitemap metadata refinement — PR #65

- PR #65 added guarded `lastModified` values to project sitemap entries, using only valid canonical `updatedAt` values.
- Merge commit: `e664f919ab5e56bc3d35b47db118d620bb65f268`.
- Missing or invalid dates are omitted; the existing route inventory and locale alternates remain intact.
- Vercel reported the daily deployment/build quota limit for the PR. This is an infrastructure quota response, not evidence of a source build failure.
- GitHub reported no check runs for the merge commit. The integration branch remains unverified.

### Historical branch reconciliation — source-level dispositions

The following sources were compared against the current central integration implementation. No wholesale merge or production change was made:

| Historical source | Disposition | Evidence / reason |
|---|---|---|
| `security/csp-dependency-secrets-tests-2026-12` | Already present / superseded | Central already contains `.github/workflows/security.yml`, the runtime security smoke script, and a more complete `portfolio-ci.yml`. The historical workflow differs mainly in branch filters and has an older, shorter readiness loop. |
| `security/csp-nonce-clean-2026-12` | Already present / superseded | Its core security workflow and middleware changes overlap the current central security implementation; no isolated missing change was established. |
| `security/hardening-headers-session-2026-12` | Already present / superseded | Current central middleware, session endpoint, and Next configuration are the authoritative newer implementations. |
| `security/host-prefixed-auth-cookies` | Already present | The branch is behind central with no unique ahead commits in the comparison. |
| `test/dipep-public-integration` | Deferred / incompatible as-is | Its helper fetches from a future admin public-content endpoint, which belongs to the deferred CMS/Admin phase. Its workflow invokes `npm run test:unit`, but the current central `package.json` does not define that script. Do not import the helper or workflow before a separately approved public-content contract and compatible test harness exist. |
| `refactor/research-content-source-2026-12` | Already present | The shared bilingual `data/research-proposals.ts`, locale page imports, and research structured data are already present centrally. |
| `perf/platform-optimization-2026-12` | Superseded / no safe delta | The compared CSS is identical; the central credentials detail page retains richer localized metadata and navigation; central Next configuration additionally disables the powered-by header. The old middleware lacks current CSP handling and root canonicalization. |
| `perf/optimized-credential-preview-images` | Already present / behind | No ahead commits against central were reported. |
| `quality/accessibility-responsive-2026-12` | Already present / behind | No ahead commits against central were reported. |
| `feature/bilingual-ar-en` | Already present / behind | No ahead commits against central were reported. |
| `feature/aegis-proof-of-work` | Already present / behind | No ahead commits against central were reported. |
| `projects-presentation-refinement-2026-12` | Partial / superseded | The eight archive photos and their provenance file are already present centrally. The historical branch also removes older AEGIS assets and carries broad project-page/CSS rewrites; its content must not replace the current AEGIS visual-disclosure policy or current project data. No additional safe asset delta was established. |

### Current central snapshot

- Public-site source snapshot before this manifest-only update: `e664f919ab5e56bc3d35b47db118d620bb65f268`.
- Manifest reconciliation was first recorded at `871d69957cc84077d9835f87b8d071bc51b86b93`; its snapshot note was corrected in the follow-up documentation commit `c4aba4f9fe0966f1802fe80d2d819182a8e82977`.
- Latest comparison with `portfolio`: integration is 377 commits ahead and 2 behind (70 changed paths reported). This is a substantial divergence; no merge, rebase, or release to production is authorized by this record.
- Open pull requests at the time of this review: none.
- Production branch `portfolio`: untouched by this continuation.
- No CMS, Admin, or database implementation was started.
- No tests, build, CI workflow, browser verification, Preview review, or production deployment was run as part of this continuation.
- The next permitted implementation work remains within the public-site scope. Historical branches are read-only review sources; import only a newly proven, non-conflicting delta.
