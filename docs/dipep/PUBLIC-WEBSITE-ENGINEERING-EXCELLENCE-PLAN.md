# DIPEP — Public Website Engineering Excellence Program

**Status:** Approved strategic direction — execution plan documentation  
**Scope:** Public Website only  
**Execution order:** Public Website → Admin & CMS → Full Integration  
**Target repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Production branch:** `portfolio`  
**Hosting:** Vercel  
**Plan version:** 4-stage consolidated plan — December 2026

---

## 1. Executive decision

The Public Website is the sole implementation priority in this program. The website must be completed, reviewed, and accepted before implementation of the Admin Platform or CMS begins.

The future Admin/CMS is deliberately out of scope for this execution cycle. The public website must nevertheless preserve a clean migration path through documented data contracts, content-source boundaries, and repository/adapter interfaces where justified by the current codebase. This is preparation for future integration, not permission to build CMS functionality now.

The four-stage program below replaces the earlier six-phase proposal as the execution structure for the **Public Website Engineering Excellence Program**. It does not erase historical DIPEP decisions, accepted evidence, or audit records.

### Non-negotiable governance

- No production-branch changes, production deployment, alias promotion, DNS changes, Vercel project-setting changes, environment-variable changes, Neon writes, or database migrations without explicit owner approval.
- All implementation work proceeds on isolated branches and reviewed pull requests.
- No merge into `portfolio` without explicit owner approval.
- Preserve historical audit reports and decision records. Add dated amendments rather than rewriting historical evidence.
- Never claim a task is implemented, tested, merged, deployed, or accepted unless the corresponding evidence exists.
- Run change-impact analysis before each change: affected files and routes, dependencies, cross-language parity, security/performance/accessibility effects, rollback path, and validation plan.
- Do not introduce Admin/CMS screens, CRUD, authentication workflows, or database-backed public content in this program unless separately approved as a public-site requirement.

## 2. Program outcome

Deliver a complete, stable, secure, accessible, performant, bilingual public identity platform that accurately presents the owner's professional, academic, cybersecurity, software, research, project, credential, skills, laboratory, and institutional content.

The result must be:
- Complete across the agreed public routes and content areas.
- Consistent in Arabic (RTL) and English (LTR).
- Responsive across mobile, tablet, and desktop.
- Search-engine and machine-discovery ready.
- Secure by design and privacy-conscious.
- Maintainable, testable, and extensible.
- Prepared for a later Admin/CMS without implementing that system now.

## 3. Four-stage execution model

## Stage 0 — Baseline, Contracts & Guardrails

**Purpose:** Establish a trustworthy current-state baseline and the technical/product guardrails required for safe execution.

### Work packages

**S0.1 — Repository and public-surface inventory**
- Record the exact base commit and current branch state.
- Inventory public routes, localized route pairs, shared components, data sources, assets, external links, metadata, and runtime/API surfaces.
- Map page-to-component and component-to-data dependencies.
- Identify duplicate implementations, dead paths, missing routes, and fragile coupling.
- Reuse prior verified evidence; re-run only checks whose evidence is stale, incomplete, or affected by subsequent changes.

**S0.2 — Baseline quality and risk register**
- Capture build/typecheck/lint/test status using the scripts that actually exist.
- Establish current route, metadata, accessibility, responsive, security-header, and performance baselines.
- Separate code-inspection findings from browser-observed findings and measured runtime results.
- Record severity, impact, reproduction evidence, owner, dependencies, and proposed treatment for each issue.
- Do not infer performance or security defects from screenshots alone.

**S0.3 — Public-site security and privacy guardrails**
- Define the applicable subset of OWASP ASVS 5.0.0 for this public Next.js application.
- Inventory public API routes, Google sign-in behavior, contact flows, third-party origins, cookies, CSP, response headers, and external-link behavior.
- Decide whether Google sign-in on the contact page has a necessary public-site purpose; document the decision before changing it.
- Define privacy and responsible-disclosure boundaries; do not publish private operational details, secrets, or unsupported security claims.

**S0.4 — Data contracts and CMS migration/exit contract**
- Document the current authoritative source for each public content family.
- Define versioned public content contracts for only the fields the website actually needs.
- Define locale, stable identifiers/slugs, relationships, optionality, asset references, and public visibility semantics.
- Define repository/adapter boundaries only where they reduce current coupling and are supported by the existing architecture.
- Document a future CMS migration path and lock-in exit criteria, including how current local/static content can be migrated without changing public URLs or presentation contracts.
- Do not create database schemas, migrations, CMS APIs, admin CRUD, or speculative content entities in this stage.

**S0.5 — CI/CD guardrails**
- Verify existing CI workflows and their actual triggers.
- Add or plan only proportionate checks for build/type correctness, route/link integrity, metadata/schema validity, and security regressions.
- Ensure checks do not depend on production secrets or mutate external services.
- Record what is automated and what still requires browser/manual verification.

### Stage 0 exit gate

Stage 0 is complete only when:
1. The public route/component/data inventory is reviewed.
2. The baseline and risk register have evidence and clear limitations.
3. Applicable security/privacy guardrails are documented.
4. Public content contracts and CMS migration/exit contract are reviewed.
5. CI guardrails are verified or have an approved implementation backlog.
6. Every Stage 1 task has a bounded scope, impact analysis, dependencies, and acceptance criteria.

**Historical-stage distinction:** The Stage 0 label in this public-website program is a new program-stage label. It does not reopen or invalidate the previously accepted historical DIPEP Phase 0 baseline. Existing verified evidence must be reused where still applicable; any refreshed baseline is additive and must be identified as such.

## Stage 1 — Core Architecture & Content Integrity

**Purpose:** Establish coherent architecture and trustworthy content foundations before broad experience and hardening work.

### Work packages

**S1.1 — Shared shell and navigation integrity**
- Review and consolidate header/navigation behavior across Arabic and English routes.
- Remove duplication only where behavior and visual parity can be preserved.
- Use logical CSS properties and direction-aware interaction behavior.
- Preserve route semantics, locale switching, keyboard support, and responsive behavior.

**S1.2 — Content architecture and source-of-truth integrity**
- Map each public content family to its authoritative source.
- Introduce or refine shared content contracts only where supported by actual content and usage.
- Avoid parallel sources of truth and duplicated records.
- Preserve stable public slugs and existing URLs unless an approved redirect plan exists.

**S1.3 — Provenance & Attribution Ledger**
- Define a traceable record for claims about projects, credentials, roles, institutions, dates, ownership, and status.
- Distinguish owner-provided facts, repository evidence, issuer evidence, and externally sourced claims.
- Record attribution and evidence location for claims that need verification.
- Define public-safe disclosure rules; internal provenance must not expose private data.
- Do not invent project maturity, certification status, institutional legal status, metrics, or endorsements.

**S1.4 — SEO and machine-discovery foundation**
- Validate canonical URLs, Open Graph, Twitter metadata, hreflang, language alternates, JSON-LD, sitemap, robots, and `llms.txt`.
- Ensure metadata is page-specific and language-correct.
- Validate structured data against the actual rendered page and content source.
- Preserve established URL behavior and prevent duplicate or conflicting canonical declarations.

**S1.5 — Architecture and maintainability**
- Identify high-value shared abstractions and avoid speculative rewrites.
- Reduce unsafe coupling between content, layout, and route-specific presentation.
- Document architecture decisions (ADRs) for consequential changes.
- Preserve Next.js/Vercel compatibility and existing working configuration.

### Stage 1 exit gate

Stage 1 is complete only when:
1. Shared navigation and shell behavior are consistent across locales.
2. Public content sources and contracts are documented and internally consistent.
3. Provenance/attribution rules are applied to in-scope factual content.
4. SEO and structured-data checks pass for the agreed public routes.
5. Architectural changes have ADRs where warranted and no unresolved critical regressions.
6. Stage 2 work packages have route-level scope, dependencies, design acceptance criteria, and test plans.

## Stage 2 — Experience, Hardening & Parallel Tracks

**Purpose:** Deliver the complete user experience and apply security, accessibility, performance, privacy, and operational hardening through coordinated parallel workstreams.

### Work packages

**S2.1 — Home-page hierarchy and content density**
- Review repeated content and redundant sections.
- Improve hierarchy and reduce unnecessary vertical length without hiding important identity or evidence.
- Use progressive disclosure, tabs, pagination, or collapsed sections only where they improve comprehension and remain accessible.
- Do not remove meaningful content merely to shorten the page.

**S2.2 — Skills, credentials, and long-list experience**
- Improve browsing, grouping, search, filtering, and default density where justified.
- Ensure keyboard and screen-reader operation, clear expanded/collapsed states, and mobile usability.
- Preserve discoverability and indexability of important content.

**S2.3 — Project detail system**
- Establish a consistent project-detail template for projects such as AEGIS-TITAN and AcademicOS.
- Provide clear internal section navigation and information hierarchy.
- Use progressive disclosure for deep technical detail on small screens without making essential content inaccessible or invisible to search.
- Preserve project-specific factual distinctions and avoid implying unimplemented capabilities.

**S2.4 — Institutions and nested content**
- Align institutional/subsection cards (including EduNivora) with the design system.
- Remove only confirmed duplicate presentation entries; do not erase legitimate relationships or distinct projects.
- Ensure organization pages and project relationships remain accurate in both languages.

**S2.5 — Responsive and visual system**
- Validate actual mobile, tablet, and desktop breakpoints.
- Address overflow, navigation discoverability, typography, spacing, image behavior, touch targets, and layout shifts.
- Maintain consistent tokens and component behavior across public sections.

**S2.6 — Accessibility**
- Target WCAG 2.2 AA.
- Verify keyboard operation, visible focus, semantics, labels, contrast, dialogs, tabs, accordions, reduced motion, reading order, and RTL/LTR behavior.
- Combine automated checks with manual keyboard and assistive-technology review where available.

**S2.7 — Security hardening and anti-spoofing**
- Apply the agreed ASVS subset to public routes and APIs.
- Review CSP, security headers, cookies, same-origin protections, input handling, external links, redirect behavior, and third-party dependencies.
- Implement Anti-Spoofing & Link Integrity rules: trusted destination mapping, safe external-link attributes, clear external-domain presentation where useful, and prevention of misleading identity/issuer links.
- Do not add security controls that break required public functionality; validate compatibility.

**S2.8 — Performance**
- Measure before optimizing.
- Target Core Web Vitals: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- Target Lighthouse Performance ≥ 90 under documented and repeatable test conditions.
- Optimize images, fonts, client JavaScript, rendering, caching, and third-party resources based on measured bottlenecks.
- Report device, network, browser, test method, and sample limitations.

**S2.9 — Media lifecycle and rollback**
- Inventory public images, documents, thumbnails, and downloadable assets.
- Define naming, formats, dimensions, compression, alt text, ownership/source, and replacement rules.
- Define safe asset replacement and deletion behavior.
- Maintain a rollback playbook for application and asset changes; do not delete assets still referenced by public routes.

**S2.10 — Legal, privacy, and responsible disclosure**
- Review public contact, consent, analytics, external services, privacy notices, and security-disclosure wording.
- Publish only necessary personal information and operational details.
- Ensure no private admin, internal infrastructure, secrets, or sensitive evidence becomes public.

**S2.11 — Privacy-respecting RUM and client error telemetry design**
- Decide whether real-user monitoring is necessary and proportionate.
- Minimize collection; avoid sensitive form values, credentials, full query strings, and unnecessary identifiers.
- Document retention, access, sampling, consent/legal basis where applicable, and vendor/data-region considerations.
- Implement only after the privacy review and explicit approval of the selected approach.
- Do not assume a third-party analytics vendor or enable tracking by default.

### Parallel execution model

Stage 2 may run in parallel only across isolated work packages with agreed file ownership and interface contracts. Recommended lanes:
- Experience/content presentation.
- Responsive/accessibility.
- Security/privacy.
- Performance/assets.
- SEO/metadata.
- Test automation and regression support.

Before parallel work begins, publish a task matrix listing owner/agent, branch, files or directories, shared interfaces, dependencies, integration order, and rollback strategy. Shared high-conflict files must have a single designated owner or be handled sequentially.

### Stage 2 exit gate

Stage 2 is complete only when:
1. All in-scope public routes have been reviewed in both languages.
2. Responsive and accessibility criteria pass with documented evidence.
3. Security findings are resolved or explicitly risk-accepted by the owner.
4. Performance targets are measured and reported, not merely asserted.
5. Media lifecycle and rollback procedures are documented.
6. Privacy review approves any telemetry or third-party collection.
7. No critical content-integrity, navigation, or functional regressions remain.

## Stage 3 — Integration, Telemetry & Release Sign-Off

**Purpose:** Integrate all approved work, verify the complete public website, and prepare a controlled release decision.

### Work packages

**S3.1 — Integration**
- Integrate completed work packages in dependency order.
- Resolve conflicts through reviewed changes, not by silently overwriting another lane's work.
- Re-run targeted checks after each integration boundary.

**S3.2 — Functional, visual, and regression validation**
- Test agreed routes and user journeys in Arabic and English.
- Validate real mobile, tablet, and desktop viewport classes.
- Check navigation, locale switching, project/credential detail links, contact behavior, downloads, dialogs, tabs, filters, and other interactive components.
- Run visual regression where stable baselines are available.
- Check broken links, console errors, failed network requests, and route-specific metadata.

**S3.3 — Security and privacy verification**
- Re-test the agreed ASVS controls and all previously identified security findings.
- Verify security headers and CSP on the actual Preview response.
- Verify external-link and anti-spoofing behavior.
- Confirm telemetry behavior matches the approved privacy design.

**S3.4 — RUM and client-error telemetry**
- Enable only the approved privacy-respecting implementation.
- Validate event minimization, sampling, retention, access, and error redaction.
- Provide a way to disable or roll back telemetry if it causes privacy, performance, or reliability issues.

**S3.5 — Operational handover pack**
Prepare:
- Architecture decision records.
- Final route/component/content-source inventory.
- Data contracts and CMS migration/lock-in exit contract.
- Security and privacy review summary.
- Performance and accessibility evidence.
- Known limitations and accepted risks.
- CI/test instructions and operational runbook.
- Media lifecycle and rollback playbook.
- Release checklist and recovery procedure.

**S3.6 — Release sign-off**
- Produce a concise evidence-based readiness report.
- Review the Vercel Preview and its actual rendered behavior.
- Clearly distinguish Preview verification from production verification.
- Wait for the owner's explicit approval before merge to `portfolio`, production deployment, or alias promotion.

### Stage 3 exit gate

The public website is eligible for owner acceptance only when:
1. Required functional and regression suites pass.
2. No unresolved critical or high-severity defects remain unless explicitly risk-accepted.
3. Security, accessibility, responsive, and performance evidence is available.
4. Both locales and all agreed public routes have been reviewed.
5. Operational handover and rollback materials are complete.
6. Preview verification is documented.
7. The owner has reviewed the evidence and explicitly approved the release.

Owner acceptance is a decision gate, not an automatic consequence of CI success.

## 4. Twelve engineering tracks

All twelve tracks are cross-stage responsibilities; they are not twelve independent phases.

1. **Architecture & System Integrity** — route/component/data boundaries, contracts, ADRs, integration integrity.
2. **Code Quality & Maintainability** — duplication, types, modularity, dependency hygiene, safe refactoring.
3. **Cybersecurity** — applicable ASVS controls, CSP, headers, API protections, dependency/security review.
4. **Performance** — measured Core Web Vitals, loading, rendering, images, fonts, JavaScript.
5. **SEO** — metadata, canonical, hreflang, structured data, sitemap, robots, machine discovery.
6. **Responsive Design** — mobile/tablet/desktop behavior and content density.
7. **Accessibility** — WCAG 2.2 AA, keyboard, semantics, focus, assistive technology, RTL/LTR.
8. **UI/UX** — information architecture, visual consistency, interaction design, usability.
9. **Professional Content & Identity** — accurate bilingual identity, content hierarchy, tone, factual claims.
10. **Projects, Certificates & Institutional Integrity** — source-of-truth, evidence, attribution, relationships, status accuracy.
11. **Testing & QA** — unit/component/integration/e2e, visual, route, browser, regression evidence.
12. **DevOps / CI/CD** — reproducible builds, safe checks, preview workflow, release controls, rollback.

## 5. Seven mandatory cross-cutting workstreams

These are mandatory concerns embedded into the stages above, not separate parallel projects:

1. **Provenance & Attribution Ledger** — traceable evidence and attribution for factual public claims.
2. **Anti-Spoofing & Link Integrity** — trustworthy identity, issuer, destination, and external-link handling.
3. **Legal, Privacy & Responsible Disclosure Boundaries** — safe publication and proportionate data handling.
4. **Media Lifecycle & Rollback Playbook** — controlled asset management and recovery.
5. **Privacy-Respecting RUM & Error Telemetry** — minimized, reviewed, reversible real-user monitoring.
6. **CMS Migration & Lock-in Exit Contract** — future portability without implementing CMS now.
7. **Operational Handover Pack** — documented operation, verification, known risks, and recovery.

## 6. Quality targets and evidence rules

| Area | Target / rule |
|---|---|
| Accessibility | WCAG 2.2 AA |
| Security | Applicable, documented OWASP ASVS 5.0.0 subset |
| Product quality | ISO/IEC 25010 as a quality model |
| Human-centred design | ISO 9241-210 as a design reference |
| LCP | ≤ 2.5 seconds |
| INP | ≤ 200 milliseconds |
| CLS | ≤ 0.1 |
| Lighthouse Performance | ≥ 90 target under documented conditions |
| Localization | Arabic RTL and English LTR route/interaction parity |
| SEO | Page-specific metadata and valid structured discovery |
| Release | Preview evidence + explicit owner approval |

Targets are goals, not claims of current compliance. Every result must state its test method, environment, scope, date, and limitations. Automated scans do not replace manual review; screenshots do not prove runtime behavior; CI does not prove production deployment.

## 7. Work sequencing and pull-request policy

- Stage 0 establishes the current baseline and contracts.
- Stage 1 depends on Stage 0 contracts and inventory.
- Stage 2 begins only after the Stage 1 architecture/content foundations are accepted. Independent work packages may then proceed in parallel.
- Stage 3 follows completion of the Stage 2 work packages and integrates them in controlled order.
- Tests are run at the end of each completed unit or stage, plus final integration. Targeted tests may run earlier when needed to validate a risky change; avoid unnecessary full-suite runs during unrelated work.
- Each PR must state scope, impact analysis, files/routes affected, tests performed, evidence, known limitations, rollback, and whether it changes public behavior.
- Keep PRs small and independently reviewable. Do not merge multiple unrelated workstreams merely to reduce PR count.
- The production branch remains untouched until explicit owner approval.

## 8. Immediate execution preparation: Stage 0 and Stage 1 only

The first planning deliverable is a detailed, evidence-backed task/PR breakdown for Stage 0 and Stage 1. It must include:

- Task ID and objective.
- Current-state evidence and whether the work is already complete.
- Exact files/routes/components expected to change (after inspection).
- Change-impact analysis.
- Dependencies and safe parallelization boundaries.
- Acceptance criteria and verification method.
- Proposed PR title and branch name.
- Rollback plan and risk level.

Do not create speculative implementation tasks before inspecting the current source. Do not start Stage 2 implementation while Stage 0/1 scope and exit gates remain unapproved.

## 9. Out of scope until the public website is accepted

- Admin dashboard implementation.
- CMS screens and CRUD.
- Admin authentication and authorization flows.
- Neon schema changes, migrations, or production data writes.
- Public website migration to database-backed content.
- Production deployment, Vercel settings, environment variables, DNS, and domain changes without explicit approval.

After Stage 3 owner acceptance, a separate Admin & CMS plan will be derived from the actual stable public content contracts and workflows. Full integration follows that plan.

## 10. Current status record

This document records the approved strategic direction and target execution structure. It does **not** claim that any new stage has been executed or accepted.

Previously merged public-site changes remain historical implementation evidence and must be verified against the current source before being counted toward a stage gate. In particular, PR #45 (SEO/security integration) and PR #46 (accessibility/responsive improvements) are merged into `portfolio`; their merge status does not establish completion of this program.

**Next action:** inspect the current repository and produce the detailed Stage 0 and Stage 1 task/PR plan. No application-code changes are authorized by this document alone.


## 11. Execution status amendment — 2026-12-25

This dated amendment supersedes the generic Next action wording in Section 10 for the current working cycle; it does not rewrite historical approvals or change the four-stage plan.

### Current execution state

- The active work surface is integration/dipep-public-site-2026-12; production branch portfolio remains protected and unchanged by this work.
- Source-level refinements/reviews have covered shared navigation and locale behavior, home/profile/contact surfaces, project/skills/credential/labs directory interactions, accessibility focus treatments, credential detail navigation, localized Open Graph metadata, canonical/alternate routing review, sitemap/robots/llms discovery alignment and current content-source documentation.
- These are source-inspected units, not runtime acceptance. No current-cycle Build, TypeScript, automated test, browser, Lighthouse, Preview or production verification is claimed.
- The canonical public project scope remains nine current project records. The former twelve-project figure is historical and is not a quota; no records may be fabricated or restored to satisfy it.
- Admin, CMS, CRUD, Admin authentication implementation, PostgreSQL/Neon schema, migrations and database-backed public content remain out of scope until public-site acceptance and separate authorization.

### Updated next execution sequence

Next unit — source dependency closure (documentation/source inspection only):
1. Complete a repository-wide import/reference scan for legacy data/skills.ts and data/labs.ts, including static/dynamic imports, tests, scripts and tooling.
2. Produce a CV-to-Skills-directory crosswalk that preserves the CV's intentionally curated three groups and the separate bilingual 44-entry directory; do not auto-merge or rewrite proficiency claims.
3. Update the source inventory and closure register with exact paths and evidence. Do not delete either legacy file during this unit.

Following unit — factual content and media integrity:
4. Complete claim-level provenance for project ownership/contribution/stage, credentials/issuers/dates, labs, research proposal status, EduNivora, Home, About and CV.
5. Inventory media origin, attribution/licence, locale-specific alt text, checksum and public/internal visibility.
6. Separate owner decisions from code-inspected facts; do not edit factual content without owner approval.

Following unit — Stage 0/1 contract reconciliation:
7. Reconcile the route/dependency map, quality/risk baseline, security/privacy matrix, content-source inventory, provenance ledger, CMS content model and CMS exit contract.
8. Review CI workflow overlap, Node/runtime parity and dependency reproducibility; propose bounded changes only after impact analysis.
9. Keep Stage 0 and Stage 1 open until their documented exit gates have evidence and owner acceptance.

Validation and release — only after the pause is lifted and approval is given:
10. Run the agreed build/typecheck/automated checks at the end of the completed unit/stage, then browser, responsive, keyboard/assistive-technology, metadata/discovery, contact/OAuth, security and performance verification.
11. Record exact commit, environment, route, method, result and limitation for each check; prepare Preview review and rollback evidence.
12. Request explicit owner acceptance before any merge to portfolio, production deployment or release promotion.

The sequence follows Planning → Design → Execution → Experiment/Test. It preserves the approved four stages and the twelve cross-cutting engineering tracks; it does not promote unfinished work or authorize production changes.



## 12. Execution update — legacy-source scan completed, 2026-12-25

The bounded legacy-reference unit is complete at source-inspection level for the current integration tree (188 tracked entries; 69 TypeScript/JavaScript source files). No code import consumer was found for `data/skills.ts` or `data/labs.ts`. The active bilingual directory sources and the separate CV presentation source have been recorded in the source inventory, route dependency map, CMS preparation documents and Stage 0/1 backlog.

The CV crosswalk is documented: 32 curated entries, 24 exact-name matches and eight non-identical labels for owner/editorial review. The 81-entry legacy Skills catalogue and five-record legacy Labs file remain unchanged; no migration or deletion is authorized. The active directory remains 44 skills per locale and 17 lab IDs.

**Next execution unit:** claim-level provenance and media inventory across Projects, Credentials, Skills, Labs, Research, EduNivora, Home, About and CV. This remains a source/documentation task. Owner decisions must be recorded separately; do not change factual claims or assets without approval.

This update does not close Stage 0/1, begin Stage 2 formally, or authorize CMS/database work, production merge or deployment. Runtime verification remains pending.


## 13. Execution update — owner attribution clarification and media inventory, 2026-12-25

The claim-provenance work now includes an explicit owner-attribution and status-language clarification in `PROVENANCE-AND-ATTRIBUTION-LEDGER.md`. Owner-provided authorship and contribution are preserved as the public attribution. A pending review label refers only to a specific editorial, disclosure, date, status, or release decision; it must never be phrased as doubt about who created the work or whether the owner is credible.

Created `PUBLIC-MEDIA-ASSET-INVENTORY.md` from the tracked integration tree. It records 29 unique media assets across identity/profile imagery, project-card photography, project artwork, professional credential previews, and SHIRAA workshop certificates. It also records eight repository-only SHIRAA staging copies that have identical Git blob IDs to the corresponding public assets. Repository paths, byte sizes and Git blob IDs are captured; raw SHA-256, complete per-file rights metadata, nine credential-preview mappings, and rendered AR/EN alt-text mappings remain follow-up work.

No public content, factual claim, status, image, alt text, application source, or production configuration was changed. No media was deleted or replaced. The current unit is source-inspected/documented only; no runtime, build, browser, accessibility, CI, Preview, or production verification is asserted.

**Next execution unit:** map the nine professional credential previews to their canonical credential records, inspect bilingual image consumers and alt semantics, and complete source/rights metadata without changing public content. Stage 0/1 remain open; Admin/CMS/database implementation remains out of scope.

### Media mapping follow-up — 2026-12-25

The nine professional credential preview assets are now mapped to their canonical credential slugs in `PUBLIC-MEDIA-ASSET-INVENTORY.md`. Source-level Arabic/English alternative text has been recorded for credential directory/detail views, SHIRAA workshop certificates, Home/About portraits and EduNivora co-founder portraits. Project-card photography and artwork have been classified according to their inspected decorative/aria-hidden usage. The standalone certificate-preview helper remains a usage-mapping question.

No public image, content, alt attribute, or application source was changed. Browser and assistive-technology verification remain open. The next unit is source/creator/licence/permission metadata and raw SHA-256 collection; preserve every existing asset.

### Claim provenance follow-up — project attribution map, 2026-12-25

The provenance ledger now maps all nine current project records to their stated owner contribution, lifecycle wording, and repository/source pointer where the record supplies one. The mapping preserves owner attribution for projects both with and without public repository links. AEGIS-TITAN's public high-level individual-leadership attribution remains intact; private implementation detail remains restricted.

No project copy, lifecycle state, application source or media was changed. Continue the remaining claim-family mapping and media rights/checksum work before Stage 0/1 review.


## 14. Execution update — media integrity and public claim provenance, 2026-12-25

This amendment supersedes the raw-checksum and claim-family follow-up statements in Sections 12–13 where they describe work now completed. The earlier entries remain as historical snapshots.

### Media integrity and rights evidence

- Completed raw SHA-256 computation for all 29 unique tracked media assets in `PUBLIC-MEDIA-ASSET-INVENTORY.md`, using exact decoded bytes retrieved from the GitHub Contents API.
- Recorded raw byte counts and SHA-256 values separately from Git blob IDs. The SHA-256 routine was checked against the standard `abc` test vector.
- Added a source/creator/licence/permission evidence matrix covering owner/co-founder portraits, eight Unsplash project photographs, nine professional credential previews, eight SHIRAA certificates, project artwork and the site icon.
- Preserved all media and all public content. No unsupported photographer, licence, issuer-endorsement or permission claim was added.
- Remaining rights evidence is explicitly itemized: exact Unsplash photo pages/photographers/licence snapshots; portrait source and permission records; certificate acquisition/display conditions; and artwork/icon creator and licence provenance.

### Claim provenance

- Created `PUBLIC-CLAIM-PROVENANCE-REGISTER.md` with canonical source-to-surface mappings for standard projects, credentials/workshops, skills and CV, labs, research proposals, EduNivora, Home, About and CV.
- Preserved distinctions between owner-declared skills, curated CV selections, lab pathways and expected outputs, research proposals and expected outcomes, third-party credential verification links, and public institutional partnership statements.
- Recorded the 13 research proposals as personal research concepts; personal-program status is not represented as university, ethics-board, conference or journal approval.
- Preserved EduNivora's public/private repository visibility labels and kept legal/equity claims outside the record unless separately evidenced.
- AEGIS-TITAN remains excluded from internal technical source inspection and is governed only by its separate visual-only showcase boundary.

### Current state and validation boundary

- Media inventory, raw integrity manifest and rights-evidence matrix: source/documentation complete; external rights evidence remains open.
- Claim-family source map: completed at repository-source level; owner decisions and external evidence remain open.
- CV crosswalk: eight non-identical skill labels remain an editorial owner decision.
- Stage 0 and Stage 1 remain open. No Stage 2 acceptance is implied.
- No application source, public copy, canonical content record, media asset, production branch or deployment was changed.
- No build, test, CI, browser, Preview, production or rendered accessibility verification is claimed.

**Next execution unit:** assemble the owner-decision and authoritative-evidence matrix for the remaining open items. Once the validation pause is lifted, proceed with the planned bilingual rendered/runtime verification and formal Stage 0/1 exit review. Admin/CMS/database work remains out of scope until public-site stage acceptance.


## 15. Specialized child plan — Professional Project Documentation & Showcase

The project documentation and presentation workflow is governed by the dedicated child plan:

[Professional Project Documentation & Showcase Plan](./PROJECTS_DOCUMENTATION_AND_SHOWCASE_PLAN.md)

This child plan defines the canonical GitHub README ↔ DIPEP showcase-gateway architecture, evidence and visual-truth rules, specialist responsibilities, delivery phases, approval gates, and one-project-at-a-time closure policy. It supplements this parent program and does not override its production, branch, security, or owner-approval controls. The first project assigned to the child plan is AEGIS-TITAN. Its discovery is read-only; no README or application changes are authorized until the discovery report is reviewed and the next gate is approved.
