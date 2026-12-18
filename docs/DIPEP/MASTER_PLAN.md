# ARFAT ALKAMALI — DIGITAL IDENTITY PLATFORM ENGINEERING PROGRAM (DIPEP)

**Document type:** Governing master program  
**Version:** 1.0 — repository baseline edition  
**Status:** Approved strategic program; execution governed by explicit change approvals  
**Owner:** Arfat Alkamali  
**Repository:** `arfat-alkamly/arfat-alkamly-portfolio`  
**Production branch:** `portfolio`

---

## 1. Executive Vision

Transform the existing personal professional website into a secure, maintainable, bilingual **Personal Digital Identity Platform (PDIP)**. The platform must act as the authoritative digital representation of its owner, not merely as a static portfolio.

It must bring together the owner's professional identity, academic profile, biography, skills, credentials, projects, products, research, laboratories, contributions, publications and other approved evidence. It must provide a polished public experience and a private owner-only administration environment through which ordinary content operations can be completed without editing application code.

The platform must be engineered as a coherent product: documented architecture, controlled data, secure authentication and authorization, reliable media storage, validated APIs, automated tests, accessibility, responsive behavior, discoverability, observability and sustainable deployment.

**Strategic statement:** one authoritative identity, one governed content system, multiple public experiences, and a secure owner-controlled operating environment.

## 2. Project Scope

### 2.1 Included capabilities

**Public identity experience**
- Arabic and English content and navigation with correct RTL/LTR behavior.
- Professional identity, biography, academic information and career direction.
- Skills, verified credentials, projects, products, research, labs, contributions and approved achievements.
- Searchable, shareable, indexable public pages with route-appropriate metadata.
- Accessible, responsive layouts for mobile, tablet and desktop.
- Carefully controlled public/private visibility for every content type.

**Private owner administration**
- Private sign-in and owner-only access; no public registration.
- Dashboard overview and content management.
- Create, read, update, archive, restore and delete operations where appropriate.
- Draft, review, publish, unpublish and schedule-ready content lifecycle where justified.
- Arabic/English fields and translation completeness indicators.
- Media upload, replacement, metadata, alt text, organization and safe deletion.
- Validation, previews, confirmation for destructive actions, audit history and recoverability.
- Role model designed for one owner initially; do not introduce multi-tenant complexity.

**Platform foundation**
- Modular Monolith application architecture.
- Relational database and migration discipline.
- Object storage for media and documents.
- Authentication, authorization, session security and rate limiting.
- Versioned/structured internal APIs and schema validation.
- CI/CD, automated quality gates, tests, backups and operational documentation.

### 2.2 Explicit exclusions unless separately approved

- Multi-tenant SaaS, public user accounts, public registration or social networking.
- Payments, subscriptions, marketplace features or unrelated commerce.
- Microservices, Kubernetes or distributed infrastructure without demonstrated need.
- Unverified claims, fabricated metrics, invented credentials, fake testimonials or artificial project evidence.
- Importing repositories or projects whose ownership has not been confirmed.
- Publishing confidential personal data, private documents or sensitive implementation details.
- Exposing internal AEGIS-TITAN capabilities, functions, architecture, module inventory, security mechanisms or operational details. Its public description must remain high-level and approved.

### 2.3 Content integrity

Every public claim must be traceable to owner-approved information or evidence. Preserve accurate existing content. Do not silently rewrite identity, ownership, dates, project maturity or credential status. Distinguish verified credentials from participation certificates and distinguish idea, prototype, active development and released product states.

## 3. Engineering Principles

1. **Owner authority:** the owner controls identity, content and publication.
2. **Security by design:** security requirements are architecture inputs, not final polish.
3. **Privacy by default:** private administration and unpublished content remain inaccessible publicly.
4. **Modular Monolith:** explicit module boundaries inside a deployable application.
5. **Single source of truth:** structured content is managed centrally, not duplicated across pages.
6. **Evidence-led completion:** every meaningful task has reproducible verification evidence.
7. **No regression:** preserve approved designs, content, URLs, localization and merged improvements.
8. **Progressive delivery:** small, reviewable, reversible increments.
9. **Cost-aware engineering:** lean infrastructure with sound reliability and security.
10. **Accessibility and inclusion:** semantic, keyboard-operable, readable interfaces.
11. **Deterministic builds:** pinned dependencies, lockfile and reproducible CI.
12. **Documented decisions:** architecture and scope changes are recorded before implementation.

## 4. Technical Architecture

The target is a **Modular Monolith**. The initial deployment may remain a single Next.js application with clearly separated domain modules and infrastructure adapters. It must not become a collection of tightly coupled pages or a premature microservice system.

The architecture must include:
- Presentation layer: public website, private admin interface and shared design primitives.
- Application layer: use cases, commands/queries, validation and orchestration.
- Domain layer: identity/content entities, invariants, lifecycle rules and policies.
- Infrastructure layer: database, ORM/repositories, object storage, email/notification adapters if later approved, logging and external integrations.
- API boundary: authenticated, validated server endpoints/actions with consistent error contracts.
- Cross-cutting controls: authentication, authorization, audit events, rate limiting, security headers, observability and localization.

Modules must have explicit ownership and public interfaces. A module must not reach into another module's private database implementation. Cross-module changes use application contracts or documented events/interfaces. Avoid circular dependencies.

See [ARCHITECTURE_BLUEPRINT.md](./ARCHITECTURE_BLUEPRINT.md) for the detailed target blueprint and parallel development rules. Architecture is a target to validate against the current repository and provider constraints; it is not permission to install or provision services without the relevant approval.

## 5. Data and Database Strategy

Use a relational database, with PostgreSQL as the leading candidate, subject to provider, cost, backup, security and deployment compatibility review. Select an ORM only after comparing Next.js compatibility, migrations, type safety, operational maturity and portability.

Required design properties:
- Explicit entities, relationships, constraints, indexes and ownership.
- Stable identifiers; timestamps in UTC; explicit publication and lifecycle states.
- Localized fields represented consistently, with translation completeness tracked.
- Slugs unique within their relevant locale/route scope.
- Referential integrity and safe deletion policies.
- Schema migrations committed, reviewed and tested.
- Seed data separated from production data.
- No credentials or secrets in source control.
- Backup, restore and migration rollback/recovery procedures.

Likely content domains include profile, biography, education, experience, skills, credentials, projects, research, labs, contributions, media assets, localized content, publication metadata, admin identity/session, audit events and site settings. Final entities and cardinalities must be decided in Phase 1 and validated before migrations.

## 6. Administrative Dashboard Specification

The dashboard is a private owner control plane, not a second public website.

### 6.1 Access and security
- One owner account initially; no sign-up route.
- Secure authentication with strong password handling or a vetted identity provider.
- Server-side authorization on every protected read and write.
- Secure, HTTP-only, same-site cookies where cookie sessions are used.
- CSRF protections appropriate to the chosen session model.
- Rate limiting and brute-force protections.
- Session expiry, rotation, logout and revocation.
- Re-authentication for high-impact operations where appropriate.
- No reliance on hidden UI controls as authorization.

### 6.2 Dashboard capabilities
- Overview of content totals and draft/published/archived states, using real database counts only.
- Dedicated managers for each approved content domain.
- Search, filters, sorting and pagination.
- Create/edit forms with server-side validation and useful errors.
- Draft preview and publication controls.
- Archive/restore and explicit delete confirmation.
- Translation management for Arabic and English.
- Media library with file type/size validation, safe names, alt text and ownership.
- Audit trail for important changes.
- Empty, loading, error, success and permission-denied states.
- Responsive and keyboard-accessible workflows.

### 6.3 Content lifecycle
Use a deliberate lifecycle such as `DRAFT`, `PUBLISHED`, `ARCHIVED`, and optionally `SCHEDULED` only if scheduling is implemented end-to-end. Public queries must return only records explicitly eligible for publication.

## 7. Security Engineering

Apply threat modeling and defense in depth across application, data, identity, media, deployment and operational processes.

Required areas:
- Authentication, authorization and least privilege.
- Input validation, output encoding and safe rendering.
- SQL injection prevention through parameterized ORM/query interfaces.
- XSS, CSRF, SSRF, open redirect and request-smuggling considerations.
- Secure file upload: allowlists, size limits, MIME/content verification, randomized storage keys, no executable public uploads, access control and safe image processing.
- Secret management and secret scanning.
- Dependency auditing and patch policy.
- Security headers and a carefully tested Content Security Policy.
- Rate limits and abuse protections for public and admin endpoints.
- Audit logging without passwords, tokens or sensitive payloads.
- Database access restrictions, backups and restore testing.
- Error handling that does not leak internals.
- Security review before production release.

Use OWASP ASVS 5.0.0 as a verification reference, selecting applicable controls and recording evidence. Do not claim formal certification or compliance unless independently established.

## 8. International Standards and Quality Framework

Use these as engineering references and acceptance frameworks:
- **WCAG 2.2 AA** — accessibility target.
- **ISO 9241-210:2019** — human-centred design process reference.
- **ISO/IEC 25010:2023** — product quality model reference.
- **OWASP ASVS 5.0.0** — application security verification reference.
- **Schema.org** and relevant W3C specifications — structured data and web standards.

These references guide design, implementation and testing. Their mention does not imply certification, accreditation or formal conformance. Record the applicable criteria, test method, outcome and exceptions.

## 9. Performance Engineering

Performance is a product quality requirement. Establish a measured baseline before optimization, use representative mobile and desktop profiles, and measure real-user performance when telemetry is available.

Core Web Vitals target thresholds:
- LCP: at or below 2.5 seconds.
- INP: at or below 200 milliseconds.
- CLS: at or below 0.1.

Additional controls:
- Optimize images, formats, dimensions, responsive delivery and lazy loading.
- Avoid unnecessary client-side JavaScript and hydration.
- Review fonts, caching, rendering strategy and route-level bundles.
- Prevent layout shifts and expensive third-party embeds.
- Profile database queries and server response time after backend introduction.
- Track Lighthouse as a diagnostic; target 90+ in agreed categories where feasible, not as a substitute for field data.
- Record device, network, route, run count and test tool with each measurement.

No performance score is considered achieved until supported by recorded measurements.

## 10. SEO and Digital Identity Discoverability

- Correct page titles and descriptions for every route and locale.
- Canonical URLs and correct hreflang relationships.
- Accurate Open Graph and social preview metadata per page.
- Sitemap generated from public, indexable content only.
- Robots policy that excludes private/admin/API surfaces as appropriate.
- Structured data appropriate to real identity and content, without invented properties.
- Stable URLs, redirects and 404 behavior.
- Image alt text and semantic headings.
- `llms.txt` only as a supplementary discovery document, not a replacement for standard SEO.
- Search-engine verification and indexing checks where access is available.
- No indexing of drafts, private media or administration routes.

## 11. Engineering Excellence Program — 12 Quality Tracks

| Track | Weight | Main responsibility |
|---|---:|---|
| Architecture & System Integrity | 8% | Boundaries, dependency direction, data flow, maintainability |
| Code Quality | 8% | Type safety, consistency, readability, linting and review |
| Security | 10% | Threats, access control, secure data/media and vulnerabilities |
| Performance | 8% | Core Web Vitals, bundle, image, server and database performance |
| SEO | 8% | Metadata, crawlability, structured data and discoverability |
| Responsive Engineering | 8% | Mobile/tablet/desktop behavior and interaction |
| Accessibility | 8% | WCAG-oriented semantic, keyboard and assistive technology support |
| UI/UX | 8% | Coherent information architecture and usable workflows |
| Professional Content | 8% | Accuracy, clarity, localization and evidence |
| Projects & Integrity | 8% | Correct ownership, maturity, privacy and non-fabrication |
| Testing & QA | 10% | Unit, integration, E2E, regression and acceptance evidence |
| DevOps | 8% | Deterministic CI, environments, deployment and recovery |

**Total: 100%.**

Scores must be evidence-based. A score is not a substitute for a blocking acceptance requirement. Critical security, data-integrity or privacy failures cannot be averaged away.

## 12. Weighted Quality Evaluation

For each track:
- Define observable criteria and weight.
- Rate only criteria that have been inspected.
- Attach evidence links, test outputs or review records.
- Mark unknown/unmeasured criteria as not assessed rather than assuming success.
- Record blockers, accepted risks and remediation owners.
- Recalculate only after new evidence is added.

Suggested rating scale: 0 = absent/failed; 1 = major gaps; 2 = partial; 3 = meets defined baseline; 4 = strong verified implementation; 5 = excellent, repeatable and monitored. The weighted result is a progress indicator, not a release override.

## 13. Master Execution Phases

### Phase 0 — Baseline & Repository Reconciliation
Inventory source, routes, components, data, dependencies, workflows, environments, secrets exposure risks, hosting, branches, PRs, deployment behavior and existing evidence. Identify merged work, duplicated work, stale branches and ownership ambiguity. Establish measured baseline where possible. Deliver baseline report, risk register, repository map, integration inventory and initial task registry.

### Phase 1 — Architecture & Product Specification
Define product requirements, user journeys, public/private boundaries, content taxonomy, domain model, data relationships, module contracts, API contracts, authentication model, media strategy, provider selection criteria, deployment topology, threat model and acceptance plan. Deliver approved architecture decision records and specifications before foundation implementation.

### Phase 2 — Engineering Foundation
Establish deterministic dependency installation, runtime/toolchain alignment, environment configuration, code quality scripts, CI quality gates, test framework, logging/error conventions, security scanning, secret scanning and developer documentation. Reconcile existing security work without blindly merging old PRs.

### Phase 3 — Identity & Content Architecture
Define normalized content schemas and localization model; establish content lifecycle, visibility, ownership, validation and mapping from existing trusted content. Create migration/import plan with reconciliation and rollback. No unverified content is imported.

### Phase 4 — Database & Storage Foundation
Provision approved database and object storage only after provider approval. Implement schema, migrations, repositories, storage adapter, backup and restore procedures, access policies and integration tests. Keep credentials in environment/secret management.

### Phase 5 — Authentication & Admin Security
Implement owner-only authentication, session lifecycle, server-side authorization, CSRF/rate limiting, audit events and protected route/API enforcement. Verify negative access paths, not only successful login.

### Phase 6 — Complete CMS Dashboard
Deliver reusable dashboard shell and domain managers, CRUD/lifecycle, validation, search/filter/pagination, bilingual editing, media library, preview, safe deletion, audit history, empty/error/loading states and accessibility tests.

### Phase 7 — Public Platform Integration
Replace hard-coded content reads in a controlled sequence with validated public content queries. Preserve URLs, design, localization, SEO, visibility rules and existing content. Add caching/revalidation and robust fallback behavior. Keep sensitive and draft content private.

### Phase 8 — UX/UI & Accessibility Excellence
Audit and improve user journeys, responsive layouts, navigation, typography, contrast, focus, keyboard access, screen-reader semantics, forms and feedback. Preserve explicitly approved visual systems and component patterns unless a specific change is approved.

### Phase 9 — Security, Performance & Reliability
Run threat-informed security testing, dependency and secret audits, CSP integration checks, upload abuse tests, performance profiling, Core Web Vitals measurement, reliability checks, backup/restore verification and remediation.

### Phase 10 — Integration & Regression
Integrate approved work in dependency order. Run unit, integration, E2E, localization, accessibility, security, build and regression suites. Verify production-like preview behavior, protected routes, data integrity and no regressions to merged improvements.

### Phase 11 — Production Readiness
Prepare release notes, migration plan, rollback plan, environment/secret checklist, backup verification, monitoring, domain/SEO checks and final acceptance report. Deployment requires explicit production approval.

### Phase 12 — Continuous Improvement
Maintain dependency updates, security reviews, content integrity, backup drills, accessibility/performance monitoring, incident procedures, technical debt and roadmap review. Every change follows the same task/evidence/approval process.

## 14. CI/CD and Automated Quality Gates

CI must progressively enforce:
- Lockfile-based deterministic install.
- Runtime and package-manager version consistency.
- Formatting/linting and TypeScript checks.
- Unit and integration tests.
- Production build.
- Dependency vulnerability audit with documented severity policy.
- Secret scanning.
- Static security analysis where configured.
- E2E smoke and critical journey tests.
- Accessibility checks on representative routes.
- Artifact and deployment checks.

Do not add flaky or unbounded checks. Test readiness polling must use a bounded retry strategy, useful diagnostics, process cleanup and clear failure output. CI success does not replace manual review or production approval.

## 15. Performance and Quality Acceptance Criteria

Minimum release acceptance:
- No unresolved critical/high security issue without an explicitly documented, owner-approved exception and mitigation.
- No unauthorized access to admin, drafts or private media.
- No known data-loss path in core content operations.
- Migrations and backup/restore procedures verified.
- Build and mandatory CI gates pass.
- Critical public and admin journeys pass E2E.
- Arabic/English, RTL/LTR and responsive checks pass.
- Applicable WCAG 2.2 AA checks are documented, with exceptions tracked.
- Metadata, canonical, hreflang, sitemap and robots behavior verified.
- Performance measured and compared with baseline; targets and deviations documented.
- Existing approved content, links, visual patterns and merged improvements regressions checked.
- Rollback and incident response instructions exist.

## 16. Branch and Integration Strategy

- `portfolio` is the production branch and remains protected by approval.
- Use isolated task branches with one coherent scope.
- Suggested prefixes: `docs/`, `feat/`, `fix/`, `security/`, `perf/`, `test/`, `infra/`.
- Use the current independent work branch only for its approved scope; do not turn it into an unrestricted long-lived integration branch.
- Multiple branches are allowed when tasks have explicit ownership, bounded file/module scope and declared dependencies.
- Avoid concurrent edits to the same files or shared schemas without an integration owner.
- Every branch must identify its base SHA, task IDs, changed modules, contracts, tests and expected integration order.
- Rebase/merge from the latest approved base before integration; inspect conflicts semantically, not only mechanically.
- Use pull requests for review and CI. Prefer small coherent PRs.
- No direct production changes, automatic merging or automatic deployment.
- Integration and production deployment require separate approvals.

Detailed branch lanes and concurrency rules are in [ARCHITECTURE_BLUEPRINT.md](./ARCHITECTURE_BLUEPRINT.md) and [CHANGE_CONTROL_AND_HANDOFF.md](./CHANGE_CONTROL_AND_HANDOFF.md).

## 17. Protected Existing Content and Design

- Preserve existing identity facts, accurate content and owner-approved project descriptions.
- Preserve merged PR #41 performance/image work, PR #42 multilingual navigation and PR #38 security foundations unless a verified defect requires a reviewed change.
- Do not re-run already completed performance work simply because its old branch appears divergent.
- Treat the current Certificates and Projects presentation as a strong baseline, not a frozen design. The owner explicitly authorizes value-adding visual, structural, responsive, accessibility and content-presentation improvements in these sections. Changes must improve rather than diminish verified content, professional value, clarity or usability.
- Do not import uncertain projects from legacy PRs or other organizations without ownership verification.
- Do not expose internal AEGIS-TITAN technical details.
- Avoid broad refactors during foundational tasks.
- For Projects and Certificates, evaluate improvement opportunities deliberately: imagery, framing, card hierarchy, detail-page depth, responsive composition, accessibility and interaction. Record rationale and acceptance evidence; never fabricate content or remove verified value.
- Do not let design freedom bypass phase sequencing, task planning, implementation stages, comprehensive testing or merge/deployment approval gates.
- Owner-admin dashboard and owner-admin authentication remain explicitly deferred; do not start or scope their implementation until the owner reopens that topic.

## 18. Master Documentation and Continuity System

This directory is the permanent program workspace. Keep these records current:
1. **MASTER_ROADMAP** — phases, milestones, dependencies and progress.
2. **TASK_REGISTRY** — unique task IDs, scope, owner, branch, status, tests and evidence.
3. **ENGINEERING_DECISIONS** — ADRs, alternatives, rationale and consequences.
4. **INTEGRATION_REGISTRY** — branches, PRs, base/head SHAs, conflicts, approvals and merge outcomes.
5. **QUALITY_EVIDENCE** — test reports, measurements, scans, screenshots and acceptance outcomes.

No undocumented status changes. Link evidence to the exact commit/PR where possible. Update records in the same change set as the work they describe.

## 19. Session Handoff Protocol

At the end of a substantial work session or before context limits:
- Update all five registers.
- Record current branch, HEAD SHA, uncommitted state and open PRs.
- List completed tasks and evidence, including exact commands and outcomes.
- List incomplete tasks, blockers, risks and dependencies.
- Record decisions and approvals, including approvals still required.
- Identify the single next safe action.
- Produce a complete copyable handoff prompt for the next session, pointing to these repository documents and summarizing live state.
- The next session must read repository documentation and verify remote state before acting; it must not rely only on chat memory.
- Never mark a task complete based solely on a previous assistant statement.

## 20. Approval and Change Control

Approval gates are distinct:

**A — Strategic Plan:** approval of program direction and scope. Approved.

**B — Baseline Audit:** approval to inspect and document current state. Audit has begun; closeout report remains in progress.

**C — Implementation:** approval for a specific coherent set of file/code/configuration changes. Must be obtained before implementation unless the owner explicitly authorizes that exact scope.

**D — Integration:** approval to merge a reviewed branch/PR into its target. Separate from implementation approval.

**E — Production Deployment:** approval to deploy to production or alter production infrastructure/settings. Separate from merge approval.

The user's broad strategic approval does not authorize every future destructive, external, infrastructure or production action. Do not delete branches, repositories, projects, data, credentials or deployments without explicit specific approval.

## 21. Final Project Acceptance

The platform is accepted only when:
- All required scope is implemented or explicitly deferred by owner decision.
- Architecture and data documentation match implementation.
- Owner-only admin workflows and public visibility boundaries are verified.
- Content integrity and ownership are verified.
- Required tests and quality gates pass with evidence.
- Security, accessibility, SEO, responsive and performance reviews are complete.
- Backup/restore, rollback and operational procedures are tested.
- Production deployment is approved and verified.
- No critical unresolved defect or unapproved scope deviation remains.
- Handover documentation and maintenance procedures are complete.

Acceptance is a deliberate owner decision, not an automatic consequence of deployment.

## 22. Official Strategic Conclusion

DIPEP governs the transformation of the existing professional website into a durable personal digital identity platform. Work proceeds in dependency order, with modular architecture, parallelizable bounded tasks, evidence-based quality, protected existing content and explicit owner approvals.

The repository documentation is the durable source of truth across conversations and work sessions. The project must never confuse planning with implementation, implementation with verification, verification with integration, integration with deployment, or deployment with final acceptance.

**North-star outcome:** a secure, owner-controlled, bilingual and maintainable digital identity platform whose content, infrastructure and public presentation can evolve without losing integrity or control.


---

## 23. Expanded execution and verification specifications

The master plan remains the highest-level program authority. Its phase names, scope, standards, quality weights and approval gates are elaborated—not replaced—by the controlled supporting specifications:

- [PHASE_EXECUTION_SPECIFICATIONS.md](./PHASE_EXECUTION_SPECIFICATIONS.md): detailed objectives, entry conditions, ordered work packages, deliverables, dependencies, acceptance and exit criteria for Phases 0–12. Phase 0 is recorded as accepted/closed; its section is historical and does not reopen it.
- [SYSTEM_DESIGN_CONTRACTS.md](./SYSTEM_DESIGN_CONTRACTS.md): system layers, candidate bounded contexts, domain/API/media/localization contracts and required architecture diagrams.
- [SECURITY_PRIVACY_THREAT_MODEL.md](./SECURITY_PRIVACY_THREAT_MODEL.md): assets, trust boundaries, threat scenarios, data classification and security design requirements.
- [QUALITY_VERIFICATION_FRAMEWORK.md](./QUALITY_VERIFICATION_FRAMEWORK.md): measurable quality evidence, verification levels, cross-surface regression, accessibility, performance, security and acceptance reporting.

### 23.1 Traceability requirement

Every master-plan requirement must be traceable to:
1. A phase and granular task.
2. A design decision/specification where applicable.
3. One or more observable acceptance criteria.
4. A verification procedure and evidence record.
5. An owner gate where approval is required.

Gaps must be recorded as open work, not assumed complete. A supporting document cannot weaken a master-plan requirement. Where a conflict exists, stop the affected work and resolve it through documented change control.

### 23.2 Standards and claims

WCAG 2.2 AA, ISO 9241-210:2019, ISO/IEC 25010:2023, OWASP ASVS 5.0.0, Schema.org and W3C references remain engineering frameworks/targets as stated in this plan. Their inclusion does not establish certification or conformance. Only applicable criteria with recorded verification evidence may be reported as passed.

### 23.3 Design maturity and approval

Candidate architecture diagrams, entities, providers, APIs and module boundaries are proposals until their relevant ADR/specification is reviewed and approved. In particular, no database, ORM, authentication provider, object-storage provider, analytics service or deployment topology is treated as selected solely because it appears in a candidate design.

Phase 1 remains planning/design only until the owner explicitly grants Gate C for a defined implementation scope. Gate D and Gate E remain separate approvals.
