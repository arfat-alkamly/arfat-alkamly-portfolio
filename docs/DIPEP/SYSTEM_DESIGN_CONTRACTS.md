# DIPEP — System Design & Contract Specification

**Status:** Phase 1 design workspace; decisions remain pending unless explicitly marked APPROVED in the decision register.  
**Authority:** `MASTER_PLAN.md` and approved ADRs.

## 1. Design objectives

The platform is a personal digital identity product with:
- Bilingual public experiences (Arabic RTL and English LTR).
- A governed set of owner-approved identity and portfolio content.
- A private owner-only administration control plane, planned for later phases.
- A maintainable modular monolith unless evidence justifies a different architecture.
- Strict separation between public projections and private management data.

This document defines what must be designed and reviewed. It does not select a database, ORM, authentication provider, object-storage provider or analytics service.

## 2. System context

### External actors and systems
- Public visitors and search/social crawlers.
- Owner using public and private interfaces.
- GitHub repository and CI automation.
- Hosting/deployment platform.
- Future approved relational database.
- Future approved object storage/media delivery.
- Existing or future third-party embeds/integrations, subject to review.

### Context boundary
The application owns product rules, publication decisions, validation, authorization and public response shaping. External providers supply infrastructure capabilities; they must not become the source of product authorization rules.

## 3. Logical layers

| Layer | Responsibility | Must not |
|---|---|---|
| Presentation | Public pages, admin UI, reusable accessible components, locale-aware interaction | Own security decisions or directly access persistence |
| Application | Use cases, orchestration, validation, authorization coordination, transactions | Leak provider-specific details into domain |
| Domain | Entities, invariants, lifecycle and publication policies | Depend on framework, database or UI |
| Infrastructure | Database/storage adapters, external providers, logging and delivery | Bypass application/domain policies |
| Contract boundary | Validated request/response schemas and stable module interfaces | Expose internal entities or secrets |

Enforce dependency direction toward domain/application abstractions. Avoid circular imports and direct cross-module repository access.

## 4. Candidate bounded contexts

These are candidate boundaries to validate against the Phase 1 domain model, not a frozen implementation mandate.

| Context | Responsibility | Candidate content |
|---|---|---|
| Identity Profile | Owner's public identity and professional summary | Profile, biography, education, experience |
| Portfolio Content | Work and proof of capability | Projects, products, research, labs, contributions |
| Credentials | Verifiable qualifications and participation records | Credential, issuer, date, verification reference |
| Skills & Taxonomy | Structured capabilities and classification | Skills, categories, proficiency evidence |
| Localization | Language variants and translation state | Locale, localized fields, completeness |
| Media | Asset metadata, ownership and delivery policy | Images, documents, derivatives, alt text |
| Publication | Visibility, lifecycle and public eligibility | Draft, published, archived, optional scheduled |
| Administration & Identity | Owner authentication, sessions and authorization | Owner account, session, policy |
| Audit & Operations | Security-relevant history and operational signals | Audit event, system setting, health signal |

Phase 1 must decide whether any contexts should be combined or split; avoid unnecessary micro-modules.

## 5. Domain design requirements

For every entity specify:
- Business meaning and stable identifier.
- Owner/aggregate boundary.
- Required/optional attributes and validation.
- Relationships/cardinality and referential integrity.
- Lifecycle and legal state transitions.
- Localization strategy.
- Visibility and publication rules.
- Audit/history needs.
- Deletion/archive/retention behavior.
- Invariants and error conditions.

Candidate lifecycle:
- DRAFT: private and not publicly queryable.
- PUBLISHED: public only when all publication policy checks pass.
- ARCHIVED: not public; recoverability follows owner policy.
- SCHEDULED: optional; include only if scheduling is implemented end-to-end with timezone and publication guarantees.

Do not add states solely because a dashboard might someday display them.

## 6. Public and private contract separation

Public read models must be purpose-built allowlists. Never return persistence entities wholesale.

Public contracts must:
- Include only owner-approved published fields.
- Exclude internal IDs where not needed, audit data, drafts, private notes, session data and storage secrets.
- Apply locale and canonical URL rules.
- Include safe media references and alt text.
- Have documented cacheability and invalidation.

Private administrative contracts must:
- Require server-side authentication and authorization.
- Validate input on the server.
- Return safe errors without stack traces or provider internals.
- Record appropriate audit events.
- Enforce ownership and lifecycle transitions.
- Avoid exposing secrets or unrelated personal data.

## 7. API and error contract requirements

For every endpoint/server action, specify:
- Stable operation ID and owning module.
- Purpose and allowed caller.
- Authentication and authorization policy.
- Request schema, bounds and validation.
- Response schema and field classification.
- HTTP status semantics where HTTP is used.
- Error code, safe message and retryability.
- Rate-limit and idempotency behavior where needed.
- Audit requirements.
- Cache behavior.
- Compatibility and versioning expectations.

Use a consistent error taxonomy such as validation, unauthenticated, forbidden, not found, conflict, rate limited and internal failure. Exact envelope and library are pending ADR.

## 8. Integration contracts

- Modules communicate through declared application interfaces, not private tables/repositories.
- Define transaction boundaries and consistency expectations.
- Define events only where asynchronous decoupling is justified; do not introduce a message broker without need.
- Prefer backward-compatible additive changes.
- Database migrations must be coordinated with readers/writers and deployment order.
- Public caches must never serve private or draft data.
- Media deletion must account for content references and recovery.
- External provider failure must have bounded timeout, safe fallback and observable error behavior.

## 9. Data and migration contract

Phase 1 must specify:
- Conceptual/logical model and entity relationships.
- Stable identifiers and uniqueness scopes.
- UTC timestamp policy and explicit timezone handling for scheduled behavior.
- Referential integrity and deletion policy.
- Localization and slug uniqueness.
- Index/query needs based on expected workflows, not speculative scale.
- Migration sequencing and compatibility.
- Seed/test data separation.
- Backup, restore, retention and recovery requirements.
- Data export/portability expectations.

Physical schema and provider-specific decisions are approved separately.

## 10. Media lifecycle contract

Define states and ownership from upload to deletion:
1. Upload request authorized and bounded.
2. Server validates file type, content, size and ownership.
3. Asset is processed safely in an isolated/resource-bounded path.
4. Metadata and access classification are persisted.
5. Publication policy determines public or private delivery.
6. Replacement preserves reference integrity and rollback options.
7. Deletion checks references, retention and recovery policy.

Public URLs must not be predictable authorization mechanisms. Private assets require access control or short-lived delivery credentials.

## 11. Localization and route contract

- Arabic and English are first-class locales.
- Direction is derived from locale at the appropriate layout boundary.
- Route identity, canonical and hreflang relationships are explicit.
- Missing translation behavior is documented; do not silently mix languages in critical content.
- User-generated/owner-entered mixed-direction text must be rendered safely.
- Locale changes preserve equivalent route context where a translation exists.
- Date, number and timezone formatting must be locale-aware.

## 12. Observability contract

Define structured, privacy-aware logs and operational signals:
- Request correlation ID.
- Operation/module and outcome.
- Latency and error category.
- Security-relevant event type.
- Provider dependency health where appropriate.

Do not log secrets, cookies, tokens, full sensitive payloads or private media URLs. Analytics and visitor tracking require separate owner approval and privacy review.

## 13. Architecture diagrams required for Phase 1

Produce and review:
- System context diagram.
- Container/deployment diagram.
- Module/bounded-context diagram with dependency direction.
- Public visitor journey and owner admin journey.
- Authentication/session sequence.
- Content publication and public-read sequence.
- Media upload/processing/delivery sequence.
- Data ERD (conceptual and logical).
- CI/CD and environment trust-boundary diagram.

Diagrams must match the written contracts and identify unresolved components as proposed, not implemented.

## 14. ADR process

Each significant decision receives a sequential ADR under `docs/DIPEP/decisions/` with:
- Title, status, date and decision owner.
- Context and constraints.
- Decision drivers and evaluation criteria.
- Options considered, including no-change.
- Security, privacy, cost, operational and portability consequences.
- Chosen option and rationale, or explicit pending status.
- Follow-up tasks and review triggers.

Statuses: PROPOSED, APPROVED, REJECTED, SUPERSEDED. Never rewrite historical rationale silently; supersede with a new ADR.

## 15. Phase 1 design review checklist

- [ ] Product requirements and journeys approved.
- [ ] Content taxonomy and visibility classification approved.
- [ ] Domain glossary, entities, invariants and ERDs reviewed.
- [ ] Module boundaries and dependency direction reviewed.
- [ ] Public/private contract separation reviewed.
- [ ] API/error and validation conventions reviewed.
- [ ] Authentication/session and authorization design threat-reviewed.
- [ ] Media lifecycle and access model reviewed.
- [ ] Localization and route contract reviewed.
- [ ] Deployment/environment trust boundaries reviewed.
- [ ] Backup, recovery and migration strategy documented.
- [ ] Security/privacy threat model reviewed.
- [ ] Requirement-to-design-to-test traceability complete.
- [ ] Open decisions and risks explicitly recorded.
- [ ] Owner Gate C approval obtained before implementation.
