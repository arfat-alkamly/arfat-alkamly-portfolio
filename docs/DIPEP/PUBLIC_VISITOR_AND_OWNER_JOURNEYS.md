# DIPEP — Public Visitor & Owner Journey Specification

**Document ID:** DIPEP-P1-001-B  
**Parent:** DIPEP-P1-001 — Product definition and requirements  
**Status:** IMPLEMENTED — journey baseline prepared; detailed priorities and policy choices remain open for P1-001-D review  
**Phase:** 1 — Architecture & Product Specification  
**Authorization:** Gate B; planning and design only  
**Depends on:** DIPEP-P1-001-A (owner-reviewed)  
**Authority:** Subordinate to MASTER_PLAN.md and approved DIPEP gates

---

## 1. Purpose and journey notation

This document defines primary journeys through the public identity experience and future private owner portal. It captures user intent, entry points, main flow, alternate/error paths, expected outcomes, information boundaries and cross-surface considerations.

It is a product/design artifact, not an implementation specification for routes, APIs, database schema or authentication provider. No route, screen, endpoint or provider is approved solely by appearing here.

Actors:
- PUBLIC — unauthenticated visitor; public information only.
- OWNER — platform owner using private management capabilities.
- SYSTEM — automated system or external crawler.
- POLICY — an authorization, publication or disclosure decision required before an operation proceeds.

## 2. Shared journey principles

1. Public visitors do not need an account to inspect intentionally public identity content.
2. The owner portal is a separate trust surface, even though it belongs to the same platform.
3. Public pages expose only published, approved public projections. Drafts, private notes, administrative metadata and protected assets are excluded.
4. A language switch preserves the current content context when an equivalent translation exists; otherwise the fallback is communicated clearly and never mislabeled as a complete translation.
5. Navigation and content hierarchy remain understandable in Arabic RTL and English LTR.
6. Every journey supports mobile, tablet and desktop, keyboard navigation and assistive technologies.
7. Errors preserve safe user input, explain the next action and avoid revealing secrets or internal authorization details.
8. Destructive and publication-sensitive owner actions require clear consequences, confirmation and defined recoverability.
9. External destinations are clearly identified; this platform does not imply control over external systems.
10. No journey bypasses ownership, evidence, publication, privacy or AEGIS-TITAN disclosure rules.

## 3. Public visitor journeys

### J-PUB-01 — First-time professional identity assessment

**Actors:** Recruiter, hiring team, prospective collaborator or general visitor.  
**Intent:** Understand who the owner is, professional focus, academic background and next step.  
**Entry:** Home route, shared profile URL, search result or approved social preview.

**Main flow:**
1. Visitor opens an Arabic or English landing route.
2. Page communicates the owner's identity, professional positioning and current direction.
3. Visitor scans the biography and key capability areas.
4. Visitor navigates to relevant profile, skills, projects or credentials.
5. Visitor follows an approved contact or external profile link if relevant.

**Outcome:** Visitor forms an accurate initial understanding and can reach supporting evidence or a next action.

**Alternates:** If a localized equivalent is unavailable, offer an explicit language alternative. If a section has no published records, do not fabricate counts or claims. If an external link fails, keep the platform usable and distinguish the external failure from a platform failure.

**Information boundary:** Approved public profile fields and public contact channels only. No private account data or owner-only notes.

### J-PUB-02 — Project and product evaluation

**Actors:** Technical lead, engineering peer, recruiter or collaborator.  
**Intent:** Evaluate relevance, ownership, maturity and substance of a work item.  
**Entry:** Featured-work area, catalogue, direct detail URL, search result or external repository link.

**Main flow:**
1. Visitor opens the work catalogue and selects a record.
2. Detail page identifies the item, its owner/source, status and approved summary.
3. Visitor reviews context, objective, contribution, documented approach and available evidence.
4. Visitor follows a repository, demo or reference only when it genuinely exists and is approved.
5. Visitor returns to the catalogue or proceeds to contact.

**Outcome:** Visitor understands what the work is and what is evidenced, without confusing planned, experimental, academic or completed work.

**Alternates:** Do not show a fake demo action. Do not imply public access or ownership of a private/unavailable repository. Incomplete evidence must be qualified or the record kept unpublished. Restricted work receives only its approved public description.

**Special privacy rule:** AEGIS-TITAN public content remains high-level and owner-approved. Internal features, architecture, module inventory, security mechanisms, operational details, screenshots and sensitive evidence must not leak through cards, metadata, structured data, alt text, filenames or external links.

### J-PUB-03 — Credential and certificate review

**Actors:** Recruiter, academic reviewer or professional peer.  
**Intent:** Understand a credential and inspect its genuine supporting record.  
**Entry:** Credentials catalogue, profile summary or direct credential URL.

**Main flow:** Open catalogue → identify accurate title and issuer → open detail → review approved image, date and description where available → follow a genuine issuer verification link if one exists.

**Outcome:** Visitor can distinguish formal credentials, course completions, workshops and participation records based on accurate metadata.

**Alternates:** No issuer verification URL means no invented verification action. An unavailable image must not erase factual metadata. Unknown issuer/date/type is omitted or explicitly represented under the content policy.

**Information boundary:** Only owner-authorized certificate images and metadata; no private identifiers or hidden document metadata.

### J-PUB-04 — Academic and research exploration

**Actors:** Instructor, academic peer, student, researcher or technical community member.  
**Intent:** Explore academic path, research interests, laboratories and learning work.  
**Entry:** Academic/profile sections, research or lab catalogue, shared detail URL.

**Main flow:** Open relevant area → scan categories and status → open record → review context, objective, scope, status and evidence → follow approved references or return to related work.

**Outcome:** Visitor understands the distinction between an idea, proposal, ongoing study, lab exercise, prototype and completed research output.

**Alternates:** Incomplete or unpublished work remains private or carries a truthful status. An unavailable external reference does not block the rest of the journey.

### J-PUB-05 — Language and orientation

**Actors:** Any Arabic- or English-speaking visitor.  
**Intent:** Navigate equivalent information in the preferred language.

**Main flow:** Open localized page → choose language → resolve matching content context → update language semantics, direction, navigation and localized metadata consistently → continue browsing.

**Outcome:** Language changes are predictable, retain context when possible and do not mix RTL/LTR presentation incorrectly.

**Alternates:** If no equivalent translation exists, communicate the fallback choice and preserve content identity. Invalid locale/routes resolve safely. Mixed-language field fallback is governed by explicit rules to be defined in P1-001-C/D.

### J-PUB-06 — Contact or collaboration initiation

**Actors:** Prospective collaborator, employer, client or peer.  
**Intent:** Initiate a relevant professional conversation.  
**Entry:** Approved contact section or contact action on profile/work page.

**Main flow:** Review purpose and channels → choose owner-approved channel → if an on-platform form is offered, enter only requested information → system validates and applies abuse controls → show non-sensitive result → owner reviews through an authorized operational workflow.

**Outcome:** Clear, privacy-conscious contact path without false delivery promises.

**Alternates:** Invalid input receives actionable feedback. Rate limits/outages provide safe retry or alternate approved channel. Uncertain submission outcomes must not be reported as confirmed delivery or cause avoidable duplicate messages.

**Privacy:** Collect minimum necessary information; define retention/access in P1-001-C/D; never expose submitted messages publicly.

## 4. Owner journeys — future private portal

All journeys in this section describe future requirements. They do not authorize or implement authentication, CMS routes, database/storage, production settings or provider selection.

### J-OWN-01 — Secure owner access

**Intent:** Enter the private management portal.

**Main flow:** Navigate to approved private entry → system presents approved authentication → owner submits credentials and any required additional verification → system verifies identity and establishes protected session → redirect to dashboard or originally requested authorized destination → owner can inspect account/session state and sign out.

**Alternates and controls:**
- Invalid credentials produce generic failure without disclosing whether an account exists.
- Verification failure denies access and gives safe recovery guidance.
- Repeated attempts are rate-limited and monitored.
- Expired/revoked sessions require re-authentication.
- Unauthenticated direct requests to private resources are denied server-side.
- Public visitors never receive administrative data or capabilities.

**Security requirements to refine:** strong owner authentication, secure session lifecycle, CSRF protection where applicable, secure cookies, brute-force resistance, recovery controls, audit events and step-up verification for sensitive actions. Provider and exact factors remain undecided.

### J-OWN-02 — Dashboard orientation and work queue

**Intent:** Understand platform state and choose the next management task.

**Main flow:** Authenticated owner lands on dashboard → sees reliable summaries of content states, translation gaps, media issues and pending actions → selects a category/task → opens filtered management view → returns without losing safe context.

**Outcome:** Owner can prioritize maintenance without navigating raw data or confusing internal management state with public analytics.

**Data rule:** Counts/statuses derive from authoritative records. No fabricated or stale-as-live metrics.

### J-OWN-03 — Create and save a content item

**Intent:** Add a profile, project, credential, research, lab or other approved record.

**Main flow:** Select content type → receive type-appropriate fields and validation → enter factual information, ownership/source and evidence → supply Arabic/English content as required → save as draft → system validates and confirms persistence → record remains non-public until publication policy and explicit owner action allow it.

**Alternates:** Missing required fields, duplicate identifiers, unsupported media, validation errors or interrupted saves must be actionable and must not silently lose data.

### J-OWN-04 — Edit, review and preview

**Intent:** Correct or improve a record before public release.

**Main flow:** Open record → inspect lifecycle, locale completeness, ownership/source and evidence → edit → validate and preserve recoverable history where required → preview public representation by locale and responsive context → save draft or return to inventory.

**Alternates:** Concurrent/stale edits must not silently overwrite newer changes; detect version conflicts and offer safe resolution.

### J-OWN-05 — Publish, unpublish and archive

**Intent:** Control whether a record is publicly available.

**Main flow:** Select record → system summarizes publication consequences (locale, media and URL impact) → checks required fields, ownership/evidence, visibility and disclosure restrictions → owner explicitly confirms → system records state transition and audit event → public projection updates according to cache/revalidation policy.

**Alternates:** Failed policy checks block publication with explanation. Destructive actions require confirmation and defined recoverability. URL removal/redirect behavior follows approved SEO policy. Do not claim immediate global removal until relevant propagation is confirmed.

**Invariant:** Saving a draft never publishes it implicitly.

### J-OWN-06 — Manage translations

**Intent:** Maintain equivalent Arabic and English content.

**Main flow:** Open locale view → inspect locale and field completeness → add/edit translation → validate required fields and direction-sensitive content → preview each locale → save draft or use normal publication journey.

**Alternate:** Partial translation remains explicitly incomplete; fallback must not imply full localization.

### J-OWN-07 — Upload and manage media

**Intent:** Add, replace or organize an image/document.

**Main flow:** Select media action from authorized record → validate type, size, content and ownership → process/store through approved infrastructure → supply meaningful alt text and metadata → preview in context → attach to draft → replacement/deletion follows reference checks and recoverability rules.

**Alternates:** Reject unsafe/unsupported files; handle interrupted uploads, duplicate assets, orphaned media and referenced-asset deletion safely. Never expose storage credentials or private object paths.

### J-OWN-08 — Review audit history and recover a change

**Intent:** Understand changes and recover from accidental modification.

**Main flow:** Open history → inspect timestamp, action, actor, affected record and safe change summary → select eligible revision → preview recovery → explicitly confirm → restore as a new controlled event.

**Invariant:** Recovery does not erase the audit history.

### J-OWN-09 — Session expiry and sign-out

**Intent:** End or safely resume an administrative session.

**Main flow:** Owner signs out or session expires → system invalidates session, clears protected client state and returns to public/sign-in surface.

**Acceptance concern:** Back navigation, cached pages, copied private URLs and stale tabs must not restore access to private operations after invalidation.

### J-OWN-10 — Account recovery and security event handling

**Intent:** Recover access or respond to suspected compromise.

**Main flow:** Owner uses a pre-approved recovery channel → system verifies request and limits abuse → revokes affected sessions when appropriate → records security event → communicates result without disclosing secrets.

**Open policy:** Recovery channel, emergency access, step-up verification and notifications require explicit threat review and ADR. No recovery method is assumed or implemented here.

## 5. Shared state and policy dependencies

| Concern | Required behavior |
|---|---|
| Identity | One authoritative owner identity; collaborators and organizations remain distinct principals/owners. |
| Content lifecycle | Draft, published and archived semantics are explicit; scheduled state is optional and requires justification. |
| Visibility | Public, owner-private and restricted/internal content are never conflated. |
| Localization | Locale completeness and fallback are explicit at record/field level. |
| Evidence | Claims link to genuine evidence or remain appropriately qualified/unpublished. |
| Media | Asset access follows the owning record's visibility and publication policy. |
| Authorization | Server-side policy controls every private read/write; client-side hiding is insufficient. |
| Audit | Sensitive management actions and lifecycle transitions are traceable. |
| External links | Destination ownership and availability are not implied by this platform. |
| Errors | Safe, actionable, non-disclosing; no stack traces or secrets in public surfaces. |

## 6. Navigation and continuity expectations

- Public navigation exposes public information architecture only; owner management navigation is separate.
- Language changes retain matching content context where possible.
- Returning from detail to catalogue preserves useful safe context where practical.
- Owner workflows preserve safe unsaved input after recoverable validation errors.
- Private deep links are authorized on every request and excluded from public sitemap, metadata, search indexing and shared cache.
- External destinations are clearly identified and provide a predictable return path.
- Error, empty, loading and unavailable states are designed states, not afterthoughts.

## 7. Journey priority and sequencing

This is a planning baseline, not a reduction of Master Plan scope.

| Priority | Journeys | Reason |
|---|---|---|
| P0 | J-PUB-01, J-PUB-05 | Identity comprehension and bilingual orientation. |
| P0 | J-PUB-02, J-PUB-03 | Core professional evidence and portfolio evaluation. |
| P1 | J-PUB-04, J-PUB-06 | Academic context and collaboration. |
| P1 | J-OWN-01, J-OWN-02, J-OWN-09 | Future secure administration foundation. |
| P1 | J-OWN-03 through J-OWN-06 | Content lifecycle and localization. |
| P1 | J-OWN-07, J-OWN-08, J-OWN-10 | Media, recoverability and security operations. |

Priority informs sequencing only; all Master Plan scope remains in force.

## 8. Cross-surface impact inventory

Every future change affecting a journey must assess all applicable consumers:

- Arabic and English route/content equivalence.
- RTL/LTR layout, navigation, typography, punctuation and mixed-direction text.
- Mobile, tablet and desktop breakpoints.
- Shared public layout, navigation, footer and reusable components.
- Project and credential catalogue/detail pages.
- Research, laboratory, skills and profile sections.
- SEO title/description/canonical/OG/Twitter/structured data/sitemap/robots.
- Accessibility: keyboard, focus, labels, semantics, contrast, zoom, reduced motion and screen-reader announcements.
- Security: server authorization, sessions, CSRF, validation, rate limits, file handling, output encoding and privacy.
- Caching, CDN, stale content and publish/unpublish propagation.
- Build, CI, deployment/runtime and external integrations.
- Existing public URLs, redirects, inbound links and content preservation.

If the affected-consumer map is incomplete, stop and expand impact analysis before implementation.

## 9. Journey-level acceptance criteria

1. Each P0 public journey has defined entry, successful completion, alternate path and truthful error/empty state.
2. Core public journeys work in Arabic and English without broken context or direction.
3. Public journeys reveal no owner-only/restricted content, including indirect leakage through metadata, media or indexing.
4. Project and credential journeys preserve ownership, status and evidence accuracy.
5. Owner journeys require authenticated, server-authorized access and explicit lifecycle actions.
6. Saving a draft never makes content public implicitly.
7. Publication/unpublication follows validation, confirmation, audit and cache policy.
8. Media operations enforce file and visibility policy and preserve reference integrity.
9. Session invalidation prevents further private operations and cached protected views.
10. Errors are actionable and do not expose credentials, stack traces, internal paths or provider secrets.
11. Journeys remain usable with keyboard/assistive technology and responsive layouts.
12. External links and unavailable evidence are represented truthfully.

These are planning criteria, not verified results. Stable requirement IDs and verification cases are assigned in P1-001-D/E.

## 10. Open decisions carried forward

| ID | Decision / question | Next task |
|---|---|---|
| J-OPEN-01 | Which landing sections and calls to action are launch-critical? | Owner review; P1-001-D |
| J-OPEN-02 | Exact content categories and category-specific required fields. | P1-001-C |
| J-OPEN-03 | Default visibility and exceptions by category. | Owner review; P1-001-C |
| J-OPEN-04 | Translation completeness and field-level fallback policy. | Owner review; P1-001-C/D |
| J-OPEN-05 | Is the public contact form launch-critical, and what is its retention policy? | Owner review; P1-001-D |
| J-OPEN-06 | Owner authentication factors, recovery path and emergency access. | Threat review; P1-003-C/D |
| J-OPEN-07 | Revision retention and restore semantics. | P1-001-C / P1-002 |
| J-OPEN-08 | Scheduling, preview sharing and multi-person approval needs. | Owner review; P1-001-D |
| J-OPEN-09 | Media constraints, allowed formats, size limits, scanning and derivatives. | P1-001-D / P1-003 |
| J-OPEN-10 | Cache invalidation and unpublish propagation expectations. | P1-003-B/C |

## 11. Traceability and next dependency

This specification elaborates PRODUCT_VISION_AUDIENCES_AND_SCOPE.md, MASTER_PLAN.md, SYSTEM_DESIGN_CONTRACTS.md, SECURITY_PRIVACY_THREAT_MODEL.md and QUALITY_VERIFICATION_FRAMEWORK.md.

**Next:** P1-001-C — content taxonomy, ownership and visibility classification. Use these journeys to define what information each content type needs, who owns it, where it may appear and what evidence/publication rules apply.

No implementation, provider selection, provisioning, production setting change, PR merge or deployment is authorized by this document.
