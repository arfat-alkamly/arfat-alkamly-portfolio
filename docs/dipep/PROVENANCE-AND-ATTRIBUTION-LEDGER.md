# DIPEP — Public Content Provenance & Attribution Ledger

**Work package:** S1.3 — Provenance & Attribution Ledger  
**Scope:** Public website only  
**Status:** Initial source-mapped ledger; owner review and evidence attachment remain open  
**Branch:** `integration/dipep-public-site-2026-12`  
**Prepared:** 2026-12-24

## 1. Purpose and rules

This ledger records where public factual claims originate, what kind of evidence currently supports them, and what may safely be presented. It is an editorial and engineering control, not a verification certificate.

Apply these evidence labels consistently:

- **Owner-provided:** explicitly supplied or approved by the owner; retain the approval reference where available.
- **Repository-observed:** visible in a public repository, source file, release, or commit. This proves repository content, not necessarily deployment or production use.
- **Issuer-verifiable:** a credential or status has an issuer-controlled verification URL or badge identifier.
- **Public-profile-linked:** an external profile is linked; the link alone does not prove every claim made on that profile.
- **Source-described:** a claim is present in the website's own content source but lacks independent supporting evidence in the reviewed source set.
- **Pending owner review:** wording, ownership, status, date, or public-disclosure boundary needs explicit owner confirmation.
- **Restricted:** intentionally excluded from public pages, search indexes, metadata, and machine-discovery output.

Never upgrade a claim's evidence label merely because it appears on the website. Repository presence is not proof of deployment, user adoption, production readiness, independent audit, institutional registration, or external endorsement.

## 2. Claim register

| Claim family | Current canonical source | Evidence basis currently identified | Public presentation rule | Current status |
|---|---|---|---|---|
| Personal name and professional identity | Public profile routes, `app/layout.tsx`, CV route | Owner-provided identity wording; public profile links are separately identifiable | Use the approved Arabic and English spellings consistently. Do not infer employment, seniority, or professional licensing | Owner review of final wording remains part of release |
| Academic program and study level | CV and About route content | Owner-provided academic details; no registrar document is attached to this public source map | Present as academic profile information, not as a completed degree or institutional endorsement | Source-described / owner review |
| Public social and researcher profiles | Profile links in Home, About, CV and Research | Public-profile-linked destinations (GitHub, LinkedIn, ORCID, Credly) | Link only to the exact intended profile. A profile link does not independently verify every biography or skill claim | Link destinations require final link review |
| Project names, categories, stack and contribution | `data/projects.ts` | Repository-observed where a public repository is linked; otherwise source-described or owner-provided project profile | Keep contribution wording proportional to visible code and artifacts. Do not imply deployment, users, production use, certification, or independent review without evidence | Nine current records mapped; evidence differs by project |
| Project detail, methodology and validation | Arabic project route and `ProjectDetailEnglish.tsx` | Project-specific repository links and evidence maps where present; otherwise declared methodology/acceptance criteria | Distinguish implemented behavior from proposed methodology and future roadmap. Validation text must not imply a test was run unless a record exists | Locale coverage present; project-by-project evidence review remains open |
| AEGIS-TITAN | Project data and AEGIS profile components | Owner-provided high-level project description; private implementation evidence is not part of the public ledger | Publish only approved high-level purpose and professional value. Keep internal architecture, module inventory, private roadmap, and operational details restricted | Restricted detail boundary required |
| Professional credentials | `data/credentials.ts` | Issuer, badge ID, and Credly verification URL where populated; local certificate preview is a presentation asset, not issuer verification by itself | Preserve exact credential title, issuer, date and badge destination. Do not convert a course or learning path into a professional license or degree | 9 professional records source-mapped; issuer-side availability still needs final verification |
| Workshop certificates | `data/credentials.ts` | Certificate code, issuer/program details, date and local certificate image where populated | Label as workshop/training certificates. Do not present as equivalent to professional certifications or academic degrees | 8 workshop records source-mapped; issuer confirmation varies |
| Skills and proficiency | `data/skills-directory.ts`, CV curated skills | Owner-described practice levels and supporting links where provided; the labels are self-assessment, not third-party certification | Preserve the distinction between practical use, developing practice, and learning/application. Do not infer years of experience or expert status | 44 directory entries per locale; CV remains a separate curated summary |
| Labs and practical environments | `data/labs-directory.ts`, `data/labs-directory.en.ts` | Source-described scope, tools, safety boundary and expected outputs | Present as labs, learning environments, or practice tracks. Do not imply a commercial service, deployed security product, or completed assessment without attached artifacts | 17 lab records; English details are specific to each lab; runtime review pending |
| Research proposals | `data/research-proposals.ts` | Owner-authored proposal records and planned methods/outcomes | Always identify these as proposals/plans unless a completed paper or published result is independently evidenced. Never imply peer review or publication | 13 paired Arabic/English proposal IDs |
| EduNivora and its products | `app/organizations/edunivora/page.tsx` and repository metadata | Owner-provided organization description plus observed GitHub repository visibility; product repositories have different visibility states | Keep EduNivora in the institutional section, not as a personal-project card. Label public/private repository access accurately. Avoid legal-registration, user-count, revenue, or impact claims without evidence | AcademicOS public; Al-Manar Portal and Yemen Universities system private at last repository check |
| Project images and certificate media | `public/**`, credential image paths and project visual components | Local file existence and source references; images may be illustrative rather than product screenshots | Preserve accurate alt text and image captions. Mark editorial/illustrative project artwork as illustrative, not as a screenshot of the running product | File existence checked for current certificate records; rendering and visual semantics need runtime review |
| Contact and external service claims | Contact route and public contact UI | Source configuration and code paths; Formspree and Redis are external processors/services | Do not expose secrets, internal identifiers, raw audit data, or unsupported privacy assurances. Explain third-party processing only after its terms and notice are reviewed | Formspree data-processing and disclosure review remains open |

## 3. Project evidence distinctions

For each project, keep the following separate:

1. **Identity:** name, slug, category and owner attribution.
2. **Implementation:** what is visible in source code or a reproducible artifact.
3. **Demonstration:** a live URL or screenshot, with date and exact scope.
4. **Validation:** named tests, review method, result and commit/environment.
5. **Maturity:** starting, in progress, or completed as defined by the current project lifecycle map.
6. **Limitations:** known educational, security, operational, or deployment constraints.

A public repository link proves that a repository is accessible; it does not prove that every feature described is implemented. A live demonstration proves that a URL responds at the observation time; it does not prove production readiness or security. A test file proves that test code exists; it does not prove that the test passed.

The current project catalogue contains nine records. The larger 12-project target remains a content gap until the identities and evidence for additional projects are supplied and approved. Do not fill the gap with planned concepts, duplicate repositories, or projects previously removed by owner decision.

## 4. Credential evidence distinctions

- A Credly badge ID or issuer verification URL is the preferred issuer-verifiable reference for professional credentials.
- A local image is a display copy; it is not an independent issuer validation.
- Workshop certificate codes and source images should be retained as separate evidence fields.
- Dates must remain as supplied by the issuer/owner; do not normalize ambiguous dates by guessing.
- If an issuer link is unavailable, keep the record source-described and do not label it independently verified.

## 5. Restricted and privacy-sensitive information

The following must not be copied into public content, JSON-LD, sitemap, robots metadata, OG images, or `llms.txt`:

- Private repository content, private screenshots, access tokens, OAuth secrets, session material, or operational credentials.
- Internal AEGIS-TITAN implementation details and private engineering notes.
- Personal contact/audit records, raw IP addresses, authentication identifiers, and private correspondence.
- Unredacted security evidence that exposes a third party, a vulnerable target, or an unapproved disclosure.
- Admin/CMS routes, internal API contracts, and infrastructure details that are not required for public identity presentation.

Public disclosure of a security finding requires authorization, a clear scope, safe redaction, and a disclosure-status review.

## 6. Required evidence record for future claims

Before adding or materially changing a factual claim, record:

| Field | Requirement |
|---|---|
| Claim ID | Stable identifier, e.g. `project.cryptolab-pro.validation` |
| Exact claim | The sentence or structured field intended for public display |
| Locale | Arabic, English, or locale-neutral |
| Claim owner | Person or organization responsible for accuracy |
| Source | Exact repository path, issuer URL, public artifact, or owner approval reference |
| Evidence type | Owner-provided, repository-observed, issuer-verifiable, public-profile-linked, or source-described |
| Observed date | Date the source was checked |
| Scope and limitations | What the evidence does and does not prove |
| Public status | Approved, pending review, or restricted |
| Reviewer | Person who accepted the wording and evidence |

## 7. Integration and future CMS compatibility

This ledger is provider-neutral and does not implement CMS functionality. If a future CMS is introduced, provenance fields should remain separate from public presentation fields and support:

- Stable claim identifiers and source references.
- Locale-specific wording linked to one underlying claim where appropriate.
- Evidence type, observation date, reviewer and approval status.
- Restricted/private evidence references that are never exposed by the public reader.
- Revision history and the ability to withdraw or correct a public claim without losing its audit trail.

The public website must continue to render only approved public fields. Internal evidence metadata must not be serialized into client bundles or public JSON-LD.

## 8. Open owner-review items

1. Confirm the final Arabic and English academic identity wording before release.
2. Review the nine project descriptions and contribution claims against the actual repositories/artifacts.
3. Confirm issuer-verification links and dates for all 17 credentials.
4. Confirm which skill levels should be explicitly described as self-assessed.
5. Confirm the exact public disclosure boundary for AEGIS-TITAN.
6. Supply or explicitly defer the three missing identities/evidence records in the 12-project target.
7. Review EduNivora public wording and repository-visibility labels.
8. Review Formspree privacy disclosures and retention before describing the contact flow as privacy-reviewed.

## 9. Current assessment

This first ledger is **source-mapped**, not owner-approved. It records known source locations and disclosure rules while deliberately preserving unresolved evidence gaps. No project, credential, academic, institutional, security, or performance claim is upgraded to independently verified by this document.

No application behavior, database, CMS, dependency, workflow, environment variable, production setting, or deployment was changed by creating this ledger.


## 10. Owner attribution and workflow-status interpretation — 2026-12-25

This clarification is authoritative for interpreting the evidence labels and open items in this ledger.

### 10.1 Owner attribution is not in doubt

- The site is the owner's personal professional platform. Projects and work presented as the owner's individual work retain the owner's stated authorship and contribution attribution.
- Where a project record states individual development or leadership, that is the currently owner-supplied public attribution. Do not replace it with anonymous, disputed, or third-party authorship wording.
- A source/evidence inventory is an engineering traceability aid. It is not an authorship investigation, an ownership challenge, or a reason to diminish the work.
- A repository link, local asset, or independent evidence item may add technical context; its absence does not authorize removing the owner's stated attribution.

### 10.2 Meaning of pending labels

- **Pending owner review** means a specific editorial, disclosure, date, status, or release decision has not yet been explicitly accepted. It does not mean that the owner's identity, authorship, or honesty is doubted.
- **Source-described** means the claim is present in the current content source. It is a source-location label, not a negative judgment about the claim.
- **Owner-provided** means the fact or attribution was supplied by the owner. Preserve it as the owner's statement unless the owner changes it.
- **Restricted** applies to information intentionally kept out of public display for confidentiality, privacy, or security reasons. It does not downgrade the value or legitimacy of the underlying work.
- Do not publish phrases such as “ownership unverified,” “author unknown,” “the owner may not have built this,” or equivalent insinuations merely because a technical evidence artifact is not attached.

### 10.3 Project stage wording

Use the project's declared lifecycle and the owner's preferred professional status language. Suitable descriptions include:
- Starting / initial preparation: “قيد التجهيز” / “In preparation”.
- Active work: “قيد التنفيذ” / “In progress”.
- Continued engineering: “قيد التطوير” / “In development”.
- Skill acquisition: “قيد التعلم” / “Currently learning”.
- Completed deliverable: “مكتمل” / “Completed”.

These are work-stage descriptions, not credibility ratings. Do not replace them with “unverified,” “untrusted,” “not confirmed by the owner,” or a similar label.

### 10.4 Evidence handling without content reduction

- Keep all existing project, skill, lab, research, credential, institutional and profile records unless the owner explicitly approves a change.
- When evidence is absent or a field is unclear, record the exact missing item as a documentation task and ask the owner when a decision is necessary. Do not silently delete, downgrade, or rewrite the public claim.
- Preserve bilingual meaning and contribution attribution. Any proposed factual copy change requires owner approval before it reaches public content.
- Keep internal evidence references private; do not expose private repositories, internal screenshots, credentials, personal data, or security-sensitive material.

**Status:** Governance clarification recorded. No public content or asset was changed by this amendment.


## 11. Project-by-project owner attribution map — 2026-12-25

The following map records the current nine project records from `data/projects.ts`. The owner attribution and contribution wording are preserved as supplied in the project's public content source. Repository URLs are recorded where the source provides them; a missing repository URL does not cancel the owner's attribution or remove the project from the portfolio.

| Project | Current source attribution / contribution | Current lifecycle wording | Repository/source location |
|---|---|---|---|
| AEGIS-TITAN | Independent engineering project; individual project development and leadership from concept through continued engineering and systematic improvement | `مشروع مستقل · قيد التطوير` / `Independent project · In development` | `data/projects.ts`; public profile `/projects/aegis-titan`; private implementation details remain restricted by the owner's disclosure boundary |
| CryptoLab-Pro | Individual development of the interface, cryptographic engines and analysis; source describes the current Professional Workspace iteration and its listed capabilities | `مشروع شخصي · Professional Workspace v2` | [CryptoLab-Pro repository](https://github.com/arfat-alkamly/CryptoLab-Pro) |
| Academic OS | Individual development of a cross-platform academic application and its listed modules/services | `مشروع شخصي · قيد التطوير` | [AcademicOS repository](https://github.com/arfat-alkamly/AcademicOS/tree/main) |
| CyberKey Suite Enterprise | Individual development of the desktop interface and experimental encryption/analysis engines | `مشروع شخصي · قيد التطوير` | [Cyber Master Enterprise repository](https://github.com/arfat-alkamly/Crypto_Master_Enterprise/tree/main) |
| Virtual Pentesting Lab | Owner-prepared and owner-used personal virtual learning environment for authorized security exercises | `معمل تطبيقي للتعلم` | `data/projects.ts`; no repository URL is declared in this record |
| Vulnerability Research Lab | Individual security research and analysis of an SSO flow, including technical observations and review of redirection/token handling | `بحث وتوثيق أمني` | [Vulnerability Research Lab repository](https://github.com/arfat-alkamly/Vulnerability-Research-Lab) |
| Network Security Projects | Practical network-security work covering protocols, traffic analysis and defensive monitoring tools | `تطبيقات أمن الشبكات` | `data/projects.ts`; no repository URL is declared in this record |
| Cybersecurity Portfolio | Owner-built and organized technical documentation space for cybersecurity notes, experiments, resources and work | `مشروع توثيق تقني` | `data/projects.ts`; no repository URL is declared in this record |
| Tourism Platform | Individual design and development of a tourism-content web interface using HTML, CSS and JavaScript | `مشروع تطوير ويب فردي` | `data/projects.ts`; no repository URL is declared in this record |

### 11.1 Rules for preserving this attribution

- Keep the named project and owner contribution statements intact unless the owner explicitly requests a change.
- Where a project is described as in progress, use its work-stage language (for example, “قيد التطوير”); do not translate that into doubt about authorship, authenticity, or credibility.
- A repository link is an additional source pointer, not a condition for the owner's stated authorship.
- Do not infer a team, co-author, client, commercial deployment, user count, legal registration, independent audit, or production maturity unless that specific fact is supplied and approved.
- For AEGIS-TITAN, preserve the public high-level identity and individual leadership attribution while keeping private implementation material out of public output.

**Status:** The nine current project source records and their stated attribution/stage wording are mapped. This is a source/content mapping result, not a public copy change or a runtime verification claim.
