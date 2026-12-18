# DIPEP — Security, Privacy & Threat Modeling Baseline

**Status:** Design baseline for Phase 1; not an implementation or certification claim.  
**Authority:** `MASTER_PLAN.md`; detailed controls must be approved through ADRs and phase plans.

## 1. Purpose

Define a repeatable threat-modeling method and initial security/privacy boundaries for the Personal Digital Identity Platform. This document identifies design concerns, not confirmed vulnerabilities or implemented controls. Revalidate it as architecture and providers are selected.

## 2. Assets to protect

- Owner identity and authentication factors.
- Admin sessions, recovery mechanisms and authorization decisions.
- Draft, unpublished and private content.
- Personal contact details and sensitive documents.
- Media originals, derivatives, metadata and storage access tokens/URLs.
- Database records, backups, migrations and encryption keys.
- Audit events and operational logs.
- Deployment credentials, API keys, environment variables and CI tokens.
- Integrity of public identity claims, credentials, projects and ownership attribution.
- Availability and integrity of the public platform.

## 3. Actors and trust boundaries

Potential actors:
- Anonymous public visitor.
- Search crawler and social preview fetcher.
- Authenticated owner.
- Unauthorized or compromised account/session.
- Malicious visitor submitting forms or files.
- External content/embed/provider service.
- Developer/CI automation and deployment platform.
- Database/object-storage provider and support plane.

Trust boundaries to model:
1. Public browser ↔ public application.
2. Public application ↔ private application/admin functions.
3. Admin browser ↔ authenticated server operations.
4. Application ↔ database.
5. Application ↔ object storage/media processing.
6. Application/CI ↔ external providers.
7. CI/deployment ↔ preview and production environments.
8. Production ↔ backups/logging/monitoring.

No client-side visibility toggle, hidden route, robots directive or obscure URL is an authorization boundary.

## 4. Initial threat scenarios and required design controls

| ID | Threat scenario | Primary security properties | Required design/verification |
|---|---|---|---|
| TH-01 | Anonymous user reaches admin data or operation | Confidentiality, authorization | Server-side authorization on every read/write; unauthenticated negative tests |
| TH-02 | Owner session stolen, fixed or replayed | Identity, session integrity | Secure cookie/session design, rotation, expiry, revocation, re-authentication for sensitive actions |
| TH-03 | Cross-site request triggers owner action | Request integrity | CSRF defense appropriate to session model; origin/token tests |
| TH-04 | User-controlled content executes script | Confidentiality, integrity | Context-aware output encoding, safe rich-text policy, CSP defense-in-depth, XSS tests |
| TH-05 | Malicious upload abuses processing or public delivery | Availability, integrity, confidentiality | Allowlist, size limits, content/MIME verification, safe processing, randomized keys, isolated delivery |
| TH-06 | Draft/private record leaks through API, cache, sitemap or metadata | Confidentiality | Explicit public projections, authorization, cache partitioning, indexability tests and direct-URL denial |
| TH-07 | Object reference manipulation exposes another asset | Authorization | Ownership checks on every asset operation; opaque identifiers are not authorization |
| TH-08 | Injection through search/filter/form input | Integrity, confidentiality | Server validation, parameterized queries, abuse limits and negative tests |
| TH-09 | Secrets leak through repository, CI output or logs | Confidentiality | Secret manager, least-privilege tokens, scanning, redaction and rotation procedure |
| TH-10 | Preview environment accesses production data | Isolation | Separate credentials/resources; deny-by-default; verify preview configuration |
| TH-11 | Backup, migration or delete causes irreversible data loss | Availability, integrity | Backup/restore drills, migration review, retention and recovery plan |
| TH-12 | Third-party embed/script compromises page or leaks visitor data | Confidentiality, integrity | Provider inventory, minimal permissions, CSP compatibility, privacy review and fallback |
| TH-13 | Rate abuse exhausts application/provider resources | Availability | Per-route rate limits, quotas, timeouts, abuse telemetry and graceful failure |
| TH-14 | Incorrect owner attribution or fabricated content harms identity integrity | Integrity, reputation | Provenance, owner approval, content review and immutable evidence references |

This list is a starting register, not exhaustive. Add threats when new data flows, providers, endpoints or privileged actions are introduced.

## 5. Data classification and handling

Use these classes during requirements and schema design:

| Class | Examples | Default handling |
|---|---|---|
| Public | Approved biography, public projects, published credentials | Publish only after owner approval; validate fields and metadata |
| Private | Drafts, internal notes, unpublished media, dashboard content | Server authorization; exclude from public APIs, sitemap, search and public cache |
| Sensitive | Authentication secrets, recovery data, private documents, personal contact details not approved for publication | Minimize collection; restrict access; never log; encrypt in transit and at rest through selected platform controls |
| Operational | Logs, audit events, metrics, deployment metadata | Minimize payload; redact secrets/personal data; restrict access and define retention |

Classification is field- and asset-specific. A content record may contain both public and private fields; never serialize a full database entity directly to a public response.

## 6. Identity and authorization design requirements

- One owner account initially; no public registration unless separately approved.
- Define owner identity proofing and recovery before choosing authentication implementation.
- Enforce authorization on the server for every protected operation and record-level object.
- Deny by default; least privilege.
- Separate authentication (who) from authorization (what they may do).
- Define session rotation, expiry, revocation, logout and concurrent-session policy.
- Re-authenticate for high-impact actions where justified.
- Prevent account enumeration and avoid verbose auth errors.
- Do not treat a contact-form session or public session as admin authentication.
- Do not rely on obscurity, frontend route guards or hidden controls.

## 7. Media and file security requirements

- Accept only business-justified file types and size limits.
- Verify actual file content; do not trust filename or browser MIME alone.
- Generate storage keys server-side; do not use user filenames as paths.
- Store original and transformed assets with explicit ownership and visibility.
- Prevent executable content from being served in an executable context.
- Process images with resource limits and safe libraries.
- Use private delivery or short-lived authorized access for non-public assets.
- Delete/replace assets with reference checks and recovery policy.
- Test malformed, oversized, mismatched and unauthorized uploads.

## 8. Logging, audit and privacy

Audit important authentication, authorization, content publication, deletion, media and configuration actions. Logs must not contain passwords, tokens, session cookies, recovery codes or full sensitive payloads. Define retention, access, export and deletion behavior before production.

Privacy review must cover data minimization, purpose, public disclosure, third-party processing, retention and user-visible contact channels. Do not add analytics or tracking without explicit design and owner approval.

## 9. Security verification mapping

During Phase 1, create a control matrix referencing applicable OWASP ASVS 5.0.0 requirements. For each selected requirement record:
- ASVS identifier and version.
- Applicability and rationale.
- Design control and responsible module.
- Verification procedure and expected result.
- Evidence location and result.
- Exception, compensating control, owner and review date.

Do not claim ASVS certification or formal compliance. The framework is used as a verification reference.

## 10. Security decision gates

Before implementation:
- Approve authentication/session model.
- Approve public/private data model and media visibility.
- Approve secrets and environment strategy.
- Approve provider/data-region choices where relevant.
- Approve audit and recovery requirements.

Before production:
- Complete threat-informed tests.
- Review unresolved vulnerabilities and accepted risks.
- Verify backup/restore and incident response.
- Confirm least-privilege production access.
- Obtain explicit production approval.

## 11. Residual risk handling

Every accepted risk must record scenario, affected asset, likelihood, impact, rationale, compensating controls, owner, expiry/review date and trigger for reopening. Critical privacy/security risks cannot be waived by a weighted quality score. Reassess the threat model after material architecture, provider, authentication, storage or data-flow changes.
