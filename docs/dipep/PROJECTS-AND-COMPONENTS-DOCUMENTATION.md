# DIPEP — Project Portfolio & Showcase Component Documentation

**Document ID:** DIPEP-PROJECTS-COMPONENTS-001  
**Status:** Source-inspected documentation draft  
**Source baseline:** `integration/dipep-public-site-2026-12`  
**Canonical project records:** `data/projects.ts`  
**Route/component map:** `docs/dipep/PUBLIC-ROUTE-COMPONENT-DATA-DEPENDENCY-MAP.md`  
**Scope:** Project records, public showcase behavior, and the component/data responsibilities inspected for this documentation pass.

> This document records the existing source model and responsibilities. It does not claim that every visual state or runtime behavior has passed browser testing. Project facts and owner attribution are transcribed from the canonical public source; changes to those facts require owner approval.

---

## 1. Portfolio scope and disclosure classes

The current canonical source contains nine project records. Eight use the standard project documentation/showcase path. AEGIS-TITAN is governed by a separate visual-only disclosure exception and must not receive technical documentation through this catalog.

| Project | Category | Public treatment | Source lifecycle |
|---|---|---|---|
| AEGIS-TITAN | Cyber defense | Independent visual-only showcase; no technical detail | Ongoing engineering |
| CryptoLab-Pro | Software | Full project documentation and repository gateway | Delivered; release available for refinement |
| Academic OS | Software | Full project documentation and repository gateway | In progress |
| CyberKey Suite Enterprise | Software | Full project documentation and repository gateway | In development |
| Virtual Pentesting Lab | Cyber defense | Practice-environment overview; authorized-use context | Practical security testing environment |
| Vulnerability Research Lab | Cyber defense | Research summary and responsible-disclosure framing | Ongoing research & documentation |
| Network Security Projects | Cyber defense | Curated practical-work collection | Network security practice |
| Cybersecurity Portfolio | Cyber defense | Documentation-space overview | Cybersecurity documentation & work |
| Tourism Platform | Academic / applied | Web-project overview | Tourism content platform |

Counts and labels above reflect the inspected `data/projects.ts` source, not a new count or status assertion.

## 2. Project content records

### 2.1 AEGIS-TITAN — visual-only exception

- **Slug:** `aegis-titan`
- **Public category:** Cyber defense
- **Approved scope in this documentation set:** project name, owner-approved broad non-technical description, approved public attribution, and independently created [Concept] artwork only.
- **Do not document here:** technologies, internal architecture, components, modules, workflows, diagrams, screenshots, implementation evidence, or any information sourced from the private project.
- **Dedicated record:** `AEGIS-TITAN-VISUAL-SHOWCASE.md`
- **Tracking:** PR #62, on its isolated documentation branch.

This exception overrides the standard README and technical-documentation guidance in this catalog.

### 2.2 CryptoLab-Pro

- **Slug:** `cryptolab-pro`
- **Category:** Software engineering
- **Public label:** Cryptography and analysis platform.
- **Summary:** Responsive Arabic cryptography platform covering classical ciphers, AES-256-GCM text and binary-file encryption, SHA-256 hashing, and HMAC-SHA-256 integrity verification.
- **Owner contribution:** Individual development of the interface, cryptographic workflows, and analysis features. The current source describes a Professional Workspace iteration with navigation/content refinement, additional classical cipher methods, binary-file handling, mobile presentation improvements, and continued use of the existing cryptographic workflows.
- **Declared technologies in the public record:** JavaScript, Web Crypto API, AES-256-GCM, PBKDF2-HMAC-SHA-256, classical cipher methods, HMAC-SHA-256, SHA-256, Chi-Square analysis, HTML5 and CSS3.
- **Repository:** https://github.com/arfat-alkamly/CryptoLab-Pro
- **Documentation emphasis:** explain the user problem, supported workflows, cryptographic scope, file-handling model at a public level, limitations, and repository navigation. Avoid claiming independent certification or security audit unless separately evidenced.

### 2.3 Academic OS

- **Slug:** `academic-os`
- **Category:** Software engineering
- **Public label:** Cross-platform academic assistant.
- **Summary:** Flutter application for managing tasks, courses, schedules, exams, grades and GPA, with local notifications, an academic assistant, and SQLite-based local storage.
- **Owner contribution:** Individual development of a multi-platform academic application and its modules/services, including task, course, timetable, examination and grade-management functions.
- **Declared technologies in the public record:** Flutter, Dart, Riverpod, Clean Architecture, SQLite, Flutter Secure Storage, local notifications, and Google Sign-In.
- **Repository:** https://github.com/arfat-alkamly/AcademicOS
- **Documentation emphasis:** student workflow, offline/local-first behavior as currently described, academic organization features, platform scope, data handling, and known development status. Do not imply that every listed integration is production-ready without repository evidence.

### 2.4 CyberKey Suite Enterprise

- **Slug:** `crypto-master-enterprise`
- **Category:** Software engineering
- **Public label:** Desktop cipher analysis and cryptography tool.
- **Summary:** Python desktop application for experimenting with classical ciphers, AES, DES and RSA, with entropy analysis, Avalanche testing, performance measurement and report export.
- **Owner contribution:** Individual development of the desktop interface and experimental encryption/analysis engines, with supporting measurement and analysis tools.
- **Declared technologies in the public record:** Python, CustomTkinter, AES/DES/RSA implementations, classical ciphers, MD5/SHA-256/SHA-512, Shannon entropy, Avalanche analysis, benchmarking and report export.
- **Repository:** https://github.com/arfat-alkamly/Crypto_Master_Enterprise
- **Documentation emphasis:** clearly distinguish educational/experimental algorithm work from production cryptographic recommendations; describe analysis features without implying formal validation.

### 2.5 Virtual Pentesting Lab

- **Slug:** `virtual-pentesting-lab`
- **Category:** Cyber defense
- **Public label:** Practical virtual testing environment.
- **Summary:** Isolated virtual learning environment for practicing security-assessment methods and tools within authorized systems and experiments.
- **Owner contribution:** Preparation and use of a personal virtual environment for learning and security exercises within authorized scopes.
- **Declared technologies in the public record:** VMware, Kali Linux, Linux and virtualization.
- **Repository:** No repository URL is declared in the canonical project record.
- **Documentation emphasis:** authorized scope, isolation, learning objectives, safe lab boundaries, and practical learning outcomes. Do not publish target details, credentials, or sensitive environment information.

### 2.6 Vulnerability Research Lab

- **Slug:** `vulnerability-research-lab`
- **Category:** Cyber defense
- **Public label:** Security research lab.
- **Summary:** Research space for vulnerability analysis and application-behavior review, including a documented study of a KodBox single sign-on (SSO) flow.
- **Owner contribution:** Individual research and analysis of an SSO flow, with technical observations and review of redirect and token handling.
- **Declared technologies/method labels in the public record:** SAST, SSO security review, vulnerability analysis, CWE and technical reporting.
- **Repository:** https://github.com/arfat-alkamly/Vulnerability-Research-Lab
- **Documentation emphasis:** research question, authorized scope, methodology at a safe level, findings that are approved for disclosure, remediation context, and responsible-disclosure status. Never publish exploitable details or unapproved vulnerability information.

### 2.7 Network Security Projects

- **Slug:** `network-security-projects`
- **Category:** Cyber defense
- **Public label:** Network security projects.
- **Summary:** Collection of practical network-security work covering protocol understanding, traffic analysis, and defensive monitoring tools.
- **Owner contribution:** Practical work involving network protocols, traffic analysis, and defensive monitoring.
- **Declared technologies in the public record:** Cisco, Wireshark, Snort and TCP/IP.
- **Repository:** No repository URL is declared in the canonical project record.
- **Documentation emphasis:** organize individual exercises by objective, environment, observation, defensive lesson and safe evidence. Do not invent dates, outcomes, or deployment claims.

### 2.8 Cybersecurity Portfolio

- **Slug:** `cybersecurity-portfolio`
- **Category:** Cyber defense
- **Public label:** Cybersecurity documentation.
- **Summary:** Organized technical space for cybersecurity notes, experiments, resources and related work.
- **Owner contribution:** Building and organizing a technical documentation space for cybersecurity learning and practical work.
- **Declared technologies in the public record:** Markdown, Git and GitHub.
- **Repository:** No repository URL is declared in the canonical project record.
- **Documentation emphasis:** information organization, topic taxonomy, learning/research notes, source attribution, and maintenance approach. Do not add a repository URL unless the owner provides and approves one.

### 2.9 Tourism Platform

- **Slug:** `tourism-platform`
- **Category:** Academic / applied
- **Public label:** Tourism content platform.
- **Summary:** Web interface for presenting tourism content and organizing pages with a focus on the browsing experience.
- **Owner contribution:** Individual design and development of a tourism-content web interface using HTML, CSS and JavaScript.
- **Declared technologies in the public record:** HTML5, CSS3 and JavaScript.
- **Repository:** No repository URL is declared in the canonical project record.
- **Documentation emphasis:** content presentation, page organization, responsive interface goals, and individual contribution. Avoid inventing a client, live deployment, booking capability or commercial usage.

---

## 3. Project showcase component register

The following responsibilities were verified from the route/component map and source entry points. This is a source-level component inventory, not a visual acceptance report.

| Component / source | Responsibility | Data contract / dependency | Documentation note |
|---|---|---|---|
| `app/projects/page.tsx` | Server route entry; selects Arabic or English presentation from locale cookie and provides page metadata | `projects`, `projectFilters`, localized SEO helpers | Keep route metadata and both locale alternatives aligned |
| `ProjectsPageArabic` | Arabic interactive project directory | Project records, filters, lifecycle labels/order | Owns Arabic directory presentation and interaction |
| `ProjectsExplorerEnglish` | English interactive project directory | Same canonical project records and filters | Keep search/filter/sort semantics aligned with Arabic |
| `app/projects/[slug]/page.tsx` | Project detail route, slug resolution, locale handling, metadata and structured data | Canonical project record, route detail copy, SEO helpers, project JSON-LD | Missing slugs resolve through not-found handling |
| `ProjectDetailEnglish` | English project-detail presentation | Route-selected project and detail content | Preserve semantic parity with Arabic detail |
| `AegisTitanProfile` | Dedicated AEGIS-TITAN public presentation | AEGIS-specific presentation route | Do not inspect or expand this component's internal content under the visual-only exception |
| `ProjectVisualShowcase` | Visual presentation surface referenced by project detail route | Project visual assets | AEGIS usage remains subject to the separate visual-only asset approval gate |
| `data/projects.ts` | Canonical project records, category types, lifecycle metadata and filter options | Stable slugs and bilingual lifecycle labels | Do not duplicate project facts into a second competing data source |
| `lib/seo.ts` | Localized canonical/alternate and Open Graph helpers | Route path and locale | Keep AR/EN metadata synchronized |
| `lib/structured-data.ts` | Schema.org project structured-data helper | Canonical project data and site URL | Validate rendered JSON-LD during the dedicated verification phase |
| `public/projects/project-artwork.svg` | Shared project artwork sprite used by directory cards | Slug-to-artwork-cell mapping in directory components | Keep mapping and source asset synchronized |
| `public/projects/photos/[slug].jpg` | Per-project editorial image convention | Project slug | Inventory rights, actual file existence and alt/decorative semantics before changes |

### 3.1 Directory behavior recorded from source

- The directory presents the featured project separately from the remaining archive entries.
- The archive supports category filtering, text search and sorting by lifecycle stage, date and name.
- Search considers project names, labels, summaries, statuses, contribution wording, slugs, category labels and declared stack terms.
- Lifecycle ordering is explicit: completed, in progress, then starting.
- Arabic and English use separate presentation components over the same canonical records.
- The current canonical scope is nine records; preserve this count unless the owner approves a content change.

### 3.2 Detail-route behavior recorded from source

- Detail pages resolve a project by its stable slug.
- The route chooses locale-specific presentation and metadata.
- The page integrates project structured data through the shared structured-data helper.
- Project-specific detail copy is currently maintained in the route alongside the canonical summary records.
- This duplication is a maintenance consideration: any future move to structured detail records requires an impact review across route rendering, metadata, sitemap/discovery, and the CMS content model.
- Do not refactor the route or canonical data as part of documentation-only work.

## 4. Documentation deliverables and source-of-truth rules

For each standard project, the full engineering README remains the canonical technical source in its own repository where one exists. DIPEP should provide a concise bilingual public gateway, not an independently maintained competing technical manual.

Recommended project documentation sections:
1. Project identity and purpose.
2. Problem/context and intended users.
3. Owner contribution and collaboration attribution, if applicable.
4. Feature/workflow overview based on source evidence.
5. Technology summary matching the canonical README.
6. Screenshots or media that are genuinely from the project and approved for public use.
7. Security, privacy, licensing and responsible-disclosure notes where relevant.
8. Lifecycle status and last-updated date.
9. Repository/documentation links only when the destination is public and owner-approved.

Where a project has no repository URL in `data/projects.ts`, do not invent one or imply that a repository exists.

## 5. Component quality and parity checklist

- [ ] Directory search, filtering and sorting have equivalent behavior in Arabic and English.
- [ ] Lifecycle labels and ordering match the canonical source in both locales.
- [ ] Every project card resolves to the correct stable slug and detail route.
- [ ] Empty-state and reset behavior are consistent across locales.
- [ ] Keyboard focus and touch behavior are validated in a browser.
- [ ] Project imagery is mapped to the correct project and has approved source/licence metadata.
- [ ] Informative images have meaningful AR/EN alt text; decorative images are correctly hidden from assistive technology.
- [ ] Detail metadata, canonical URLs, hreflang and Open Graph output are validated for both locales.
- [ ] Project JSON-LD is valid and reflects the correct public record.
- [ ] No public claim, status, contribution, repository link or media asset is changed without the required approval.
- [ ] AEGIS-TITAN remains excluded from the standard technical documentation and component-inspection workflow.

**Validation status:** Source inspection only for this documentation pass. The checklist is a future acceptance list, not a claim that the checks have passed.

## 6. Change log

- **2026-12-25:** Created the project catalog from the canonical nine-record project source and documented the public project directory/detail component responsibilities from the route/component map and project route entry points. AEGIS-TITAN was explicitly isolated under its visual-only disclosure rule. No application code, project data, project repositories, assets, production branch or deployment were changed.

## 7. Repository README reconciliation — source comparison, 2026-12-25

This follow-up compared the current project records with README files and repository default-branch metadata for the four projects that declare repository URLs. It records discrepancies without changing public copy or any project repository.

| Project | Repository default branch | README/source observed | Reconciliation result |
|---|---|---|---|
| CryptoLab-Pro | `main` | `README.md` on `main`, blob `6e3407f4924974ab9ba66b97fafaac070eb9a7d6` | Broad alignment confirmed. README adds explicit local-browser processing/privacy wording, 100 MB file limit, CLP2 format details, and educational/not-certified security limitations. The portfolio summary should preserve these limitations when expanded. |
| Academic OS | `portfolio` | `README.md` on `portfolio` is a short title-only document (blob `eadc2c8d7e0200046f03363f9e4cdbcc296a144b`). A detailed README also exists on `main` (blob `f9c4f042dd762884e6ad345c786278a3d12d27f2`), while the project record links to `tree/main`. | Branch/documentation mismatch. The detailed `main` README describes features and dependencies, but the repository default is `portfolio`. Owner decision required on the intended canonical branch and documentation source before expanding public claims. The README itself notes SQLite is not encrypted; do not describe the database file as encrypted. |
| CyberKey Suite Enterprise | `portfolio` | `README.md` on `portfolio` is titled “CryptoLab-V2” (blob `1fe9bf611cbf0efbe65e64fd65e46506a800d15e`). The `main` README is titled “CyberKey Suite Enterprise” (blob `9e9ac0f53738cc9a83a4ca214a98d396f5c014e6`), matching the portfolio project identity and declared `tree/main` link. | Branch/title mismatch. Keep the current project identity as recorded in the portfolio source, but do not treat the default-branch README as reconciled until the owner confirms which branch is authoritative. |
| Vulnerability Research Lab | `portfolio` | `README.md` on `portfolio`, blob `65cb8f016a51597bb33046c49600d7d990048db0` | The README documents authorized educational research and currently lists a DVWA Path Traversal (CWE-22) report. The portfolio record currently summarizes a KodBox SSO-flow study. These may be separate work items, but the README does not substantiate the KodBox summary as written. Owner review and a project-to-report mapping are required before expanding or changing the public description. |

### 7.1 Safe documentation decisions

- CryptoLab-Pro may be documented further from its default-branch README, retaining its educational/non-certified security limitations and local-processing privacy statement.
- Academic OS and CyberKey Suite Enterprise need branch authority clarification before README-derived detail is copied into DIPEP.
- Vulnerability Research Lab needs an explicit mapping of the current project summary to the actual report(s) intended for public presentation. Keep the authorized-lab boundary and do not imply a real-world product vulnerability or external validation.
- Do not rewrite any project description, lifecycle label, contribution statement, repository URL, or README based only on this comparison.
- Do not infer that a branch mismatch is a defect or that a particular branch should be renamed, merged, or promoted. Record the facts and request owner direction.

### 7.2 Evidence boundary

Repository metadata and README source were inspected only for the four repositories already linked by the canonical project records. No code, secrets, issue content, releases, private project data, or other repositories were inspected. AEGIS-TITAN was not accessed. No repository content was changed.

**Current state:** README reconciliation is complete only for CryptoLab-Pro at the source-description level. Academic OS, CyberKey Suite Enterprise, and Vulnerability Research Lab remain owner-decision items. This is not a runtime or security validation.

## 8. Change log

- **2026-12-25:** Added default-branch and README reconciliation evidence for the four projects with repository links. Recorded branch/title/content discrepancies and explicit owner-decision gates; no source repository or public project copy was changed.

