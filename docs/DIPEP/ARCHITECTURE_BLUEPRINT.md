# DIPEP — Target Architecture Blueprint

**Status:** Target architecture baseline; validate decisions in Phase 1 before provisioning or implementation.  
**Architecture style:** Modular Monolith with explicit domain boundaries.

## 1. Architecture objectives

- Keep one cohesive application and deployment initially.
- Separate domain capabilities so multiple contributors/branches can work independently.
- Prevent cross-module database and UI coupling.
- Keep infrastructure replaceable through adapters.
- Enforce owner-only administration and public/private content boundaries centrally.
- Support Arabic/English, RTL/LTR, reliable media and structured SEO.
- Avoid premature microservices and provider lock-in.

## 2. Logical system context

```text
                 Public visitors
                       |
             CDN / Web application
                       |
          +------------+-------------+
          | Next.js presentation     |
          | Public routes / Admin UI |
          +------------+-------------+
                       |
                Application layer
          +------------+-------------+
          | Use cases / validation   |
          | AuthZ / publication rules|
          +------------+-------------+
                       |
                  Domain modules
          +------------+-------------+
          | Identity | Content       |
          | Projects | Credentials   |
          | Research | Skills        |
          | Media    | Settings      |
          | Audit    | Administration|
          +------------+-------------+
                       |
              Ports / repository APIs
                       |
          +------------+-------------+
          | PostgreSQL (candidate)   |
          | Object storage           |
          | Auth/session adapter     |
          | Logging/monitoring       |
          +--------------------------+
```

The diagram is conceptual. It does not assert that any of these target services have already been provisioned.

## 3. Recommended application layers

### 3.1 Presentation
- Public localized route groups.
- Private admin route group protected on the server.
- Reusable components and design tokens.
- Forms call application interfaces; they do not implement domain rules.
- No secrets, authorization decisions or database access in client components.

### 3.2 Application
- Use cases such as create/update/publish/archive content.
- Input schemas and validation orchestration.
- Authorization checks and publication policy enforcement.
- Transaction boundaries and consistent result/error contracts.
- Cache invalidation/revalidation orchestration.

### 3.3 Domain
- Entities/value objects, lifecycle transitions and invariants.
- No dependency on Next.js, database vendor, ORM or storage SDK.
- Domain-specific policies for visibility, ownership, localization and slugs.

### 3.4 Infrastructure
- Database adapter and migrations.
- Object storage adapter.
- Authentication/session adapter.
- Email or notification adapter only if later approved.
- Logging, metrics and external service integrations.

## 4. Proposed module boundaries

| Module | Owns | Exposes |
|---|---|---|
| Identity | Public profile, biography, education, experience | Public identity queries and owner editing use cases |
| Content | Localization, publication state, shared content metadata | Content lifecycle and locale contracts |
| Projects | Projects, maturity, links, evidence references | Public project query and admin project use cases |
| Credentials | Certificates, issuers, verification links, skills earned | Public credential query and admin management |
| Skills | Skill taxonomy, proficiency claims and evidence links | Skill query and management use cases |
| Research | Research ideas, papers and approved research metadata | Public research query and admin use cases |
| Labs | Lab records and approved descriptions | Public lab query and admin use cases |
| Contributions | Verified contributions and activity records | Public contribution query and admin use cases |
| Media | Asset metadata, upload policy and storage references | Upload, replace, resolve and delete interfaces |
| Administration | Owner identity, sessions, permissions | Authentication and authorization contracts |
| Audit | Important actor/action/resource/time events | Append-only audit recording and review |
| Site Settings | Navigation, SEO defaults, contact links, global settings | Validated settings query and update use cases |

These are logical ownership boundaries. Do not create a separate deployment or database schema per module without a recorded ADR and demonstrated need.

## 5. Dependency rules

Allowed direction:

`Presentation → Application → Domain`

`Infrastructure → Application/Domain ports`

Disallowed:
- Domain importing Next.js, React, ORM or cloud SDKs.
- Client-side components importing server-only repositories or secrets.
- One module importing another module's private tables or internal files.
- Cyclic module dependencies.
- Direct storage-provider calls from arbitrary route handlers.
- Public route queries bypassing publication/visibility policies.

Cross-module collaboration must use exported contracts or application services. Use database transactions for invariants spanning multiple records; document cross-module ownership when necessary.

## 6. Data architecture

### 6.1 Candidate persistence
PostgreSQL is the preferred relational candidate. Final provider selection depends on cost, region/latency, connection pooling, backup/restore, branch workflows, access controls and deployment compatibility.

ORM selection is pending Phase 1 comparison. Evaluate migration quality, type safety, Next.js support, transaction semantics, generated client behavior, connection management and portability.

### 6.2 Entity groups
- Owner/profile and localized biography.
- Education and experience.
- Skill categories, skills and evidence.
- Credentials, issuer, verification URL and earned skills.
- Projects, status/maturity, links, media and evidence.
- Research records and research areas.
- Labs and contributions.
- Media assets and storage metadata.
- Localized content and SEO metadata.
- Site settings.
- Admin account/session metadata.
- Audit events.

Avoid a universal untyped JSON content table as the only data model. Use explicit domain structures; use JSON only for justified flexible metadata with validation.

### 6.3 Data lifecycle
- Stable IDs; UTC timestamps.
- Draft/publication/archive lifecycle.
- Explicit locale handling and fallback policy.
- Soft-delete/archive where recovery matters.
- Hard delete only where safe and approved.
- Foreign keys and unique constraints.
- Migration versioning and tested rollback/recovery strategy.
- Public queries must filter private/draft records at the server/data boundary.

## 7. Media architecture

- Store binary assets in object storage, not relational database rows.
- Store metadata and opaque storage keys in the database.
- Validate extension, MIME and actual content; enforce size limits.
- Generate random object keys; never trust user-supplied paths.
- Restrict upload and delete operations to owner authorization.
- Use safe image processing and appropriate variants.
- Store alt text, dimensions, type, size, checksum and ownership metadata where useful.
- Do not make private assets publicly addressable by predictable URLs.
- Use signed access or controlled delivery for private files.
- Ensure deletion and replacement do not break referenced content.
- Back up critical originals and document retention rules.

## 8. Authentication and authorization architecture

One owner account initially. No public registration.

- Authenticate at a trusted server boundary.
- Authorize every protected action server-side.
- Use least privilege and explicit owner policy.
- Secure cookies/session tokens and rotate/revoke sessions.
- Add rate limiting, CSRF defense and brute-force controls.
- Never treat client-side route hiding as security.
- Keep secrets outside repository and browser bundles.
- Audit sensitive admin actions without logging credentials or tokens.
- Test unauthenticated, expired-session and unauthorized requests.

The choice between a managed auth provider and application-managed auth must be an ADR, based on security, maintenance, cost and provider lock-in.

## 9. API and validation conventions

- Prefer server-side application interfaces for internal use; expose HTTP APIs only where required.
- Define schemas at trust boundaries.
- Validate both client-side for usability and server-side for security.
- Use consistent success/error envelopes and HTTP status semantics.
- Apply authentication, authorization, rate limiting and audit where relevant.
- Avoid returning database internals or sensitive fields.
- Version externally consumed contracts if public clients are introduced.
- Document cacheability and revalidation behavior.

## 10. Public/private boundary

Public:
- Only owner-approved, published, indexable content.
- Safe media and explicit public fields.
- Locale-appropriate metadata.

Private:
- Admin interface, drafts, audit events, sessions, internal evidence, unpublished media and configuration.
- Never expose through sitemap, structured data, search results, client bundles or predictable storage URLs.
- Robots exclusion is not an access-control mechanism; enforce server authorization.

AEGIS-TITAN public content must remain abstract and owner-approved. Do not publish its internal architecture, features, mechanisms, module list, operational workflow or sensitive evidence.

## 11. Deployment topology

Initial topology may consist of:
- Next.js application deployed to the approved hosting project.
- Managed PostgreSQL.
- Managed object storage.
- Secret/environment configuration per environment.
- CI pipeline and protected production branch.
- Logging and monitoring.

Provider and environment selection are pending review. Development, preview/staging and production must have separated data and secrets. Preview deployments must not gain production database access by default.

## 12. Parallel development and branch architecture

Multiple branches are expected, but parallelism must be based on module contracts and non-overlapping ownership.

### 12.1 Suggested work lanes

| Lane | Scope | Typical branch prefix |
|---|---|---|
| Architecture & documentation | ADRs, specs, diagrams, registers | `docs/` |
| Engineering foundation | CI, lint, tests, lockfile, tooling | `infra/` or `test/` |
| Data foundation | Schema, migrations, repositories | `feat/data-` |
| Identity & content domains | Domain models and use cases | `feat/domain-` |
| Authentication & admin shell | Auth, session, protected shell | `security/` or `feat/admin-` |
| CMS domain managers | Individual bounded content managers | `feat/cms-` |
| Public integration | Public read models and routes | `feat/public-` |
| Quality hardening | Security, accessibility, performance | `security/`, `perf/`, `test/` |

These are lanes, not permission to begin all lanes simultaneously. Dependencies and owner approval govern start order.

### 12.2 Branch contract (required before work)
Every branch/task must record:
- Task ID and exact objective.
- Base branch and base commit SHA.
- Branch owner.
- Allowed files/modules and explicit out-of-scope areas.
- Upstream dependencies and contracts consumed.
- Expected outputs and acceptance criteria.
- Tests to run and evidence to attach.
- Integration owner and intended target.
- Whether schema/API changes are breaking.

### 12.3 Parallel safety rules
- Do not let two branches independently redesign the same shared schema, auth boundary, global config or route contract.
- Assign one integration owner for shared contracts.
- Freeze or version contracts before dependent branches start.
- Prefer additive migrations and backward-compatible API changes.
- If shared files must change, sequence work or split the change into a dedicated foundation PR.
- Never merge based solely on clean textual diffs; run semantic integration tests.
- Rebase against the latest approved integration base before requesting merge.
- Resolve conflicts with domain owners; never accept blanket “ours/theirs” for migrations or security files.
- Track cross-branch dependencies in the task registry.
- Integrate in dependency order: foundation → schema/contracts → domain use cases → admin/public consumers → hardening.

### 12.4 Integration flow

```text
Approved production baseline
          |
   Foundation/contracts
          |
   Isolated module branches
          |
   CI + module verification
          |
   Integration branch/PR
          |
   Full regression + review
          |
   Owner integration approval
          |
   Protected production branch
          |
   Separate deployment approval
```

No integration branch may silently replace production. Production remains the protected source of truth.

## 13. Architecture decisions still pending

Create ADRs in `docs/DIPEP/decisions/` when deciding:
- Database provider and region.
- ORM and migration strategy.
- Object storage provider and delivery model.
- Authentication/session provider or implementation.
- Content localization representation.
- API conventions and validation library.
- Testing stack and browser automation.
- Observability and analytics.
- Cache/revalidation strategy.
- Deployment environment separation and backup policy.

Do not state a provider or library as selected until an ADR is approved.

## 14. Architecture acceptance checklist

- [ ] Context diagram and container/deployment view reviewed.
- [ ] Module responsibilities and dependency direction documented.
- [ ] Domain model and ERD reviewed.
- [ ] Public/private data boundaries threat-reviewed.
- [ ] Authentication and authorization model approved.
- [ ] Media lifecycle and storage security reviewed.
- [ ] API contracts and error model documented.
- [ ] Migration, backup and recovery plan documented.
- [ ] Environment and secret boundaries documented.
- [ ] Parallel branch ownership and integration order documented.
- [ ] Architecture decisions recorded as ADRs.
- [ ] No premature microservices or unnecessary infrastructure.
