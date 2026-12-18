# DIPEP — Quality & Verification Framework

**Purpose:** turn the master plan's quality tracks and standards into measurable, repeatable verification.  
**Authority:** subordinate to `MASTER_PLAN.md`; execution cadence governed by `EXECUTION_METHODOLOGY.md`.

## 1. Governing principles

- Quality claims require current evidence tied to an exact commit, environment and scope.
- Unknown or unmeasured means NOT ASSESSED, not PASS.
- Automated checks complement, but do not replace, manual and user-journey review.
- A weighted score never overrides a blocking security, privacy, data-integrity or critical accessibility defect.
- Test depth is risk-based and stage-gated: task guardrails, module completion, phase acceptance, cross-phase integration and final program acceptance.
- Reuse evidence only when commit, environment, tool version, route/device and test scope still match.

## 2. Quality track scorecard

The master-plan weights remain unchanged and total 100%.

| Track | Weight | Minimum evidence classes |
|---|---:|---|
| Architecture & System Integrity | 8% | Context/container/module diagrams, dependency review, contract tests |
| Code Quality | 8% | Typecheck, lint, review, complexity/maintainability findings |
| Security | 10% | Threat model, applicable ASVS controls, negative authorization tests, dependency/secret scans |
| Performance | 8% | Reproducible Lighthouse diagnostics, field CWV when available, bundle/image/server profiling |
| SEO | 8% | Route/locale metadata matrix, canonical/hreflang, sitemap/robots, structured-data validation |
| Responsive Engineering | 8% | Viewport/device matrix, interaction checks, screenshots and regression review |
| Accessibility | 8% | Automated scans, keyboard checks, semantic review, assistive-technology/manual evidence |
| UI/UX | 8% | Journey walkthroughs, task completion, feedback/error/empty states, design review |
| Professional Content | 8% | Source/owner provenance, editorial accuracy, localization review |
| Projects & Integrity | 8% | Ownership and maturity validation, evidence mapping, privacy checks |
| Testing & QA | 10% | Unit, contract, integration, E2E, regression and acceptance reports |
| DevOps | 8% | Deterministic build, CI gates, environment controls, backup/restore and release evidence |

### Rating scale

0 = absent/failed; 1 = major gaps; 2 = partial; 3 = meets defined baseline; 4 = strong verified implementation; 5 = excellent, repeatable and monitored. Use N/A only with rationale; use NOT ASSESSED for missing evidence. Report score, evidence coverage and blockers separately.

Weighted score formula:

`Weighted score = Σ(track rating ÷ 5 × track weight)`

Do not calculate a definitive program score while critical tracks are unassessed. Report the coverage denominator and exclusions.

## 3. Verification levels and triggers

| Level | Trigger | Required scope | Exit evidence |
|---|---|---|---|
| Fast guardrail | Every meaningful code/config change | Typecheck/lint/targeted tests/schema/build/security check as relevant | Command, version, commit and result |
| Unit/module | Coherent module completed | Unit, contract, focused integration and negative cases | Test report and known limitations |
| Phase acceptance | Phase work package/phase reaches completion boundary | Phase-specific acceptance matrix and affected regressions | Consolidated phase report |
| Cross-phase integration | Contracts/data flows connect multiple phases | Integration, migration, E2E and cross-surface regression | Candidate commit and integration report |
| Final acceptance | Program release candidate | Full end-to-end, security, accessibility, performance, recovery and content integrity | Final acceptance dossier |

Expensive full-system suites must not be run after every tiny edit. Equally, a module must not be used as a foundation by dependent work before its necessary focused checks pass.

## 4. Required cross-surface regression matrix

Apply relevant rows to every change; mark N/A with rationale.

| Surface | Minimum review |
|---|---|
| Locale | Arabic/RTL and English/LTR; locale switching; translated labels/content |
| Viewport | Mobile, tablet and desktop; touch and keyboard |
| Shared UI | All importing routes; navigation, layout, shared tokens and components |
| Projects/Credentials | Cards, details, images, links, factual content and owner-approved presentation |
| SEO | Titles, descriptions, canonical, hreflang, OG/Twitter, sitemap, robots and structured data |
| Accessibility | Keyboard, focus, semantics, labels, contrast, error announcements and reduced motion |
| Security/privacy | Public/private data, authorization, headers, storage URLs, logs and cache boundaries |
| Performance | Bundle, images, fonts, layout shift, server/data queries and cache behavior |
| Build/deployment | Supported runtime, deterministic install, CI, environment variables and preview behavior |
| Integrations | Credly or other external embeds, contact/rate-limit services and approved providers |

## 5. Accessibility verification

Reference target: WCAG 2.2 AA. This is an engineering target, not a certification claim.

Verification must include:
- Automated accessibility scan on representative routes and states.
- Full keyboard journey for navigation, forms, dialogs, menus and dashboard workflows.
- Visible focus and logical focus order; no keyboard traps.
- Semantic headings, landmarks, names/roles/values and accessible labels.
- Text and non-text contrast review.
- Error identification and status feedback.
- Zoom/reflow and responsive behavior.
- Reduced-motion behavior where motion is used.
- RTL/LTR reading order and mixed-direction content.
- Manual assistive-technology-oriented review for critical journeys.

Automated scans alone cannot establish WCAG conformance. Record tool/version, route, viewport, state, findings and manual checks.

## 6. Performance verification

Reference targets from the master plan:
- LCP ≤ 2.5 seconds.
- INP ≤ 200 milliseconds.
- CLS ≤ 0.1.
- Lighthouse ≥ 90 as a diagnostic target where feasible.

For every reported measurement, record:
- Exact commit and deployment/preview URL.
- Route, locale, viewport/device profile.
- Tool and version.
- Network/CPU conditions and run count.
- Raw result and aggregation method.
- Lab versus field measurement distinction.
- Date and known limitations.

Do not claim Core Web Vitals pass from a single Lighthouse run. Use field data at the appropriate 75th percentile when sufficient real-user data exists; otherwise state that field data is unavailable.

## 7. Security verification

Use OWASP ASVS 5.0.0 as a control reference. Select applicable requirements by application risk and architecture; maintain a control-to-test map. Do not claim formal certification.

Minimum areas include:
- Authentication and session lifecycle.
- Server-side authorization and object ownership.
- Input validation, output encoding and injection resistance.
- CSRF, XSS, SSRF, open redirects and rate limiting as applicable.
- File upload validation and private media access.
- Secrets, dependency vulnerabilities and security headers/CSP.
- Audit logging and sensitive-data redaction.
- Data isolation, backup and recovery.
- Error handling and information disclosure.

For every security finding, record severity, affected asset, exploit preconditions, reproduction, impact, remediation, retest and residual risk. Critical/high issues block acceptance unless explicitly dispositioned through owner risk acceptance; legal/privacy obligations cannot be waived by a score.

## 8. SEO and content-integrity verification

For each public route and locale, verify:
- Unique title and description.
- Canonical URL and reciprocal locale alternates where applicable.
- Route-specific Open Graph/Twitter URL, title, description and image.
- Correct indexability and sitemap inclusion.
- No drafts, private pages or private media in public discovery surfaces.
- Structured data reflects only verified facts.
- Stable route, redirects, 404 and internal links.
- Image references and meaningful alt text.

Content integrity checks:
- Owner/source provenance exists.
- Project ownership and maturity are accurate.
- Credentials are correctly classified.
- No fabricated numbers, testimonials, screenshots or outcomes.
- AEGIS-TITAN public description does not expose internal features, architecture, modules, mechanisms or operational evidence.

## 9. Evidence record schema

Each evidence record should contain:
- Evidence ID and linked task/requirement/quality track.
- Exact commit SHA and PR/branch where relevant.
- Test/measurement name, command or procedure.
- Tool/version and environment.
- Route, locale, viewport/device and test data where relevant.
- Expected result and actual result.
- PASS / FAIL / PARTIAL / NOT ASSESSED.
- Artifact/log/screenshot/report link.
- Timestamp and reviewer.
- Limitations, defect IDs and retest reference.

Evidence must be immutable in meaning: append a new record for a retest; do not rewrite a failed historical result as if it had passed.

## 10. Defect severity and disposition

| Severity | Typical meaning | Default handling |
|---|---|---|
| Critical | Unauthorized access, material private-data exposure, data loss/corruption, exploitable severe compromise | Stop progression; remediate and retest |
| High | Major security weakness, broken core journey, serious accessibility blocker, major content/privacy regression | Block phase acceptance unless explicit documented owner risk decision is appropriate |
| Medium | Important feature degradation or meaningful quality gap with workaround | Fix before dependent/release boundary or formally defer |
| Low | Minor visual/content issue with limited impact | Prioritize and track; may be deferred with rationale |

Every defect needs reproduction, scope/impact, root-cause hypothesis, owner, severity, fix commit and retest evidence. Risk acceptance must include expiry/review date and compensating controls where applicable.

## 11. Release and phase acceptance report

The report must state:
1. Scope and exact candidate commit.
2. Requirements/tasks included and excluded.
3. Test matrix and results.
4. Quality-track ratings and evidence coverage.
5. Security/privacy/accessibility findings.
6. Performance measurements and conditions.
7. Localization/responsive/SEO/content-integrity results.
8. Open defects and accepted/deferred risks.
9. Rollback/recovery readiness.
10. Reviewer recommendation and required owner gate.

No phase is VERIFIED solely because a report exists; its criteria must have passed with evidence.
