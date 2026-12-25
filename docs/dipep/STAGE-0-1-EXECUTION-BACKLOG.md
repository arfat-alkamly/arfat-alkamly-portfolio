# DIPEP — Stage 0/1 Execution Backlog & Evidence Baseline

**Status:** Active planning and baseline execution record  
**Plan authority:** `PUBLIC-WEBSITE-ENGINEERING-EXCELLENCE-PLAN.md` (PR #47)  
**Scope:** Public website only  
**Baseline branch:** `portfolio`  
**Baseline commit:** `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`  
**Working branch:** `docs/dipep-stage0-1-execution-backlog`  
**Prepared:** 2026-12-24  
**Production changes:** None  
**Implementation status:** No application-code changes in this record

---

## 1. Governance and execution boundary

This backlog operationalizes Stage 0 and Stage 1 of the approved public-website plan. It does not change the plan's sequence:

`Public Website → Admin & CMS → Full Integration`

All tasks must follow Planning → Design → Execution → Experiment/Test. Before any code change, the task owner must record affected routes/files, consumers, data contracts, locale parity, security/performance/accessibility impact, dependencies, rollback, and acceptance evidence.

This branch is based on the plan branch `docs/dipep-public-website-plan-v4-2026-12`, not on `portfolio`. PR #47 remains a separate, open documentation PR. No merge into `portfolio`, production deployment, Vercel project-setting change, environment change, DNS change, Neon write, or migration is authorized by this record.

Admin/CMS implementation and its Vercel configuration are explicitly out of scope. The known `dipep-admin` Preview root-directory error is recorded as an unrelated project configuration issue and is not to be changed in this public-site workstream.

## 2. Verified baseline snapshot

### 2.1 Repository and platform

| Item | Observed evidence |
|---|---|
| Repository | `arfat-alkamly/arfat-alkamly-portfolio` |
| Production branch | `portfolio` |
| Baseline SHA | `a2d5b71665fc88e3b69d418a09ea0da4d8e46478` |
| Framework | Next.js 15.5.31 |
| UI runtime | React 19.1.2 |
| Language | TypeScript 5.8.3 |
| CSS | Tailwind CSS 3.4.17 is installed; route/component CSS files also exist |
| Hosting | Vercel project `arfat` |
| Root package scripts | `dev`, `build`, `start`, `typecheck` |
| Root lockfile | No root package lockfile found in the baseline repository tree |
| Test tooling | No Playwright/Vitest/Jest configuration or root test script found in the baseline tree |
| CI workflows | `.github/workflows/build.yml`, `portfolio-ci.yml`, `security.yml` |

### 2.2 Public route inventory

The App Router contains the following route families at the baseline commit. Locale-prefixed public URLs are mediated by `middleware.ts`; verify each localized route in a real browser before declaring route parity.

- Home: `/`
- About: `/about`
- CV: `/cv`
- Skills: `/skills`
- Projects directory and detail: `/projects`, `/projects/[slug]`
- Labs: `/labs`
- Research: `/research`
- Credentials directory and detail: `/credentials`, `/credentials/[slug]`
- Organization: `/organizations/edunivora`
- Contact: `/contact`
- AEGIS-TITAN route family: `/aegis-titan`, `/architecture`, `/modules`, `/operations`, `/roadmap`
- Machine discovery: `/llms.txt`, `/sitemap.xml`, `/robots.txt`
- API surfaces: Google OAuth start/callback/session and contact submission

The route inventory is a source-tree inventory, not proof that every URL renders correctly or is included in the sitemap.

### 2.3 Current architecture and content sources

| Concern | Current source/evidence | Baseline note |
|---|---|---|
| Global shell | `app/layout.tsx` | Owns locale-aware metadata, html lang/dir, shared header/footer and Person JSON-LD |
| Navigation | `components/SiteHeader.tsx`, `components/SiteFooter.tsx` | Header route list is centralized in the component; localized URL prefix is generated there |
| Locale routing | `middleware.ts` | Arabic/English URL rewrite and locale cookie behavior; requires route-level browser verification |
| Home | `app/page.tsx`, `app/HomePageEnglish.tsx` | Separate Arabic and English page implementations |
| Projects | `data/projects.ts` | Typed project records and project lifecycle map |
| Credentials | `data/credentials.ts` | Typed bilingual credential records, issuer, date, assets and optional verification links |
| Skills | `data/skills-directory.ts`; CV groups inline in `app/cv/page.tsx` | Active bilingual directory (44 entries per locale); CV's separate three-group selection (32 entries); `data/skills.ts` is legacy with no code import consumer found in the 2026-12-25 scan |
| Labs | `data/labs-directory.ts`, `data/labs-directory.en.ts` | Active 17-record bilingual directory; `data/labs.ts` contains five legacy records with no code import consumer found in the 2026-12-25 scan; preserve pending owner disposition |
| SEO helpers | `lib/seo.ts`, `lib/structured-data.ts` | Locale alternates and project/credential JSON-LD helpers |
| Sitemap/robots | `app/sitemap.ts`, `app/robots.ts` | Sitemap currently composes static pages, project pages and credential pages |
| AI discovery | `app/llms.txt/route.ts` | Text route contains public route inventory and disclosure guidance |
| Contact/OAuth | `app/api/auth/*`, `app/api/contact/route.ts`, `lib/google-auth.ts` | Public OAuth and authenticated contact flow; requires security/privacy review |
| Security | `middleware.ts`, `next.config.ts`, `scripts/security-smoke.mjs` | CSP and security headers exist; verify deployed behavior and exceptions |

### 2.4 CI and verification baseline

- The `build.yml` workflow installs dependencies and runs `npm run build`.
- The `portfolio-ci.yml` workflow runs `npm run typecheck`, `npm run build`, and `scripts/security-smoke.mjs` against a started Next.js server.
- The `security.yml` workflow runs `npm audit --audit-level=high` and Gitleaks.
- Both `build.yml` and `portfolio-ci.yml` define build-related CI for pull requests to `portfolio`; workflow consolidation should be considered only after trigger/coverage comparison.
- The package scripts do not currently expose dedicated `lint` or `test` commands.
- No root lockfile was found; the workflows currently use `npm install`, not `npm ci`.
- On PR #47's head commit, GitHub check runs reported success for: build, validate, Dependency vulnerability audit, Git history and working-tree secret scan, and Vercel Preview Comments.
- The same commit's Vercel status showed the `arfat` public-site Preview as READY. The separate `dipep-admin` Preview failed because its configured Root Directory `apps/admin` does not exist in this branch. This is outside the current public-site scope.

### 2.5 Security and privacy surfaces identified by code inspection

- `middleware.ts` builds a production CSP with a nonce and explicit third-party origins (Credly); static/API paths are excluded from locale middleware matching.
- `next.config.ts` configures HSTS, nosniff, frame denial, Referrer-Policy and Permissions-Policy.
- Google OAuth routes use state, nonce and PKCE verifier cookies; callback validates state and ID token before setting a session.
- Contact POST requires same-origin validation and an authenticated session, validates fields, applies account/IP/global rate limits, and forwards to Formspree. An audit event is attempted through Redis.
- The contact page offers direct contact channels in addition to the Google-authenticated form.
- Whether Google login is necessary for the public contact experience remains an explicit product/privacy decision; do not remove or expand it before that decision.
- This is code inspection only. It is not a penetration test, ASVS verification, or proof of production configuration.

### 2.6 Baseline unknowns — do not infer

The following remain unmeasured or unverified in this record:

- Production deployment SHA and exact deployment serving the production domain.
- Production Lighthouse/PSI and CrUX field metrics.
- LCP, INP, CLS and route-level performance distribution.
- Full route-by-route status, language parity, link integrity and visual regressions on mobile/tablet/desktop.
- Manual WCAG 2.2 AA keyboard and assistive-technology review.
- Deployed response-header/CSP behavior across representative routes and APIs.
- Whether every project/credential/lab record has complete, owner-approved provenance.
- Whether sitemap coverage matches all intended public routes, including AEGIS-TITAN detail routes.
- Whether any duplicate/unused content sources are safe to consolidate.

---

## 3. Stage 0 work packages and PR sequence

### S0-01 — Route, component, data and dependency inventory
**Status:** Source inventory started; browser verification pending.  
**Files:** Documentation only initially; evidence sources include `app/**`, `components/**`, `data/**`, `lib/**`, `middleware.ts`, `app/sitemap.ts`.  
**Impact:** No runtime impact.  
**Acceptance:** Complete route matrix for AR/EN; route-to-page-to-component-to-data map; identify shared vs duplicated components; identify external origins and media sources; mark each finding as code-inspected or browser-verified.  
**Rollback:** Revert documentation-only PR.

### S0-02 — Quality baseline and risk register
**Status:** Partial baseline captured above; live measurements pending.  
**Files:** Documentation; no production changes.  
**Impact:** No runtime impact.  
**Acceptance:** Capture build/typecheck/smoke/secret/dependency check results; run a controlled browser route matrix; record measured performance separately from code inspection; classify each issue by severity, impact, reproduction, evidence and owner.  
**Blocker:** Production domain/deployment mapping and Lighthouse runs require access to the relevant Vercel deployment context and a consistent browser measurement environment.

### S0-03 — Public security/privacy control matrix
**Status:** Surface inventory started; control verification pending.  
**Files:** Documentation initially; later code tasks only after review.  
**Impact:** No runtime impact for the assessment.  
**Acceptance:** Map applicable OWASP ASVS 5.0.0 controls to public routes/APIs; document evidence and exclusions; review OAuth/session/cookies, contact abuse controls, CSP, third-party origins, redirects and external links; record decision on contact Google sign-in; define public disclosure boundaries.  
**Rollback:** Documentation-only revert; no control changes in this task.

### S0-04 — Public content contracts and source-of-truth map
**Status:** Source map started; contract design pending.  
**Files:** Documentation first; possible later bounded changes in `data/**` and `lib/**`.  
**Impact:** Contract changes can affect projects, credentials, labs, sitemap and detail pages. Do not edit data types until all consumers are mapped.  
**Acceptance:** Define only existing public content families; stable IDs/slugs; AR/EN required fields; optional fields; status/visibility semantics; asset references; attribution; compatibility and URL preservation. Map `labs.ts` and `labs-directory.ts` before any consolidation.  
**Exclusions:** No database schema, CMS API, CRUD, migration or speculative entities.

### S0-05 — CMS migration and lock-in exit contract
**Status:** Not yet drafted.  
**Files:** Documentation only.  
**Impact:** No runtime impact.  
**Acceptance:** Specify how current static TypeScript data maps to a future provider-neutral content contract; versioning and adapter boundaries; export format; stable public URLs; media portability; rollback to static source; no Neon dependency in public runtime during this stage.

### S0-06 — CI/CD guardrail design
**Status:** Existing workflows inspected; improvement backlog pending.  
**Files:** Initially `.github/workflows/**`, `package.json`, and test scripts only after impact review.  
**Impact:** CI runtime/cost and PR merge feedback; no production runtime impact.  
**Acceptance:** One unambiguous validation path for typecheck/build/security smoke; dependency installation reproducibility; route/link/metadata/schema checks where deterministic; no production secrets or external writes; documented manual checks. Avoid duplicating existing checks.

### Stage 0 exit gate
Do not declare Stage 0 complete until S0-01 through S0-06 have reviewed evidence, explicit limitations, and approved Stage 1 acceptance criteria. Performance targets remain goals, not measured results.

---

## 4. Stage 1 work packages and bounded implementation candidates

The following are implementation candidates, not permission to rewrite architecture broadly. Each requires a fresh change-impact analysis immediately before coding.

### S1-01 — Shared shell and navigation integrity
**Likely files:** `components/SiteHeader.tsx`, `components/SiteFooter.tsx`, `app/layout.tsx`, `components/LanguageStyles.css`, targeted global styles.  
**Risk:** Locale middleware, active-link matching, prefetch, responsive nav and accessibility regressions.  
**Parallelism:** Exclusive ownership of shared shell files; no other parallel task may edit these files.  
**Acceptance:** AR/EN navigation parity; correct current-page semantics; keyboard/touch usability; no horizontal overflow at agreed breakpoints; locale switch preserves route where equivalent; no redirect/rewrite loops.

### S1-02 — Content source-of-truth and contracts
**Likely files:** `data/projects.ts`, `data/credentials.ts`, `data/skills.ts`, `data/labs.ts`, `data/labs-directory.ts`, selected `lib/**`.  
**Risk:** High blast radius due to page, detail, sitemap and JSON-LD consumers.  
**Parallelism:** One contract owner; content consumers may review but must not independently change shared types.  
**Acceptance:** Every public content family has one documented authoritative source; no content is deleted or merged without proof; existing URLs/slugs remain stable; bilingual fields remain complete.

### S1-03 — Provenance and attribution ledger
**Likely files:** New documentation under `docs/dipep/`; optionally typed internal metadata only after contract approval.  
**Risk:** Public factual claims and private/internal evidence leakage.  
**Parallelism:** Can proceed in parallel with S1-01 if it remains documentation-only and uses no shared source files.  
**Acceptance:** Claims about ownership, role, issuer, date, status, institution and project maturity map to an owner-provided fact or evidence source; internal evidence locations are not rendered publicly; uncertain claims are flagged for owner review, not silently rewritten.

### S1-04 — SEO and machine-discovery reconciliation
**Likely files:** `app/layout.tsx`, route `page.tsx` metadata, `lib/seo.ts`, `lib/structured-data.ts`, `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt/route.ts`.  
**Risk:** Canonical/hreflang conflicts, locale cookie variance, URL changes and structured-data mismatch.  
**Parallelism:** Separate from S1-01 only after metadata ownership is agreed; avoid simultaneous edits to `app/layout.tsx`.  
**Acceptance:** Page-specific canonical, hreflang and OG values match actual rendered locale and URL; sitemap contains only valid intended canonical pages; JSON-LD describes visible page content; `llms.txt` route inventory matches the public route map.

### S1-05 — Architecture decisions and maintainability
**Likely files:** New ADRs under `docs/dipep/adr/`; implementation files only if a specific high-value seam is proven.  
**Risk:** Over-abstraction and unnecessary rewrites.  
**Parallelism:** Documentation can run alongside S1-03.  
**Acceptance:** Consequential decisions have short ADRs with context, options, decision, consequences and rollback; no speculative CMS or database abstraction is introduced.

### Stage 1 exit gate
Shared shell, content sources/contracts, provenance rules, SEO and structured data must be reviewed across both locales. No critical regression may remain. Stage 2 begins only after Stage 1 evidence and route-level acceptance plans are accepted.

---

## 5. Parallel team ownership and conflict controls

| Workstream | Primary responsibility | File ownership boundary |
|---|---|---|
| Architecture & route inventory | Map dependencies and contracts | Documentation until approved |
| UI shell / navigation | Locale and shared-shell integrity | `SiteHeader`, `SiteFooter`, layout and related styles exclusively |
| Security & privacy | ASVS subset, OAuth/contact/CSP review | Security assessment docs; no security code changes without separate task |
| Content integrity | Data source and bilingual contract review | `data/**` exclusively when implementation is approved |
| SEO & discovery | Metadata, sitemap, JSON-LD, llms | SEO files and route metadata with explicit ownership |
| QA / DevOps | CI, route checks, browser and performance evidence | Workflow/test files exclusively |

Rules:
1. No two parallel tasks may edit the same file.
2. Shared contracts are agreed before consumers are changed.
3. Every PR lists owned files and prohibited overlap.
4. Cross-locale behavior is a required acceptance dimension.
5. Each completed unit receives focused tests; full integration/regression occurs at the Stage 3 gate.
6. A successful build is not proof of visual, accessibility, security or production correctness.

## 6. Immediate next actions

1. Complete S0-01 route-to-component-to-data mapping from the recursive tree and verify public route behavior in the Preview.
2. Complete S0-02 reproducible baseline, including current production deployment identity and three controlled Lighthouse runs on the priority pages.
3. Complete S0-03 control matrix and owner decision record for Google sign-in on Contact.
4. Draft S0-04 and S0-05 contracts from existing data, without changing runtime sources.
5. Review workflow overlap and dependency reproducibility before proposing CI changes.
6. Submit Stage 0 evidence for review before starting Stage 1 code changes.

---

## 7. Evidence discipline

Use these labels consistently:

- **Code-inspected:** Source was read; behavior not executed.
- **CI-verified:** A named automated check passed on a specified commit.
- **Preview-verified:** A specified Preview URL and route were tested.
- **Production-verified:** The actual production domain and serving deployment were identified and tested.
- **Measured:** A metric was collected with reproducible conditions.
- **Owner-approved:** The owner explicitly accepted the decision or deliverable.

Never substitute one label for another.


## 8. Current working-branch reconciliation and next bounded unit — 2026-12-25

This amendment supersedes the older Immediate next actions list in Section 6 where it describes work already source-inspected or where it assumes Stage 0/1 can be accepted without current evidence. The original baseline snapshot remains historical and must not be silently rewritten.

### Source-review work now recorded

The closure register records source-level work on shared shell/navigation, home and profile surfaces, contact source parity, project/skills/credential/labs directory interactions, keyboard-focus treatments, credential detail navigation, localized metadata and machine-discovery route sources. Treat these as Code-inspected only. No current-cycle CI-verified, Preview-verified, Production-verified or measured result is asserted.

### Next bounded unit: legacy-reference closure

- Objective: completed source import scan for data/skills.ts and data/labs.ts across the current tracked integration tree; establish the observed active sources and preserve legacy content pending owner disposition.
- Scope: repository-wide static and dynamic import/reference scan across application routes, components, tests, scripts, config, build tooling and generated code.
- Prohibited: deleting, renaming, merging or migrating either legacy file; changing skill/lab records; changing CV's curated skill groups; changing public route behavior.
- Parallelism: one owner for the reference scan and source inventory; no concurrent edits to data/** or CV source during this unit.
- Acceptance: every reference is classified; active and legacy consumers are listed; unique legacy content is compared against current sources; unresolved dynamic or indirect references are called out; source inventory and closure register are updated with exact evidence.
- Rollback: documentation-only changes can be reverted independently; application source remains untouched.
- Validation: source scan and reread only. Runtime tests remain paused.

### Subsequent units

1. CV skill crosswalk: map the three curated CV groups against the 44 bilingual directory entries; preserve editorial selection and qualitative level wording.
2. Claim provenance and media inventory: projects, credentials, labs, research, EduNivora, Home, About and CV; owner decisions remain separate.
3. S0-05 contract reconciliation: align the conceptual CMS family model and exit contract with the confirmed source map; retain draft status until owner review.
4. S0-06 CI/runtime reproducibility review: inspect workflow triggers, Node versions, install/lockfile behavior and duplicate checks; propose changes, do not implement until approved.
5. Stage 0/1 exit review: close only when all gate evidence and owner acceptance exist.
6. After the validation pause is lifted: execute the consolidated runtime/Stage 3 verification plan, then request release approval.

### Current status

- Stage 0: Open.
- Stage 1: Open.
- Stage 2: Not formally started as a stage; selected source-level experience refinements have been recorded but do not constitute Stage 2 acceptance.
- Stage 3: Pending.
- Admin/CMS/database implementation: Not started; out of scope.
- Production branch portfolio: no changes authorized or made by this amendment.


## 9. Legacy-source scan and CV crosswalk — completion record, 2026-12-25

**Completed at source-inspection level:** recursive tree scan of 188 tracked entries, including all 69 TypeScript/JavaScript source files, plus textual config/documentation references. No code import consumer was found for `data/skills.ts` or `data/labs.ts`. Active imports are Skills → `data/skills-directory.ts`; Labs → `data/labs-directory.ts`; English Labs additionally → `data/labs-directory.en.ts`. CV skills are declared inline in `app/cv/page.tsx`.

**Comparison results:** Skills directory has 44 entries per locale in seven matching domains; CV has 32 entries in three curated groups (24 exact-name matches and eight labels requiring editorial crosswalk review); legacy skills has 81 entries across four groups (18 exact-name overlaps with the English directory and 63 non-exact labels); legacy labs has five compact records compared with 17 active stable lab IDs. Similar topic names are not treated as equivalent records.

**Disposition:** no file or record was deleted, merged, renamed or migrated. Owner review remains required for the CV's eight non-identical labels and both legacy files. This unit did not run build, tests, browser, CI or Preview checks.

### Next bounded unit: claim provenance and media inventory

- Map factual public claims to their authoritative source/evidence across projects, credentials, skills, labs, research, EduNivora, Home, About and CV.
- Inventory media origin, attribution/licence, locale-specific alt text, checksum and public/internal visibility.
- Keep owner decisions separate from source-inspected facts; do not edit factual claims or media without approval.
- Reconcile the CMS content model and lock-in exit contract only after the accepted source map and owner decisions are available.


## 10. Claim provenance and media inventory — source-inspection unit, 2026-12-25

**Completed source/documentation work:**
- Re-read the current claim provenance ledger and canonical source families for projects, credentials, research, EduNivora, Home, About and CV.
- Recorded the owner-attribution rule: the owner's stated authorship and contribution remain the public attribution; evidence inventory is not an authorship challenge.
- Clarified that “pending owner review” means an editorial, disclosure, date, status or release decision is open; it does not question the owner's identity, honesty, or authorship.
- Created `docs/dipep/PUBLIC-MEDIA-ASSET-INVENTORY.md` from the recursive tracked tree, including public profile images, project photography, project artwork, professional credential previews, SHIRAA workshop certificates, and repository-only duplicate staging copies.
- Captured repository paths, byte sizes and Git blob IDs. Git blob IDs are explicitly not raw-file SHA-256 checksums.
- Preserved the existing Unsplash source note and distinguished illustrative editorial project photography from actual product screenshots.

**Not changed:** no project, skill, lab, research, credential, academic, institutional or profile claim; no status; no image; no alt text; no public page; no application source; no production configuration.

**Open follow-up work:**
1. Map the nine timestamp-named professional credential preview images to their exact credential slugs from canonical records and actual consumers.
2. Inspect all AR/EN image consumers and record rendered alt text, decorative semantics, captions and responsive treatment.
3. Record exact source-page/creator/licence/permission data for assets where the repository does not already preserve it.
4. Compute raw SHA-256 values from the actual bytes in a byte-capable environment.
5. Ask the owner only for concrete decisions that cannot be established from source; do not downgrade or remove existing content while waiting.

**Validation:** repository tree/source inspection and documentation writes only. No build, tests, browser, CI, Preview, production verification, image-byte checksum, or runtime accessibility check was performed.

**Next bounded unit:** credential-media mapping and bilingual image-consumer/alt-text matrix, followed by source/rights metadata completion. Keep all assets and public copy unchanged.

### Subtask update — credential media mapping and bilingual alt-text source pass, 2026-12-25

- Mapped all nine professional credential preview image paths to their canonical credential slugs using `data/credentials.ts`.
- Inspected bilingual image alternatives for the credential directory, credential detail, SHIRAA workshop gallery, Home portrait, About portrait and EduNivora co-founder portraits.
- Recorded project-card photography as decorative in the inspected project-row wrappers (`alt=""` inside `aria-hidden="true"`), and project artwork as decorative background usage.
- Recorded the standalone CertificatePreview helper's Arabic-only alt string; route usage remains to be confirmed before any edit.
- Updated `PUBLIC-MEDIA-ASSET-INVENTORY.md` with the exact source mappings and strings.

**No public content, asset, alt attribute or application source was changed.** Source inspection only; rendered screen-reader output and responsive behavior remain unverified.

**Next bounded unit:** complete source/creator/licence/permission metadata for the media families, compute raw SHA-256 in a byte-capable environment, and confirm whether the standalone preview helper is used. No media replacement or deletion.

### Subtask update — project-by-project attribution map, 2026-12-25

Mapped all nine current `data/projects.ts` records to their stated owner contribution, lifecycle wording, and repository/source pointer where present in the record. The ledger explicitly preserves the owner's individual authorship/contribution statements, including for projects without a public repository URL. AEGIS-TITAN retains its public high-level individual-leadership attribution while private implementation details remain restricted.

No project record, public description, contribution statement, lifecycle status, repository link or application source was changed. The mapping is documentation/source inspection only.

**Next:** continue claim-family mapping for credentials, skills, labs, research, EduNivora, Home, About and CV; then complete rights metadata and raw media checksums.

## 11. Adjacent governed workstream — project showcase documentation (2026-12-25)

> This is a separately tracked DIPEP documentation workstream. It is not a Stage 0/1 closure claim and does not authorize public-page implementation, merge, or release.

### Task: AEGIS-TITAN visual-only showcase documentation

- **Task ID:** DIPEP-SHOWCASE-AEGIS-001
- **Objective:** prepare a public-safe, non-technical visual showcase specification and asset governance record, without inspecting or using any internal AEGIS-TITAN project material.
- **Tracking PR:** [#62](https://github.com/arfat-alkamly/arfat-alkamly-portfolio/pull/62)
- **Working branch:** `docs/projects-documentation-plan-2026-12`
- **Target branch:** `integration/dipep-public-site-2026-12`
- **Primary document:** `docs/dipep/AEGIS-TITAN-VISUAL-SHOWCASE.md`
- **Parent plan:** `docs/dipep/PROJECTS_DOCUMENTATION_AND_SHOWCASE_PLAN.md`
- **Current state:** Documentation expanded and committed; PR remains open and unmerged. Latest verified head at this record: `1ca4baf3d1d936626968ef93413d86a7d54e167a` (PR #62; four documentation files; includes project catalog, component map and README/default-branch reconciliation).
- **Completed:** bilingual content framework with owner-input placeholders; visual-only disclosure boundary; page sequence and presentation rules; responsive/accessibility requirements; six-item visual asset register; asset metadata and delivery requirements; creative, disclosure, identity and publication review gates.
- **Pending owner input:** approved non-technical Arabic/English description and public attribution wording.
- **Pending asset work:** review the existing hero preview; create/review remaining independent [Concept] artwork; portrait work must preserve the owner's exact original identity and requires explicit identity-fidelity review.
- **Not done:** no image asset has been committed; no AEGIS-TITAN internal material or repository was inspected or used; no showcase page or application code was implemented; no merge, deployment or production change occurred.
- **Acceptance:** owner approves public wording and attribution; every final asset is reviewed and classified [Concept]; all manifest fields and disclosure checks are complete; implementation is separately authorized; PR is reviewed and merged only with explicit approval.
- **Parallelism / isolation:** keep this work on its documentation branch/PR. Do not mix it into Stage 0/1 application tasks or access the AEGIS-TITAN repository. The visual-only restriction overrides generic project-documentation instructions.
- **Rollback:** revert the documentation PR/commit only; no application or production rollback is involved.
- **Validation evidence:** GitHub file reread and PR changed-file listing only. No application build, tests, browser, preview, CI, or production validation is claimed.

**Tracking rule:** carry this task in the central DIPEP backlog as a separate governed workstream until owner wording, visual assets, and approval gates are complete. Do not mark it as publicly implemented or accepted merely because its documentation is complete.
## 12. Project portfolio and showcase component documentation — 2026-12-25

> Separate documentation deliverable under the project-showcase workstream. This is not a Stage 0/1 exit claim and does not authorize application changes or release.

- **Task ID:** DIPEP-PROJECTS-COMPONENTS-001
- **Objective:** document the canonical project catalog and the source-inspected responsibilities of the bilingual project directory/detail components.
- **Tracking PR:** [#62](https://github.com/arfat-alkamly/arfat-alkamly-portfolio/pull/62)
- **Working branch:** `docs/projects-documentation-plan-2026-12`
- **Target branch:** `integration/dipep-public-site-2026-12`
- **Primary document:** `docs/dipep/PROJECTS-AND-COMPONENTS-DOCUMENTATION.md`
- **Plan amendment:** `docs/dipep/PROJECTS_DOCUMENTATION_AND_SHOWCASE_PLAN.md`
- **Sources inspected:** canonical `data/projects.ts`; project directory route entry; Arabic directory component; English directory component; project detail route entry; route/component/data dependency map; shared SEO and structured-data helper entry points.
- **Completed:** documented all nine canonical project records; preserved source labels, stages, owner contribution and declared repository links; separated eight standard project documentation records from the AEGIS-TITAN visual-only exception; mapped directory/detail route and component responsibilities, canonical data dependencies, lifecycle/filter/search/sort behavior, project artwork convention and SEO/structured-data integration; added bilingual/runtime/media/accessibility acceptance checklist.
- **Boundary:** source-level documentation only. No project content or application code was changed. No independent project repository was modified. AEGIS-TITAN internals were not inspected or used.
- **Not claimed:** no browser/runtime acceptance, build/test/CI result, media-rights completion, or completion of individual project READMEs.
- **Next:** reconcile standard project summaries against each project's public canonical README; document feature/component detail only from approved public sources; perform bilingual rendered/runtime verification in the dedicated validation phase.
- **Acceptance:** owner review of factual copy and contribution wording; exact source/README reconciliation; evidence-backed media rights/alt text; approved implementation scope; PR review and explicit merge approval.
- **Rollback:** revert documentation-only commit/PR; no application or production rollback is involved.

**Tracking rule:** retain this as a completed source-documentation unit with runtime and owner-review gates still open. Do not mark the public project pages as implemented or accepted based on documentation alone.
### Subtask update — project README and default-branch reconciliation, 2026-12-25

Compared the current canonical project records with the README and repository default-branch metadata for the four projects that declare repository URLs.

- **CryptoLab-Pro:** default-branch README aligns with the project summary and adds privacy, file-size, and educational-security limitations. Preserve those limitations in any expanded public copy.
- **Academic OS:** repository default branch is `portfolio`, while the portfolio record links to `main`; the detailed README is on `main`, and the default-branch README is title-only. The detailed README states that the SQLite database file is not encrypted.
- **CyberKey Suite Enterprise:** default-branch README title is “CryptoLab-V2”; the `main` README title matches the portfolio project identity. Canonical branch requires owner clarification.
- **Vulnerability Research Lab:** default README describes a DVWA Path Traversal report; the portfolio summary describes a KodBox SSO-flow study. A project-to-report mapping is needed before expanding public copy.

**No project README, public project record, repository URL, code, or asset was changed.** These are source discrepancies and owner-decision items, not assumed defects. AEGIS-TITAN was not accessed.

**Next:** obtain owner direction on the canonical branch for Academic OS and CyberKey Suite Enterprise, and map the Vulnerability Research Lab project summary to its intended report(s). Keep the existing public copy intact pending those decisions.
### PR validation snapshot — 2026-12-25

For PR #62 head `1ca4baf3d1d936626968ef93413d86a7d54e167a`:
- GitHub reports the PR as mergeable at the latest status read, with mergeable state `unstable`.
- Two Vercel commit statuses are failing with the exact reason **“Deployment rate limited — retry in 24 hours.”** The contexts are `Vercel – arfat` and `Vercel – dipep-admin`.
- The GitHub Checks API reports zero check runs for this commit.
- These statuses indicate a deployment rate limit, not a reported application build/test assertion. No build or test run was performed as part of this documentation task.
- Do not describe the PR as fully green. Recheck the statuses after the rate-limit window or use the repository's approved docs-only validation path before merge.




## 13. Public media integrity and rights evidence — completed source/documentation unit, 2026-12-25

**Task:** extend the public media inventory from repository-path and Git-blob identification to byte-level integrity and an explicit rights-evidence register.

**Completed on `integration/dipep-public-site-2026-12`:**
- Retrieved the exact bytes of all 29 unique tracked media assets from the GitHub Contents API (base64 representation), decoded the bytes, and computed SHA-256 for each file.
- Added a 29-entry raw SHA-256 manifest with byte counts to `docs/dipep/PUBLIC-MEDIA-ASSET-INVENTORY.md`.
- Kept raw SHA-256 values distinct from Git blob IDs; no hash is described as proof of ownership, licence, issuer authenticity, or runtime use.
- Added a source/creator/licence/permission evidence matrix for the owner portrait, EduNivora co-founder portrait, eight Unsplash project photographs, nine professional credential previews, eight SHIRAA workshop certificates, project artwork, and site icon.
- Preserved all assets and existing public content. The inventory explicitly prevents unsupported photographer credits, licence claims, issuer endorsements, or permission claims.

**Evidence:** all 29 files were fetched from the named integration branch; decoded byte lengths match the existing inventory's recorded sizes; SHA-256 values are recorded per exact repository path in the inventory. The inventory update commit is `034e41b79fb4f6d32fa7331f1381c645c28ed23e`.

**Not completed / not claimed:**
- Per-photo Unsplash creator/page/licence evidence is still not recorded.
- Owner/co-founder portrait original-source and permission records remain to be confirmed.
- Credential and SHIRAA certificate acquisition/issuer display conditions remain evidence items.
- Project artwork and site icon creator/source/licence remain unrecorded.
- No browser rendering, accessibility, build, tests, CI, Preview, production or deployment verification was performed.

**Next bounded unit:** finish claim-family provenance mapping for credentials, skills, labs, research, EduNivora, Home, About and CV, using canonical source records and exact public evidence. Keep rights/permission questions separate from factual authorship and do not change public claims while evidence is incomplete.

**Rollback:** documentation-only revert of the inventory/backlog commits. No application, asset or production rollback is required.


## 14. Public claim provenance map — source-inspection unit, 2026-12-25

**Task:** establish a canonical source-to-surface map for the public factual content families and preserve the evidence class of each claim.

**Completed:**
- Created `docs/dipep/PUBLIC-CLAIM-PROVENANCE-REGISTER.md`.
- Mapped canonical source families and bilingual consumers for standard projects, credentials/workshops, skills, CV skill selection, labs, research proposals, EduNivora, Home, About and CV.
- Recorded the distinctions between owner-declared skills, curated CV selections, lab pathways/expected outputs, research proposals/expected outcomes, third-party credential verification links, and institutional/public partnership statements.
- Preserved the eight-label CV skill crosswalk as an editorial decision; did not rewrite the CV or skills directory.
- Recorded the 13 research proposals as personal research concepts with proposed methods and expected outcomes; personal-program status is not represented as university or publication approval.
- Preserved EduNivora repository visibility distinctions and separated the public equal-partnership statement from any unrecorded legal/equity claim.
- Kept AEGIS-TITAN excluded from internal source inspection and technical provenance work under its separate visual-only boundary.

**Source evidence inspected:** `data/credentials.ts`, `data/skills-directory.ts`, `data/labs-directory.ts`, `data/labs-directory.en.ts`, `data/research-proposals.ts`, `app/research/page.tsx`, `app/research/ResearchPageEnglish.tsx`, `app/organizations/edunivora/page.tsx`, `app/skills/page.tsx`, `app/labs/page.tsx`, `app/credentials/page.tsx`, `app/about/page.tsx`, bilingual About components, Home components, and `app/cv/page.tsx`. Standard project catalog references remain in the existing project documentation; AEGIS-TITAN internals were not used.

**Not changed:** no application source, public copy, data record, project status, skill level, lab status, research status, EduNivora statement, CV selection, image or deployment.

**Still open:** owner/editorial decisions for eight CV skill labels; academic/leadership evidence if expanded; external current status of credential verification links; certificate acquisition/display conditions; lab/research milestone evidence; partner-approved expansion of EduNivora claims; and the project README branch/report mismatches already recorded in the showcase plan.

**Validation:** source inspection and documentation only. No build, tests, CI, browser, Preview, production or accessibility verification was performed.

**Next bounded unit:** assemble the owner-decision and authoritative-evidence matrix for the open items, then proceed to the planned bilingual rendered validation only after the validation pause is lifted.


### Integrity-manifest verification note — 2026-12-25

The SHA-256 implementation used for the 29-file manifest was checked against the standard SHA-256 test vector for the byte string `abc` (expected digest `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`). The final manifest was reread after correction and is stored in commit `034e41b79fb4f6d32fa7331f1381c645c28ed23e`. All 29 recorded byte counts match the inventory baseline. This confirms the hash calculation path and exact-byte manifest; it does not establish asset rights or external authenticity.


## 15. Master-plan reconciliation — 2026-12-25

Updated `docs/dipep/PUBLIC-WEBSITE-ENGINEERING-EXCELLENCE-PLAN.md` with Section 14 to supersede historical follow-up statements now completed:
- Raw SHA-256 manifest for all 29 unique media assets and its test-vector verification.
- Rights-evidence matrix and the remaining external permission/licence gaps.
- Canonical source-to-surface claim provenance map for the public content families.
- Current Stage 0/1 status, explicit validation limits, AEGIS-TITAN visual-only boundary, and next bounded unit.

**Plan update commit:** `cf40c2879b2d75e3b2a7352728e7d4928bb35fbd`.

This is documentation reconciliation only. It does not close Stage 0/1, start Admin/CMS/database work, authorize application changes, or approve production merge/deployment.
