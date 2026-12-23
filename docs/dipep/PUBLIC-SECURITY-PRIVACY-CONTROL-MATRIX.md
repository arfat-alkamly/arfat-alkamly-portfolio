# DIPEP — Public Security & Privacy Control Matrix

**Task:** S0-03  
**Scope:** Public website only  
**Assessment type:** Source inspection + limited Vercel Preview response verification  
**Baseline source:** `portfolio` at `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`  
**Preview sampled:** `docs/dipep-stage0-1-execution-backlog` — commit `95e92eefc779806e2136ceeed930346a116d3a9d`  
**Status:** Initial assessment; not an ASVS certification or penetration test  
**Production changes:** None

## 1. Purpose and evidence rules

This matrix maps public-facing security and privacy surfaces to review areas informed by OWASP ASVS 5.0.0. It is an engineering assessment aid, not a claim of compliance. Each row distinguishes source inspection from runtime evidence. A control is not marked verified merely because related code exists.

Evidence labels:
- **Code-inspected:** relevant source was read; behavior was not fully executed.
- **Preview-sampled:** selected responses were retrieved from the Vercel Preview.
- **Pending:** requires a dedicated test, configuration evidence, or owner decision.
- **Not in scope:** excluded from this public-site stage.

## 2. Public surface inventory

| Surface | Source locations | Observed design | Evidence / next action |
|---|---|---|---|
| Locale routing | `middleware.ts` | Explicit `/ar` and `/en` rewrites, locale cookie, canonical root redirect | Code-inspected; sampled locale routes return 200 with expected `lang` and `dir` |
| CSP | `middleware.ts` | Production nonce, strict-dynamic, explicit script/connect/frame origins, object-src none, frame-ancestors none | Code-inspected + Preview response sampled; test CSP across APIs, error paths and all route families |
| Security headers | `next.config.ts` | HSTS, nosniff, frame denial, Referrer-Policy, Permissions-Policy | Code-inspected; selected Preview HTML response contained expected headers |
| OAuth start/callback/session | `app/api/auth/**`, `lib/google-auth.ts` | State, nonce and PKCE verifier flow; callback validates state and ID token | Code-inspected only; requires controlled positive/negative integration tests |
| Contact submission | `app/api/contact/route.ts` | Same-origin validation, authenticated session, field validation, account/IP/global rate limits, Formspree forwarding, Redis audit attempt | Code-inspected only; verify abuse cases and failure behavior in isolated Preview tests |
| External links and embeds | `components/**`, page components, CSP | Credly origins are explicitly permitted; outbound links exist across profile and project pages | Partial code inspection; inventory all destinations, rel attributes, redirects and embed boundaries |
| Public content and structured data | `data/**`, `lib/structured-data.ts`, `app/layout.tsx` | Public profile, projects and credentials feed visible content and JSON-LD | Code-inspected; provenance and disclosure review remains open |
| Robots and discovery | `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts` | Public discovery endpoints exist | Preview sampled: all three endpoints returned HTTP 200; sitemap exposed 72 loc entries |
| Preview indexing | Vercel Preview response headers | Preview responses include `X-Robots-Tag: noindex` | Preview-sampled; expected protection for Preview, not proof of production indexing policy |

## 3. Initial ASVS-informed control map

The following are review domains, not a control-by-control compliance declaration. Exact ASVS 5.0.0 requirement IDs and applicability must be selected against the final public application scope before the Stage 0 exit gate.

| Review domain | Public application concern | Current evidence | Remaining verification |
|---|---|---|---|
| Architecture / trust boundaries | Locale middleware, route rewrites, API boundaries, external services | Code-inspected | Threat model redirects, middleware exclusions and trust boundaries |
| Authentication | Google OAuth start/callback/session | Code-inspected | Invalid state, replay, expired token, wrong nonce, PKCE mismatch, callback error cases |
| Session management | Session cookies and session endpoint | Code-inspected; smoke test exists in repository | Cookie flags, expiry, rotation, logout, cache behavior, CSRF resistance |
| Access control | Contact submission requires authenticated session | Code-inspected | Confirm no unintended public write paths; verify authorization on each mutation endpoint |
| Input validation | Contact fields and request origin | Code-inspected | Boundary values, malformed JSON, content types, oversized bodies, Unicode and encoding cases |
| Output encoding | React rendering and JSON-LD serialization | Code-inspected; JSON-LD escapes less-than characters | Review every unsafe HTML sink and untrusted content source |
| Error handling / logging | Contact failure handling and Redis audit attempt | Partial code inspection | Confirm secrets/PII are not logged; verify safe errors and failure isolation |
| Rate limiting / abuse | Contact account/IP/global limits | Code-inspected | Verify limits, reset windows, proxy/IP trust and distributed failure behavior |
| Cryptography | OAuth state, nonce, PKCE and ID-token validation | Code-inspected | Review algorithms, issuer/audience/expiry validation, key rotation and dependency behavior |
| Configuration | CSP and response headers | Code-inspected + selected Preview response | Verify production deployment headers, environment separation and third-party allowlist necessity |
| File/media handling | Public images and generated social images | Partial route/asset evidence | MIME, cache, size, SVG/script handling, remote image source policy |
| API / transport | Contact and OAuth endpoints | Code-inspected | Method matrix, cache controls, origin checks, response headers and abuse tests |
| Privacy | Contact form, Google login, analytics, public profile metadata | Design inspected; product decision open | Data minimization, retention, disclosures, consent and telemetry approval |
| Supply chain | npm dependencies, GitHub security workflow | Existing CI workflow inspected | Verify current audit run, lockfile/reproducibility, transitive dependency policy |
| External services | Google OAuth, Formspree, Redis, Credly | Source/config references inspected | Data flow, processor terms, secrets handling, outage behavior and minimum CSP origins |

## 4. Preview sampling evidence

The following routes were retrieved from the public-site Vercel Preview for commit `95e92eefc779806e2136ceeed930346a116d3a9d`. Each returned HTTP 200, with the expected document language/direction and canonical path in the returned HTML:

| Route | Expected document | Observed |
|---|---|---|
| `/ar` | `lang=ar`, `dir=rtl` | 200; canonical `/ar` |
| `/en` | `lang=en`, `dir=ltr` | 200; canonical `/en` |
| `/ar/projects/aegis-titan` | Arabic RTL | 200; matching canonical |
| `/en/projects/aegis-titan` | English LTR | 200; matching canonical |
| `/ar/credentials/network-defense` | Arabic RTL | 200; matching canonical |
| `/en/credentials/network-defense` | English LTR | 200; matching canonical |
| `/ar/organizations/edunivora` | Arabic RTL | 200; matching canonical |
| `/en/organizations/edunivora` | English LTR | 200; matching canonical |

Discovery endpoints sampled:
- `/sitemap.xml`: HTTP 200, XML content type, 72 `loc` entries.
- `/robots.txt`: HTTP 200, plain-text content type.
- `/llms.txt`: HTTP 200, plain-text content type.

Limitations: this was a bounded response sample, not a complete 72-route browser run. No keyboard, assistive-technology, active security, authenticated OAuth, form-submission, or production-domain test is claimed. Preview responses carried `X-Robots-Tag: noindex`, which is expected for preview deployments.

## 5. Privacy and product decisions

### Contact Google sign-in

**Status: Owner decision required.** The current contact submission flow requires an authenticated Google session while the page also exposes direct contact channels. This matrix does not recommend removing or expanding sign-in without the owner's decision.

Before deciding, compare:
1. Abuse prevention and rate-limit effectiveness.
2. Visitor friction and accessibility.
3. Data collected from visitors and retention.
4. Whether direct contact channels already meet the intended use case.
5. Operational cost and failure modes of OAuth.

### Analytics and telemetry

**Status: Deferred.** Do not add PostHog, session replay, heatmaps, or new client telemetry during this task. Any future RUM/error telemetry requires an explicit data-minimization and privacy review, a documented event allowlist, retention decision, and reversible rollout.

### Public disclosure boundaries

- Do not expose private evidence, credentials, access tokens, internal architecture secrets, or non-public project details.
- Keep AEGIS-TITAN confidential implementation details outside public routes and machine-discovery files.
- Public claims about ownership, institutional roles, certification, deployment, and project maturity must be traceable to owner-provided facts or public evidence.
- Responsible-disclosure contact instructions must not promise response times or bounty terms that have not been approved.

## 6. Priority verification backlog

| ID | Action | Priority | Completion evidence |
|---|---|---|---|
| SEC-01 | Build OAuth negative-test matrix (state, nonce, PKCE, token claims, expiry, replay) | High | Automated isolated Preview tests |
| SEC-02 | Exercise contact API origin, auth, validation, rate-limit and dependency-failure paths | High | Test report with request/response evidence |
| SEC-03 | Verify CSP and security headers across representative pages, API errors and redirects | High | Captured headers and regression checks |
| SEC-04 | Inventory all external destinations, embeds and media origins | Medium | URL inventory with purpose and owner |
| SEC-05 | Review privacy notice, contact data retention and Google sign-in necessity | High | Explicit owner decision and documented data flow |
| SEC-06 | Select exact applicable ASVS 5.0.0 requirements and record exclusions | High | Requirement-to-evidence matrix |
| SEC-07 | Review dependency audit and reproducible install strategy | Medium | CI evidence and dependency policy |
| SEC-08 | Perform controlled passive DAST on Preview after scope confirmation | Medium | ZAP report; no production active scan |

## 7. Change impact and rollback

This deliverable is documentation-only:
- No application code, workflow, dependency, Vercel setting, environment variable, DNS record, database, or production behavior changes.
- No authentication, contact, analytics, or security control has been modified.
- Rollback: revert this document-only commit/PR.
- Follow-up implementation must have its own impact analysis and isolated tests.

## 8. Assessment conclusion

The source contains several meaningful defensive controls, including nonce-based CSP, security headers, OAuth state/nonce/PKCE handling, same-origin contact checks, authentication, validation and rate limits. These are **observed design controls**, not proof that every control is effective or ASVS-compliant.

S0-03 remains **in progress** until the negative-path tests, exact ASVS applicability mapping, production response verification, and owner privacy decisions are complete.
