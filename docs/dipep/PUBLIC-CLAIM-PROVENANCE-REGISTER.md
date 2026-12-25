# DIPEP — Public Claim Provenance Register

**Work package:** Stage 0 / public-content provenance and S1.3 content governance  
**Branch:** `integration/dipep-public-site-2026-12`  
**Prepared:** 2026-12-25  
**Status:** Source map completed for the listed content families; external evidence and owner decisions remain explicitly open where noted.

## 1. Purpose and rules

This register maps public-facing factual claims to their canonical repository sources and current presentation surfaces. It is an editorial governance aid, not a credibility challenge and not a request to remove existing work.

- Preserve the owner's stated authorship and contribution unless the owner changes it.
- A source record proves what the repository currently states; it does not independently prove every external-world claim.
- Keep facts, self-reported experience, research proposals, institutional statements, and third-party verification distinct.
- Do not upgrade a status, qualification, permission, partnership, or result beyond the evidence available.
- Do not remove or downgrade content because a supporting link or external confirmation is not yet recorded.
- Do not inspect or use AEGIS-TITAN internal material. Its project-specific content is excluded from this register and remains governed by the separate visual-only showcase boundary.

## 2. Source-of-truth hierarchy

| Claim family | Canonical source | Presentation / consumer sources | Evidence class |
|---|---|---|---|
| Standard project records | `data/projects.ts` | Arabic/English project directory and project detail routes; CV selected-project section | Owner-authored repository record; individual project README is a separate public source where linked |
| Professional credentials and workshops | `data/credentials.ts` | `app/credentials/page.tsx`, `components/CredentialsCenter.tsx`, credential detail/gallery components, structured-data helper | Owner-maintained credential records; Credly verification links where a badge ID is present |
| Skills directory | `data/skills-directory.ts` | `app/skills/page.tsx`, Arabic and English explorers | Owner-declared skill entries and qualitative practice levels |
| CV skill selection | Inline `skillGroups` in `app/cv/page.tsx` | Arabic/English CV rendering from the same route | Curated editorial subset; not the canonical full skill directory |
| Applied labs | `data/labs-directory.ts` | `app/labs/page.tsx`, Arabic/English lab explorers; English labels in `data/labs-directory.en.ts` | Owner-authored lab pathways and descriptions; not proof that every listed exercise/output has been completed |
| Research proposals | `data/research-proposals.ts` | Arabic research route in `app/research/page.tsx`; English `app/research/ResearchPageEnglish.tsx`; research structured data | Owner-authored research concepts/proposals and self-reported progress states |
| EduNivora | `app/organizations/edunivora/page.tsx` | Arabic/English institutional profile; links to `github.com/EduNivora` repositories | Public institutional page statements and repository visibility labels; partner consent and legal status are separate evidence |
| Home identity | `app/page.tsx`, `app/HomePageEnglish.tsx` | Root locale route | Owner-authored professional summary, profile and selected content |
| About profile | `app/about/page.tsx`, `app/about/AboutTabs.tsx`, `app/about/AboutTabsEnglish.tsx` | Arabic/English About route | Owner-authored biography, academic journey, focus areas and leadership statements |
| CV / education / contact | `app/cv/page.tsx` | Arabic/English CV route | Owner-authored professional document; academic institution and program details require the owner's authoritative academic record if external validation is needed |

## 3. Claim-family findings and boundaries

### 3.1 Projects

- The canonical source is `data/projects.ts`; the directory and detail routes render from the canonical project records and localized presentation copy.
- The project catalog and bilingual component responsibilities are separately documented in `PROJECTS-AND-COMPONENTS-DOCUMENTATION.md`.
- For the standard projects, linked public repositories and their README files are supporting technical sources, but branch mismatches and content discrepancies already recorded in the project-showcase plan must remain open until resolved.
- Do not silently replace the canonical portfolio summary with a repository README when the project identity, branch, or report mapping is inconsistent.
- AEGIS-TITAN is deliberately excluded from project-specific technical review and this register. Do not inspect its repository, source, filenames, architecture, technology, diagrams, screenshots, logs, or implementation. Only its separate owner-approved visual-only presentation framework is in scope.

### 3.2 Credentials and workshops

- `data/credentials.ts` is the canonical structured record for title, issuer, program, date, localized summary/description, image path and optional verification/document identifiers.
- The nine professional preview images are mapped to their stable credential slugs in `PUBLIC-MEDIA-ASSET-INVENTORY.md`.
- Badge-backed entries expose Credly verification URLs through their badge identifiers. A link is a verification route, not a claim that the portfolio itself is an issuing body.
- The eight SHIRAA workshop entries are represented as workshop records with issuer label, date and certificate image. Keep them distinct from professional credentials.
- Do not claim accreditation, degree equivalence, professional licensure, or issuer endorsement unless an issuer's own record explicitly establishes it.
- External verification and image rights are separate: a valid badge link does not establish the licence for redistributing a certificate image.

### 3.3 Skills and CV crosswalk

- The canonical skills source is `data/skills-directory.ts`, which holds the Arabic and English directory content and qualitative levels.
- The current directory contains 44 entries per locale across seven matching domains, as recorded in the central backlog's source-inspection result.
- The CV uses a separate inline selection of 32 skill labels across three curated groups. The earlier crosswalk found 24 exact-name matches and eight labels requiring editorial review.
- Preserve the CV as an intentional curated subset. Do not auto-generate it from the full directory or silently change skill levels.
- The qualitative levels are owner-declared descriptions of practice, not independently tested certifications. No external assessment evidence is implied by the level labels.
- The eight CV label crosswalk items remain an owner/editorial decision; do not infer equivalence from similar wording.

### 3.4 Applied labs

- `data/labs-directory.ts` is the canonical record family, with stable IDs and structured summaries, goals, environments, tools, objectives, workflows, safety notes and expected outputs.
- The English presentation uses `data/labs-directory.en.ts` labels and localized rendering in the English explorer.
- The current canonical directory contains 17 stable lab records, as recorded in the backlog.
- These records describe learning/practice pathways and their intended boundaries. A listed workflow or expected output must not be represented as a completed practical result unless a separate dated artifact or evidence record supports that claim.
- Keep the safety scope and authorization wording intact when public copy is expanded.

### 3.5 Research proposals

- `data/research-proposals.ts` is the canonical content source for 13 research concepts, including question, proposed method, expected outcome, tags and a progress state.
- The Arabic research page renders from `researchPrograms`; the English page renders from `researchProgramsEnglish`. The route switches by locale and emits localized structured data.
- The page explicitly frames the collection as independent personal research proposals and distinguishes planning, preparation and research development.
- The phrase “approved research plan” is a status within the personal research program; it must not be rewritten as university, ethics-board, conference or journal approval without a separate institutional record.
- Expected outcomes are not completed findings. Do not describe a proposal as an experiment, publication or validated result before its evidence is recorded.

### 3.6 EduNivora

- The public institutional profile is implemented in `app/organizations/edunivora/page.tsx` and contains Arabic/English descriptions, two co-founder profiles, a stated equal founding partnership, three product/repository cards and visibility labels.
- The page links to the EduNivora GitHub organization and names AcademicOS, Al-Manar College Portal and Yemen Universities Student System.
- The page marks AcademicOS public and the other two repositories private. Preserve this distinction; do not expose private repository contents or imply public access.
- The “equal founding partnership” statement is a public page claim. Any future legal, registration, equity or contractual statement requires its own authoritative documentation; do not infer those details from the page wording.
- Public profile photos require the separate source/permission record in the media inventory.

### 3.7 Home, About and CV

- Home, About and CV are separate presentation surfaces. They share identity facts but contain distinct editorial summaries and selected content.
- The Home route sources project and credential data from the canonical data files; the English Home component also contains selected presentation copy. Treat the shared data record as the canonical structured project source and the page copy as a localized presentation layer.
- About is rendered through locale-specific components and contains biography, academic journey, focus areas, projects/research and leadership content.
- CV is a curated professional document. Its project selection and skill groups are deliberately editorial; do not assume that every directory item belongs in the CV.
- Academic program, dates, leadership roles, ORCID and contact details are owner-supplied claims. The repository shows what is published; institutional or registry confirmation is a separate evidence layer.

## 4. Evidence classification for future edits

Use these labels in future claim changes:

- **Repository-source verified:** the canonical data or page source was inspected.
- **Public-link present:** a public URL is recorded in the canonical source.
- **Third-party verification linked:** the record exposes an issuer/registry verification URL; the external page must still be checked before describing its current status.
- **Owner-declared:** the claim is explicitly supplied by the owner (for example, skill level or contribution).
- **Proposal / expected output:** an intended research or lab outcome, not a completed result.
- **External evidence pending:** the claim needs an authoritative external document, issuer record, permission or owner decision.
- **Runtime-unverified:** source exists, but rendered AR/EN behavior and accessibility have not been checked.

Do not convert a claim from one class to another without new evidence.

## 5. Open evidence and owner-decision register

| Item | Current state | Required action |
|---|---|---|
| Eight CV skill labels | Editorial crosswalk unresolved | Review exact labels against the 44-entry directory; preserve intended CV grouping |
| Academic institution/program details | Present in About/CV source | Use official academic records only if external verification or publication of additional detail is required |
| Leadership role wording | Present in About/CV content | Confirm preferred public title and date range before adding dates or expanding scope |
| Credly-backed credentials | Verification URLs exist in canonical records | Check issuer pages when validating current badge status; do not infer from local preview images |
| SHIRAA workshop certificates | Local certificate records and images exist | Record acquisition context and any organizer display conditions |
| Skills and lab claims | Owner-authored records | Keep qualitative and pathway language; add dated artifacts only when actual work evidence is approved |
| Research proposal states | Canonical statuses and expected outputs exist | Update only when the owner records a real milestone; distinguish personal-plan approval from institutional approval |
| EduNivora partnership | Public page states equal founding partnership | Obtain partner-approved wording for any expanded biography, legal, equity or contractual detail |
| Project README conflicts | Recorded in the project showcase plan | Resolve canonical branch/report mapping before expanding conflicting project descriptions |
| Public media rights | Separate evidence register in `PUBLIC-MEDIA-ASSET-INVENTORY.md` | Complete source/creator/licence/permission fields before adding public credits or licence claims |

## 6. Work not performed

- No application code, public wording, canonical data record, project description, credential, skill, lab, research proposal, EduNivora statement, CV content or media asset was changed by this source-mapping document.
- No AEGIS-TITAN internal material was inspected or used.
- No build, tests, CI, browser, Preview, production or accessibility verification is claimed.
- No external issuer, academic, legal, partner-consent or media-rights validation is claimed.

## 7. Next bounded unit

Reconcile the remaining owner/editorial decisions and authoritative evidence items in Section 5, then prepare the claim-change acceptance matrix for the bilingual rendered validation stage. Keep the CMS/admin/database work out of scope until the public-site stage gates are formally accepted.
