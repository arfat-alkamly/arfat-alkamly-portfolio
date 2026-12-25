# Professional Project Documentation & Showcase Plan
## خطة احتراف توثيق وعرض المشاريع

**Document ID:** DIPEP-PROJECTS-001  
**Status:** Proposed for owner review — documentation PR only  
**Parent program:** [DIPEP Public Website Engineering Excellence Program](./PUBLIC-WEBSITE-ENGINEERING-EXCELLENCE-PLAN.md)  
**Scope:** Project documentation authority, GitHub README engineering documentation, and DIPEP showcase gateway  
**First reference project:** AEGIS-TITAN  
**Execution policy:** One project at a time; no next project before explicit closure approval.

---

## 1. Purpose and governing architecture

This document defines a dedicated sub-plan for professional project documentation and presentation. It supplements the parent DIPEP public-site plan; it does not replace or amend the parent program's stages, governance, or production protections.

### 1.1 Single Source of Truth

Each project has one authoritative, maintained engineering documentation source in its own GitHub repository:

- `README.md` is the canonical English engineering document.
- `README.ar.md` is the canonical Arabic counterpart when bilingual documentation is approved and maintained.
- Supporting diagrams, evidence images, and documentation assets live in an organized repository path such as `docs/assets/`.
- The GitHub README and its referenced repository assets are the source of truth for deep technical detail, architecture, verified capabilities, test evidence, constraints, and roadmap.

The README may be updated and improved through reviewed pull requests. This plan explicitly does **not** prohibit README changes.

### 1.2 DIPEP as Showcase Gateway

The DIPEP Projects area is an interactive, visual gateway—not a second full technical manual.

It presents:
- A concise project card.
- A fast, high-quality project introduction page.
- A hero visual and restrained motion.
- Three or four carefully selected highlights or visual excerpts.
- Three clear reasons to inspect the full engineering documentation.
- A prominent CTA linking directly to the canonical README in the project's GitHub repository.

The website must not duplicate the complete README. It may reproduce short summaries and selected excerpts, but those must be derived from the canonical source and linked back to it. The README remains authoritative when details change.

### 1.3 Authority and synchronization rules

1. Repository evidence and approved owner statements ground factual claims.
2. The README is authoritative for detailed project documentation.
3. DIPEP gateway content is a curated summary, not an independent technical source.
4. Where a project has separate Arabic and English READMEs, each gateway locale links to its matching document.
5. If a README section is unavailable or not verified, the gateway must not invent or imply it.
6. README changes that affect gateway summaries must trigger a review of the relevant project data record.
7. No duplicated full technical content is maintained in DIPEP.

---

## 2. Multidisciplinary roles and tool responsibilities

These are responsibility lanes. A tool is used only when available, connected, appropriate, and actually invoked. No report may claim a tool, scan, test, or review that did not occur.

| Role | Responsibility | Tools / evidence |
|---|---|---|
| Repo & Evidence Lead | Inspect repositories, files, history, branches, CI, and verified project facts; prepare isolated branches and PRs | GitHub connector; repository files, commit/PR/CI evidence |
| Technical Writer & Content Architect | Structure canonical README, bilingual summaries, factual claims, tables, navigation, and progressive disclosure | Markdown, GitHub-supported Mermaid, repository evidence |
| Visual Director & Asset Engineer | Produce hero assets, diagrams, visual identity, optimized images, and categorized media | Image generation/editing when suitable; Canva when connected; image-processing tools when available |
| UI/UX & Motion Designer | Define project cards, gateway page, hierarchy, responsive behavior, RTL/LTR, and restrained motion | Figma when connected/needed; existing design system and browser review |
| Frontend & QA Engineer | Implement gateway, link canonical README, maintain typed project schema, test quality and performance | TypeScript, ESLint, project scripts, Lighthouse/browser/link/accessibility tools when available |
| Security & Privacy Reviewer | Review every text, asset, diagram, metadata field, and commit for secrets, private data, and sensitive disclosures | Source review, secret scanning/security tools when available, manual disclosure checklist |

### 2.1 Tool integrity

- GitHub is the evidence and version-control authority; do not infer code behavior from a project title or marketing description.
- Image generation/editing may create concept visuals, editorial compositions, and diagrams; it must not fabricate evidence or alter the owner's identity.
- Canva may support visual composition and export; it is not a substitute for source verification.
- Figma may support UX/UI design when connected and useful; it is not mandatory for every project.
- TypeScript/ESLint/build/test/browser/Lighthouse checks are run only when the repository and environment support them. Record exact command, commit, environment, and result.
- External research is used for standards and attribution/licensing checks, not to invent project facts.
- If a tool is unavailable or not connected, record that limitation and use a verified alternative; never imply integration or execution that did not happen.

---

## 3. Canonical GitHub README structure

The README is the full engineering document. Adapt section depth to the project, but retain the following ten information domains.

1. **Header and hero**
   - Project name and concise factual positioning.
   - Hero banner.
   - Genuine status/technology/license badges only when supported.
   - Quick navigation and `EN | AR` links when both documents exist.
   - No decorative badge may imply certification, production readiness, or test success without evidence.

2. **Overview, problem, and scope**
   - Purpose, intended users/environment, problem statement, goals, non-goals, boundaries, and current lifecycle state.

3. **Engineering architecture**
   - High-level architecture and component boundaries.
   - GitHub-supported Mermaid diagrams and/or high-resolution static diagrams.
   - Clearly label conceptual diagrams versus verified implementation diagrams.
   - Do not expose sensitive internal design or operational details.

4. **Verified capabilities**
   - Capabilities supported by source inspection, test evidence, or owner-provided evidence.
   - State the evidence class and limits.
   - Do not convert planned or partial capabilities into completed claims.

5. **Development methodology and engineering journey**
   - Planning and design approach.
   - Implementation milestones and meaningful architectural decisions.
   - Explain why consequential choices were made where evidence exists.
   - Distinguish historical decisions from current implementation.

6. **Technology stack**
   - Structured table of languages, frameworks, storage, infrastructure, and tooling.
   - Include only technologies evidenced by repository or owner-approved records.
   - Distinguish required, optional, development-only, and planned technologies.

7. **Testing, validation, and results**
   - Test categories, scope, date/commit, method, environment, outcomes, and limitations.
   - Separate automated CI, local tests, manual tests, and real-environment validation.
   - Never imply a test passed because a workflow exists.

8. **Visual gallery**
   - Organized assets under `docs/assets/` or a documented equivalent.
   - Each asset carries a visible classification: `[Actual]`, `[Concept]`, or `[Diagram]`.
   - Use meaningful filenames, alt text, attribution/license metadata, and optimized formats.
   - Do not publish sensitive screenshots or identifying environment details.

9. **Technical value, constraints, and roadmap**
   - Engineering contribution and use cases.
   - Current limitations and known gaps stated plainly.
   - Roadmap items explicitly marked as planned, not implemented.
   - No unsupported performance, security, maturity, or impact metrics.

10. **Project ownership, references, and resources**
    - Accurate author/maintainer/contributor attribution.
    - Repository links, documentation, references, and relevant resources.
    - Respect third-party licensing and attribution.
    - Keep personal/contact details to the minimum approved for publication.

### 3.1 GitHub Markdown constraints

The README must work using GitHub's supported Markdown features. Do not depend on custom CSS, JavaScript, embedded interactive web components, or unsupported HTML behavior. Use supported Markdown, tables, anchors, images, collapsible `<details>` sections where appropriate, and Mermaid only where GitHub rendering supports the chosen syntax. Static SVG/PNG diagrams are the fallback when Mermaid cannot communicate the architecture clearly.

---

## 4. DIPEP project gateway specification

### 4.1 Project card

Each card contains:
- Project thumbnail or approved hero crop.
- Project name.
- One-line factual summary.
- Actual lifecycle/status label.
- Category.
- Up to three leading technologies, selected from verified project data.
- Clear link to the project's DIPEP gateway page.

Do not show ratings, counts, maturity labels, or security badges unless grounded in evidence.

### 4.2 Gateway introduction page

The gateway page contains:
- A high-quality hero with restrained, accessible motion.
- A concise overview and actual status.
- Three or four selected visual excerpts or verified highlights.
- Three reasons to read the canonical engineering documentation.
- A clear CTA: **Read the official engineering documentation on GitHub**.
- Optional secondary links only where they are real and useful.

The gateway is not a substitute for architecture, test reports, full feature inventories, or the complete engineering narrative.

### 4.3 Reusable project data schema

Define a typed, reusable project record with fields equivalent to:

| Field | Meaning |
|---|---|
| `id` | Stable internal project identifier |
| `slug` | Stable localized route key |
| `name` | Display name per locale |
| `summary` | Short gateway summary per locale |
| `status` | Controlled, evidence-backed lifecycle state |
| `category` | Project category |
| `technologies` | Up to three verified showcase technologies |
| `thumbnail` | Approved card image reference |
| `hero` | Approved gateway hero asset |
| `highlights` | Three or four curated excerpts with evidence/type |
| `readme` | Canonical GitHub README URL per locale where available |
| `repository` | Public repository URL, if approved for publication |
| `updatedAt` | Verified documentation update date |
| `disclosure` | Public-safe content constraints/reference |

This is a presentation contract, not authorization to create a CMS or database. Keep the source in the current DIPEP content architecture and avoid a second independently edited technical record.

---

## 5. Eight mandatory delivery phases and approval gates

Work follows the user's governing cycle: **Planning → Design → Execution → Experiment & Testing**. Each phase ends with a bounded review. The following eight phases are the project-documentation workflow.

### Phase 1 — Discovery & Security Audit (Planning)
- Inspect the project repository, source tree, docs, commit history, branches, tests, CI, and available evidence.
- Identify verified facts, uncertain claims, public-safe materials, restricted information, and missing evidence.
- Review the existing project README and documentation status.
- Deliver a fact register, evidence map, disclosure matrix, and risk list.
- **Output:** Discovery & Security Audit report.
- **Gate:** Owner reviews the facts and disclosure boundary before content drafting.

### Phase 2 — README Content Engineering (Planning)
- Create the complete README outline and factual draft.
- Prepare bilingual gateway summaries and CTA wording.
- Map each substantive claim to repository, test, owner, or external evidence.
- **Output:** README draft and gateway content draft.
- **Approval Gate 1:** Owner approves factual content and disclosure.

### Phase 3 — Visual Identity & Photorealistic Assets (Design)
- Define project-specific visual direction.
- Produce hero, thumbnails, diagrams, and gallery assets.
- Prepare optimized repository assets and a media manifest.
- Apply the visual truth labels defined in Section 6.
- **Output:** Proposed `docs/assets/` package and visual previews.
- No asset is published before review.

### Phase 4 — Gateway UX/UI Design (Design)
- Design the project card and gateway page in the existing DIPEP design system.
- Specify responsive, RTL/LTR, keyboard, reduced-motion, and CTA behavior.
- Validate the gateway's concise scope against the README authority rule.
- **Output:** Reviewed gateway design.
- **Approval Gate 2:** Owner approves visual direction and UX before implementation.

### Phase 5 — GitHub README Pull Request (Execution)
- Create an isolated documentation branch in the project repository, proposed name: `docs/readme-showcase`.
- Add/update canonical README files and approved assets only.
- Run Markdown/link/image checks that are available and relevant.
- Open a PR for review; do not merge automatically.
- **Output:** README/assets PR and verification notes.
- This phase must not modify application/runtime source.

### Phase 6 — Website Gateway & i18n/RTL (Execution)
- Implement the project card/gateway using the reusable schema.
- Link to the exact canonical README URL(s).
- Keep the page concise; do not duplicate the full engineering document.
- Implement Arabic RTL and English LTR parity and accessible motion.
- Work only on an isolated DIPEP branch and PR.
- **Output:** Gateway implementation PR and preview evidence.

### Phase 7 — QA, Performance & Security Testing (Experiment & Testing)
- Verify content/README links, images, alt text, localization, route behavior, responsive layout, keyboard use, reduced motion, accessibility, performance, and disclosure safety.
- Record exact commands, URLs, commit SHAs, environment, test results, and limitations.
- **Output:** QA, Performance & Security report.
- **Approval Gate 3:** Owner reviews evidence and unresolved risks.

### Phase 8 — Final Approval & Release (Experiment & Testing)
- Review both GitHub documentation PR and DIPEP gateway PR.
- Confirm canonical-source consistency and all approval gates.
- Merge only after explicit owner approval for each PR.
- Production release/merge to `portfolio` requires separate explicit approval.
- Update the project decision log and mark the project closed only after owner acceptance.
- **Output:** Closure record, accepted PR links, and release evidence.

---

## 6. Visual truth, realism, and identity protection

### 6.1 Required asset classification

Every visual asset must be classified consistently in the README gallery, asset manifest, and gateway metadata:

- **[Actual]** — genuine runtime screenshot, real photograph, or authentic documentary evidence.
- **[Concept]** — illustrative editorial composition, representative scene, or conceptual hero. It is not proof of a real event or runtime.
- **[Diagram]** — architecture, workflow, data-flow, or explanatory technical illustration.

Never present [Concept] or [Diagram] as [Actual].

### 6.2 Owner portrait — strict identity lock

When the owner's portrait is used:
- Use only the approved, genuine original portrait from the site or project assets.
- Preserve facial identity, proportions, and defining features.
- Allowed edits: natural exposure, contrast, color balance, background, crop, and composition.
- Prohibited: face replacement, facial reshaping, identity synthesis, plastic skin, artificial facial details, or misleading scene manipulation.
- Use the portrait sparingly in an engineer/owner note; the project and its evidence remain the visual focus.

### 6.3 Photorealistic/editorial assets

Conceptual scenes and hero visuals must meet professional visual quality:
- Plausible lighting, shadows, materials, perspective, and depth of field.
- No malformed text, implausible hands, inconsistent screens, or fabricated interface evidence.
- Avoid stereotypical neon/cyber effects and excessive synthetic polish.
- Reject and regenerate/replace assets that appear artificial or misleading.
- A photorealistic appearance does not change an asset's classification: a staged concept remains [Concept].

### 6.4 Asset provenance and optimization

For every asset, record:
- Filename and repository path.
- Classification [Actual]/[Concept]/[Diagram].
- Source/creator and permission or license basis.
- Locale-specific alt text where meaningful.
- Dimensions, format, and file size.
- Checksum where useful for integrity.
- Whether it is approved for public use.

Prefer optimized WebP/AVIF for photographic web delivery where supported. Preserve editable/source originals where appropriate. Diagrams may use SVG/PNG based on rendering compatibility and legibility.

---

## 7. Measurable quality and acceptance criteria

| Area | Acceptance target |
|---|---|
| Core Web Vitals | LCP ≤ 2.5s; INP ≤ 200ms; CLS ≤ 0.1 under documented test conditions |
| Media | Compressed WebP/AVIF where suitable; lazy loading for below-the-fold images; no avoidable layout shifts |
| Accessibility | WCAG 2.2 AA target; contrast ≥ 4.5:1 for normal text; meaningful alt; keyboard access; valid heading order |
| Code quality | Zero TypeScript/ESLint errors in the touched scope; no critical console errors; full build passes |
| UX quality | Clear hierarchy, accessible motion, responsive card/gateway, usable CTA |
| Localization | Arabic RTL and English LTR parity; no directionality or locale-link errors |
| SEO | Valid page metadata, canonical/alternate behavior, and custom Open Graph imagery where applicable |
| Link integrity | Card/gateway links resolve to the correct project and locale README |
| Security/privacy | No secrets, credentials, private infrastructure details, or unauthorized personal/device data in text, assets, metadata, or commits |
| Evidence | Every claim and test result traceable to a source, method, date, and scope |

These are acceptance targets, not claims that any current page already meets them. Record the actual environment and limitations for every measurement.

---

## 8. Project sequencing, closure, and authority

1. **AEGIS-TITAN is the first and only active project** under this plan.
2. No second project may enter Phase 1 until AEGIS-TITAN has completed all eight phases and received explicit owner closure approval.
3. A project is not closed merely because its README PR or gateway PR exists; both documentation and gateway work must be reviewed and accepted.
4. Each project uses isolated branches and pull requests. No direct commit to protected/default/production branches.
5. README documentation changes are allowed and expected through reviewed PRs; operational application code is outside the documentation PR unless separately approved.
6. AEGIS-TITAN disclosure review is mandatory before every public text, diagram, screenshot, asset, metadata, and commit. Keep sensitive implementation, internal component details, operational configuration, and reconstructive information private.
7. If a fact cannot be verified or safely disclosed, omit it or label the uncertainty; do not fill gaps with invented claims.
8. The user's existing project attribution is preserved accurately. Review labels must refer to the specific content/evidence decision, never imply doubt about the owner's authorship or credibility.


---

## 8.1 AEGIS-TITAN — strict visual-only disclosure override

**This section overrides every conflicting generic README, evidence, architecture, technology, diagram, screenshot, and repository-inspection instruction elsewhere in this plan for AEGIS-TITAN only.** The project is sensitive, and the owner has explicitly restricted its presentation to a prominent, visual, non-revealing showcase.

### Absolute prohibition

For AEGIS-TITAN, do not open, inspect, parse, summarize, copy, execute, test, scan, extract, or otherwise use any content from inside its repository or running project for documentation, design, imagery, or website content. This includes source code, file names and paths, project documentation, configuration, dependencies, technologies, architecture, components, modules, diagrams, screenshots, logs, databases, backups, CI results, test results, runtime behavior, integrations, metadata, and commit history. Do not create or update a technical README from project contents. Do not create technical diagrams, including sanitized or empty diagrams.

### Allowed showcase content only

- Project name and approved visual identity.
- A very short, non-technical, owner-approved description of the project's broad purpose and vision.
- Premium visual assets created independently from project internals: cinematic hero artwork, shield/emblem identity, large-scale atmospheric scenes, editorial compositions, and a curated visual gallery.
- A concise owner/founder presentation using only the owner's approved public attribution.
- The owner's genuine portrait only from the approved original reference image, with strict identity preservation. Do not synthesize a replacement face or use a lookalike. Natural lighting, color, background, crop, and composition adjustments are permitted; facial changes are not.
- Prominent but restrained presentation of the project name and owner-approved slogan. All generated text must be checked and corrected in layout rather than trusting text rendered inside generated imagery.

### Visual direction and asset set

The AEGIS-TITAN visual identity is **Premium Black-Box Showcase**: deep navy/black, metallic silver, controlled electric-blue light, monumental scale, cinematic atmosphere, confident typography, and restrained motion. Create a coordinated set rather than one isolated image:

1. Primary project hero / monumental shield artwork.
2. Project emblem and wordmark compositions.
3. Wide cinematic project banner and social/portfolio crops.
4. Owner portrait editorial composition using the genuine approved portrait.
5. Large-scale conceptual environments and atmospheric backgrounds.
6. Premium project gallery and responsive thumbnail variants.
7. Matching Arabic and English visual treatments, with text typeset as real page content wherever possible.

All generated scenes are **[Concept]** and must never be represented as real project screenshots, facilities, runtime, evidence, or deployed infrastructure. No generated image may contain a fabricated technical interface, diagram, workflow, code, data, or screen that implies knowledge of the real system. Keep visual storytelling abstract and non-reconstructive.

### AEGIS-TITAN-specific workflow

1. **Visual brief:** use only the owner's approved instructions and approved public identity details; no repository discovery.
2. **Art direction:** lock the emblem direction, palette, typography, cinematic scale, and portrait treatment.
3. **Asset production:** generate the coordinated visual set independently of the project; label every item [Concept].
4. **Owner review:** review identity accuracy, visual quality, wording, and disclosure safety before any asset is committed.
5. **Showcase implementation:** create a concise DIPEP page/card using only approved name, broad non-technical description, owner attribution, and approved concept assets.
6. **QA:** verify responsive presentation, image optimization, accessibility, localization, and absence of prohibited technical content. Do not run tests against or inspect the AEGIS-TITAN project.
7. **Approval and release:** use an isolated DIPEP branch and PR; no production merge or deployment without separate explicit approval.

### Visibility and access

The AEGIS-TITAN showcase must not imply that a private repository's contents are publicly readable. Do not expose a README CTA or repository link as if it were available to public visitors. If a repository reference is ever included, it must be clearly labeled as restricted/private and requires a separate owner approval. The default public experience is the visual showcase only.

### Approval boundary

The owner's instruction to proceed authorizes planning and creation of independent concept visuals within this visual-only scope. It does not authorize repository inspection, project execution, technical documentation, code changes, project-repository commits, publication of internal materials, or production deployment.

---

## 9. Governance and change control

- This is a child plan under the DIPEP Public Website Engineering Excellence Program.
- Parent-plan governance remains in force, including change-impact analysis, isolated branches, reviewed PRs, and explicit owner approval before production changes.
- The documentation plan itself is proposed through a dedicated branch and PR; no direct write to `portfolio`.
- No merge occurs automatically after review or CI success.
- No production deployment, Vercel settings, secrets, environment variables, DNS, database, or CMS changes are authorized by this plan.
- Keep historical records intact; add dated amendments rather than rewriting previous evidence.
- Each phase report must distinguish source inspection, automated checks, manual/browser checks, and measured runtime results.

## 10. First project execution record

**Project:** AEGIS-TITAN  
**Current phase:** AEGIS-TITAN visual-only showcase — visual brief and independent concept asset production.  
**Allowed now:** Create independent [Concept] visuals from owner-approved instructions, establish the visual identity, and prepare a non-technical showcase draft.  
**Prohibited:** Any inspection or use of AEGIS-TITAN repository/project contents; technical README; technology list; architecture or diagrams; screenshots; code, logs, databases, backups, CI/test results, or runtime evidence; project-repository changes; and any public implication that private repository content is accessible.  
**Phase exit:** Owner approves the visual identity, portrait treatment, non-technical wording, and disclosure boundary before showcase implementation.

---


## 10.1 Visual asset production and documentation handoff

This section records the practical handoff between independent visual creation and repository documentation. It does not relax the AEGIS-TITAN visual-only override.

### Asset production workflow

1. Create each visual independently from owner-approved creative direction in the image workspace; do not use or derive from AEGIS-TITAN internals.
2. Treat generated artwork as a standalone asset, never as evidence of implementation or runtime.
3. Review each preview for visual quality, wording, disclosure safety, and portrait identity fidelity before repository inclusion.
4. Export the approved asset in a web-appropriate format and create required responsive crops.
5. Add approved binary assets to the DIPEP documentation branch under a dedicated path such as `public/images/projects/aegis-titan/` (or the path selected by the site architecture after impact review).
6. Update the visual asset manifest with filename, classification, creator/source, dimensions, file size, alt text in both locales, approval state, and checksum where available.
7. Reference only approved assets from the showcase documentation/page. Do not commit preview-only or rejected artwork.
8. Keep the asset PR separate from production release; review the diff and preview before any merge.

### Current visual asset register

| Asset | Classification | State | Notes |
|---|---|---|---|
| Primary cinematic hero preview | [Concept] | Generated — review required | Created independently from owner-approved visual direction. Not yet committed to the repository. Portrait identity fidelity and all embedded wording require owner review before publication. |

### Current handoff status

- The first hero concept has been generated in the conversation workspace.
- It is a preview only; no repository asset path or public URL is assigned yet.
- No asset has been committed, published, or deployed as part of this record.
- The next documentation step is to prepare the coordinated asset manifest and bilingual showcase copy using only owner-approved non-technical wording.
- The genuine portrait must pass the strict identity-lock review; if the generated result does not preserve the exact original identity, reject that version and regenerate/edit using the approved original reference without changing facial features.


## Change log

- **2026-12-25:** Initial dedicated child plan created for owner review. Corrected the architecture to GitHub README as the canonical full engineering source and DIPEP as the concise interactive showcase gateway.

- **2026-12-25 amendment:** Added a strict AEGIS-TITAN visual-only disclosure override. The project is presented through owner-approved general wording and independently created concept visuals only; no repository/project contents, technical documentation, technologies, diagrams, screenshots, or operational evidence may be used.

## 11. Standard project and component documentation — 2026-12-25

Created the companion source-level catalog:

- `docs/dipep/PROJECTS-AND-COMPONENTS-DOCUMENTATION.md`

### Scope completed
- Mapped all nine canonical project records and preserved their existing categories, lifecycle wording, owner contribution statements and declared repository links.
- Documented the eight standard project records using the current public source descriptions.
- Kept AEGIS-TITAN outside the standard technical documentation path and linked it only to its dedicated visual-only showcase record.
- Documented the project directory and detail route responsibilities, Arabic/English presentation components, canonical project data, lifecycle/filter model, project artwork mapping, SEO helpers and structured-data dependency.
- Added documentation expectations and a component acceptance checklist for bilingual parity, route integrity, media rights/alt text, metadata and accessibility.

### Source and validation boundary
This was source/documentation work based on the canonical project data and the current route/component map, with targeted rereading of the project route entry points. It does not claim runtime acceptance, browser validation, build/test success, or completion of every project's independent engineering README.

No application code, project record, project repository, asset, production branch, deployment, Admin/CMS, or database resource was changed.

### Next bounded work
1. Review each standard project's canonical README in its own repository and reconcile the concise DIPEP summary against it.
2. Document project-specific component/feature detail only where the public source is available and the project owner approves publication.
3. Complete bilingual rendered and runtime verification in the dedicated validation phase.
4. Keep AEGIS-TITAN under its separate visual-only approval workflow.

**Tracking:** This documentation deliverable is part of the current child-plan PR #62; it is not a merge or release approval.

### 11.1 Repository README reconciliation update — 2026-12-25

The project/component catalog now includes a comparison against the README and default branch for the four projects with declared repositories.

- **CryptoLab-Pro:** default-branch README broadly supports the current summary and adds important privacy, file-size and educational-security limitations.
- **Academic OS:** the repository default branch is `portfolio`, while the project record links to `main`; the detailed README is on `main`, and the default-branch README is title-only. The README also states the SQLite database file is not encrypted.
- **CyberKey Suite Enterprise:** the default branch README title is “CryptoLab-V2”, while the `main` README title matches the portfolio project identity. Branch authority requires owner clarification.
- **Vulnerability Research Lab:** the default README describes a DVWA Path Traversal report, while the portfolio summary describes a KodBox SSO-flow study. A project-to-report mapping and owner review are required.

No public project description or repository was changed. The above are documented source discrepancies, not assumed defects. Continue with owner-approved source alignment before copying additional detail into public pages.

