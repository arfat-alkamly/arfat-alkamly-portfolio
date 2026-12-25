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

## 3.1 Selected OWASP ASVS 5.0.0 requirements

**Pinned standard:** OWASP ASVS `v5.0.0`, stable release. Requirement identifiers below use the version-qualified form recommended by OWASP. This is a tailored public-site subset, not a complete ASVS checklist or certification.

| Requirement | Public-site applicability | Current evidence / status |
|---|---|---|
| `v5.0.0-2.2.1` | Validate contact input against defined field formats, lengths and business limits | Code-inspected in `app/api/contact/route.ts`; boundary and malformed-payload tests pending |
| `v5.0.0-2.2.2` | Enforce validation at the trusted server layer, not only in the browser | Code-inspected; negative-path tests pending |
| `v5.0.0-2.4.1` | Protect contact submission from excessive automated calls | Account/IP/global Redis rate limits code-inspected; bypass, proxy trust and distributed-failure tests pending |
| `v5.0.0-3.3.1` | Set Secure on authentication/session cookies in production | Cookie configuration code-inspected; Preview/production Set-Cookie attributes require direct header evidence |
| `v5.0.0-3.3.2` | Set SameSite according to cookie purpose | `Lax` is code-inspected on OAuth and contact-session cookies; browser flow tests pending |
| `v5.0.0-3.3.3` | Prefer `__Host-` cookie names where applicable | Production-only `__Host-` naming is present in `lib/google-auth.ts` and applied to session/OAuth transaction cookies; code-inspected on the integration branch. Preview Set-Cookie verification remains pending |
| `v5.0.0-3.3.4` | Keep session and OAuth transaction cookies HttpOnly | Code-inspected; browser cookie verification pending |
| `v5.0.0-3.4.1` | HSTS on public responses | `next.config.ts` code-inspected; selected Preview response sampled |
| `v5.0.0-3.4.3` | CSP with explicit trust boundaries and nonce/hash protection | Nonce-based CSP code-inspected; selected Preview response sampled; test redirects, errors and API response behavior |
| `v5.0.0-3.4.4` | Prevent MIME sniffing | `X-Content-Type-Options: nosniff` code-inspected; selected Preview response sampled |
| `v5.0.0-3.4.5` | Control Referer leakage | `Referrer-Policy: strict-origin-when-cross-origin` code-inspected; selected Preview response sampled |
| `v5.0.0-3.4.6` | Prevent unintended framing | CSP `frame-ancestors 'none'` code-inspected; selected Preview response sampled |
| `v5.0.0-3.5.1` | Validate same-origin requests for sensitive browser-triggered functionality | Shared `sameOrigin` helper and contact/session use code-inspected; forged/missing Origin tests pending |
| `v5.0.0-3.5.3` | Use unsafe HTTP methods for sensitive state changes | Contact mutation is POST-only by route export; method matrix tests pending |
| `v5.0.0-4.1.1` | Return matching Content-Type for API responses | NextResponse JSON usage code-inspected; success/error response matrix pending |
| `v5.0.0-7.2.1` | Verify session tokens at a trusted backend | Session verification is server-side in `lib/google-auth.ts`; invalid/expired/tampered token tests pending |
| `v5.0.0-7.2.2` | Use dynamically generated session tokens rather than static keys as tokens | Session construction code-inspected; token entropy, rotation and signature tests pending |
| `v5.0.0-7.2.4` | Establish a new session after authentication | Current flow creates a signed session cookie after Google ID-token validation; renewal/old-session behavior tests pending |
| `v5.0.0-7.4.1` | Prevent further use after session termination | Session expiry/clearing behavior requires explicit logout, expiry and replay tests |
| `v5.0.0-8.3.1` | Enforce authorization at the trusted service layer | Contact API checks server-side session before forwarding; unauthorized request tests pending |
| `v5.0.0-10.1.2` | Bind OAuth authorization response to the initiating browser transaction | Random state, nonce and PKCE verifier cookies are code-inspected; cross-session/replay tests pending |
| `v5.0.0-10.2.1` | Protect authorization-code flow against browser-based request forgery | State check and PKCE S256 code-inspected; negative tests pending |
| `v5.0.0-10.5.1` | Reject ID-token replay using the request nonce | Nonce comparison in ID-token validation code-inspected; replay tests pending |
| `v5.0.0-10.5.3` | Validate configured issuer identity | Google issuer allowlist code-inspected; invalid issuer test pending |
| `v5.0.0-10.5.4` | Validate ID-token audience for this client | `aud` and optional `azp` checks code-inspected; wrong-audience tests pending |
| `v5.0.0-13.3.1` | Store backend integration secrets outside source/build artifacts | Source inspection found environment-variable access, not embedded secret literals; Vercel environment access/rotation evidence pending |
| `v5.0.0-14.2.1` | Keep secrets and session tokens out of URLs | OAuth uses query parameters for protocol code/state; ensure no application secret/session token is placed in URLs; inspect redirect and logging paths |
| `v5.0.0-14.2.2` | Prevent sensitive server data from being cached | Session endpoint and OAuth token fetch use `no-store`; verify every authenticated/error response and intermediary behavior |
| `v5.0.0-14.2.3` | Avoid sending sensitive data to untrusted parties | Contact messages are forwarded to Formspree and an audit record is written to Redis; processor, retention and privacy review required |
| `v5.0.0-14.3.2` | Prevent browser caching of sensitive authenticated responses | Session response uses `Cache-Control: no-store`; verify all auth/contact response paths |
| `v5.0.0-16.2.5` | Protect sensitive values in security logs | New contact audit records contain a SHA-256 account identifier, timestamp and SHA-256 IP identifier; raw email and subject are no longer written. A 30-day Redis key expiry is set/refreshed on writes. Existing records and external consumers were not inspected or purged |
| `v5.0.0-16.5.1` | Return safe generic errors without exposing internal details | Partial source inspection; force dependency and malformed-input errors in controlled tests |
| `v5.0.0-16.5.3` | Fail safely when validation or dependencies fail | Contact flow has dependency timeouts and an audit-write failure isolation path; failure-mode tests pending |

### Conditional or not applicable in the current public scope

- `v5.0.0-2.3.3` transaction atomicity: no public database-backed business transaction is currently identified.
- `v5.0.0-8.2.2` object-level authorization: no public user-owned object API is currently identified; revisit if public user data or CMS APIs are introduced.
- `v5.0.0-10.2.2` OAuth mix-up protection for multiple authorization servers: current source uses Google as the single configured identity provider; revisit if another IdP is added.
- `v5.0.0-3.7.2` external redirect allowlist: current callback failure redirect is fixed to the local Contact route; re-check if a return-url parameter is introduced.
- Password-specific ASVS requirements are not directly applicable to a first-party password form because this site delegates sign-in to Google. The relying-party OIDC requirements remain applicable.

### Explicit security/privacy gaps for owner decision

1. Production-only `__Host-` cookie naming is implemented in the integration source; Preview OAuth round-trip and Set-Cookie verification remain pending.
2. New Redis contact audit records are minimized to hashed account/IP identifiers and timestamp, with a 30-day key expiry refreshed on writes. Existing historical records, Redis access controls, and any external consumers remain unverified; this is not proof of per-record TTL.
3. Formspree is a third-party processor for contact submissions. Confirm its data handling and disclosure language before considering the contact flow privacy-reviewed.
4. Google sign-in necessity remains an owner product/privacy decision; no change is made by this assessment.

**Official standard source:** OWASP ASVS 5.0.0, pinned release and English requirement chapters:
- `https://github.com/OWASP/ASVS/tree/v5.0.0/5.0/en`
- OAuth/OIDC: `https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/0x19-V10-OAuth-and-OIDC.md`
- Web frontend: `https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/0x12-V3-Web-Frontend-Security.md`
- Session management: `https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/0x16-V7-Session-Management.md`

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

### Implementation follow-up

- The production-only `__Host-` cookie naming change from PR #59 is present in the central integration source for the contact session and Google OAuth transaction cookies; local HTTP development retains unprefixed names. All read/write/clear call sites use the shared helper. Source-inspected; Preview Set-Cookie and OAuth round-trip verification remain pending.
- The OAuth callback redirect-origin hardening and callback-configuration preflight are present in `app/api/auth/google/callback/route.ts`. The configured callback origin is used for the final redirect, production requires HTTPS, and invalid configuration is rejected before token exchange or session creation. Source-inspected only; provider/browser/Host-header verification remains pending.
- The Redis contact audit now stores hashed account/IP identifiers and timestamp, with a 30-day key-level expiry refreshed on writes. Existing records, external Redis consumers/access controls, and Formspree data-processing/disclosure questions remain unresolved.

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

## 9. Source security review update — 2026-12-24

This dated addendum supersedes earlier source-state observations in this document where they conflict. Historical Preview evidence remains historical and does not verify the current integration branch.

### OAuth cookie and contact-audit reconciliation
- Production-only __Host- cookie naming is implemented by authCookieName() in lib/google-auth.ts; session and all three OAuth transaction-cookie read/write/clear paths use the helper. Local HTTP development retains unprefixed names. Code-inspected; runtime Set-Cookie and OAuth round-trip verification remain pending.
- New Redis contact:audit records contain a SHA-256 account identifier, timestamp, and SHA-256 IP identifier. Raw email and subject are no longer included. A 30-day key-level expiry is set/refreshed after each audit write, in addition to the existing 200-entry list cap. This is not per-record TTL; old records were not deleted, and external Redis consumers/access controls were not inspected.
- The Formspree data-processing and disclosure review remains open.

### OAuth callback redirect-origin hardening
- Source review found that both OAuth callback success and failure redirects previously derived their destination origin from request.url.
- Updated app/api/auth/google/callback/route.ts to derive the post-authentication /contact destination from the configured GOOGLE_REDIRECT_URI origin instead. Production requires the configured callback URL to use HTTPS.
- If the configured callback URL is missing or invalid, the handler returns a generic 503 JSON response rather than constructing a redirect from the incoming request host.
- OAuth transaction cookies are cleared on both success and failure responses.
- Evidence: code change commit eb9db99f71bcde73e86aeb6cfb11766f0a73e66a; source update only.
- Not verified: OAuth provider round-trip, Host-header manipulation behavior in deployment, cookie emission on redirects, or browser navigation.

### Assessment boundary
This is a focused source-level hardening update, not a penetration test or ASVS compliance claim. No tests, typecheck, build, CI, Preview, browser session, or production operation was run. Re-review the configured redirect URI and Set-Cookie behavior during the scheduled verification stage.

## Contact API request-boundary and configuration review — 2026-12-24

This is a source-level review of the current integration versions of `app/api/contact/route.ts` and `lib/google-auth.ts`. It identifies verification requirements; it does not establish an exploitable vulnerability.

### Findings requiring controlled verification or remediation

1. **Historical finding — request body size (resolved in source, runtime verification pending).** The initial Content-Length-only guard was superseded by a 24,000-byte streamed-body ceiling in `app/api/contact/route.ts`. The implementation counts actual bytes before multipart parsing and returns HTTP 413 when the limit is exceeded. Runtime behavior for browser-generated multipart, missing/inaccurate Content-Length, chunked requests, and malformed boundaries remains unverified.

2. **Per-IP throttling depends on proxy-provided headers.** The route takes the first `x-real-ip` value, then falls back to the first `x-forwarded-for` value. Account and global limits are separate, but the per-IP control is only meaningful if the deployed platform reliably overwrites or sanitizes these headers. Verify the exact Vercel request-header contract in Preview and test that client-supplied forwarding headers cannot select an arbitrary rate-limit identity. Do not assume this from source inspection.

3. **Formspree endpoint has a silent fallback.** When `FORMSPREE_FORM_ID` is absent, the route uses a hard-coded form identifier. This may preserve the existing deployment, but it also means a missing production configuration does not fail closed. Confirm the intended owner-controlled endpoint and deployment configuration; then decide whether production should require an explicit environment variable. No endpoint or environment value was changed.

### Existing controls retained in source
- Same-origin validation precedes contact processing.
- A valid signed session is required; submitted email must match the verified account.
- Name, subject, and message lengths are checked.
- Account, IP, and global Redis limits are applied before forwarding.
- Formspree forwarding uses a timeout and does not expose provider response bodies.
- New audit records store hashed account/IP identifiers, timestamp, bounded list length, and a key-level expiry.

### Required verification evidence
- Enforced request byte ceiling under absent/incorrect Content-Length and chunked transfer.
- If an upstream proxy is introduced in front of Vercel, verify the preserved client-IP header and rate-limit isolation; direct Vercel header behavior is documented.
- Owner confirmation of Formspree endpoint and explicit production configuration policy.
- Negative-path tests for malformed form data, Redis failure, provider timeout/failure, and all rate-limit dimensions.

**Disposition:** no application code changed in this review. Keep these items open in S0-03; do not mark contact security complete until the evidence above is recorded.


## Contact request body ceiling implementation — 2026-12-24

Follow-up to the contact-boundary review: `app/api/contact/route.ts` now defines a 24,000-byte maximum and reads the request body through a stream reader, counting actual bytes before multipart/form-data parsing. It cancels the reader and returns HTTP 413 when the stream exceeds the limit. Missing/unsupported content types and malformed form parsing return HTTP 400. The existing Content-Length precheck remains as an early rejection, not as the sole size control.

Source-level re-fetch confirmed the stream reader, byte counter, limit constant, cancellation path, and status handling in commit `4f1c21957c7808339fc307be0afced614c712ab9`.

**Still unverified:** runtime behavior for browser-generated multipart boundaries, chunked requests, oversized streams, malformed multipart payloads, and interaction with the Vercel request-body ceiling. Keep R-11 open as implementation-pending-verification; do not claim the request boundary is security-tested. Only the upstream-proxy client-IP scenario and the Formspree fallback decision remain open.

## Authentication, outbound trust, and Vercel platform review — 2026-12-24

### Session and OAuth source hardening
- lib/google-auth.ts now rejects oversized session cookies, anything other than exactly two token segments, malformed/non-object payloads, invalid email/name types, non-integer expiry, expired sessions, and expiry windows exceeding the intended 30 minutes. Commit: e9dffc9d963fbfbf31ed85e090ffa351e64e2c46.
- Google OAuth initiation and callback responses now set no-store/no-cache and no-referrer headers. Commits: ccb1fb8c648c8b1a0ca4b4f0ccf0227e5056d8f4, 649dfac3257e350d0bb15db70dbe50bda0c78a6a.
- Google token exchange, Google JWKS retrieval, Redis REST calls, and Formspree message forwarding reject HTTP redirects. Redis REST endpoint configuration must use HTTPS and cannot embed URL credentials. Commits: a2afa86fb03e8416a7dcf81a2bc41b0d37017655, 055e8d77204dd5f1320f610b9da23215c39a2251, 28594925ee47b8b5cfb42240fed758d06f17f6c5.
- The contact request body ceiling is 24,000 bytes, measured from the actual stream before multipart parsing. The increase from 12,000 to 24,000 accommodates valid UTF-8/Unicode message content under the existing 4,000-character field limit while preserving a finite cap. Commit: 236b472d07539d9deac38b4482b1bb89372b7044.

### Vercel account/project evidence (read-only)
- Team plan reported as Hobby; project arfat, Next.js, Node runtime configured as 26.x, default function region iad1.
- Project-specific environment-variable inventory returned an empty list and zero hidden production variables. No values were decrypted. This does not conclusively exclude shared environment-variable linkage; the required names/targets still need reconciliation.
- The code references GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI, AUTH_SESSION_SECRET, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, and optional FORMSPREE_FORM_ID (the current source has a fallback form identifier).
- Project has no custom Firewall configuration; Vercel reports the default firewall applies. SSO deployment protection is enabled for all deployments except custom domains. The verified custom domain listed for the project is arfat-phi.vercel.app.
- Read-only deployment history showed Production on branch portfolio at commit 4703b81eff6bd33e253997979e92299f55516487. It also showed an automatically generated READY Preview for integration/dipep-public-site-2026-12 at commit 60139db181a5db0cc35fb186d09f4336db6a6b23. No Preview was manually created, opened, or tested in this review; the record appears from Git-linked Vercel automation after branch pushes. No Vercel settings were changed.
- GitHub Actions CI uses Node 20, while the Vercel project reports Node 26.x. This runtime parity difference remains open.

### Vercel request-header trust
Vercel's request-header documentation states that it overwrites incoming x-forwarded-for rather than forwarding a client-supplied value, and that x-real-ip is identical to it. This supports the current IP rate-limit identity when traffic reaches Vercel directly. If a separate proxy is later placed in front of Vercel, the trust chain must be reviewed; Vercel documents x-vercel-forwarded-for as the preserved alternative when x-forwarded-for may be overwritten by an upstream proxy. No client-IP code change was made.

### Remaining release gates
- Reconcile Vercel environment-variable names and Production/Preview targets, including any shared variables, without exposing secret values.
- Confirm whether automatic Preview deployments should be suppressed during the no-Preview verification pause.
- Verify OAuth round-trip, cookie attributes, session expiry/rejection, valid/oversized/malformed multipart bodies, Redis HTTPS/redirect rejection, and Formspree failure behavior in the authorized test stage.
- Decide whether production should require explicit FORMSPREE_FORM_ID instead of relying on the source fallback.
- Align Node runtime policy between Vercel and CI.
- Confirm whether default Vercel Firewall coverage is sufficient; no custom WAF rules were configured or changed.

Assessment boundary: source and account-configuration review only. No secret values were retrieved, no environment values or Vercel settings were changed, and no tests, build, CI, Preview browser validation, or production deployment were run.
### Redis rate-limit response validation — 2026-12-24
- The rate helper now rejects null, undefined, empty, non-integer, and non-positive Redis counter results instead of coercing null to zero and treating the request as allowed.
- This preserves fail-closed behavior: an invalid counter response propagates to the contact handler's service-unavailable path rather than bypassing the account/IP/global limits.
- Source commit: 0ef6a99e3f5cda88705ca175048d86eca728afa5.
- Runtime behavior against Upstash remains unverified.
### Strict Redis counter type validation — 2026-12-24
- The shared Redis helper now exposes the parsed result as unknown; the rate-limit helper accepts only a positive integer JSON number or a positive decimal-integer string. Null, booleans, objects, empty strings, malformed numeric strings, non-integers, and non-positive values throw and fail closed.
- Source commit: 09f9a00ac8d630a271fa7830d824b7298c5493bf.
- Upstash runtime response shape and failure handling remain unverified.
### Atomic contact-audit retention — 2026-12-24
- Replaced three independent Redis commands (LPUSH, LTRIM, EXPIRE) with one Lua EVAL operation. Each successful audit write now appends the minimized record, enforces the 200-entry list cap, and refreshes the 30-day key expiry atomically.
- This prevents a partial command sequence from leaving a newly written audit key without its intended trim/expiry due to an intermediate request failure.
- Source commit: 978daefe4268eb944ca00cb16af67de6483250f1.
- No live Redis operation or test was run.

## Signed-session email validator correction — 2026-12-24

A focused source review found that the email regular expression inside `getSession()` had doubled backslash escapes. In a JavaScript regular-expression literal, this changed the intended whitespace and dot matching semantics and could reject ordinary valid account addresses while failing to exclude whitespace as intended. Corrected the expression to the same conventional email-shape check already used by the Google ID-token claim validator.

- Application source: `lib/google-auth.ts`
- Source commit: `51e91148b57260b2367316d496f90d1e53164641`
- Re-fetched source confirms the session validator now uses single regex escapes.
- A static scan of the authentication, contact, middleware, and Next configuration files found no other matching doubled-escape patterns in the auth/contact paths; the one match in middleware is the intentional escaped-dot sequence inside the route-matcher string.

**Verification boundary:** no test, build, typecheck, CI, Preview, browser, OAuth round-trip, or live session check was run. Treat the correction as source-reviewed, not runtime-verified. The OAuth/session verification gate remains open.


## Contact session lifecycle review — 2026-12-24

A source-level pass over `app/api/auth/session/route.ts`, `components/ContactForm.tsx`, and `lib/google-auth.ts` confirms:

- Session status is read through a no-store endpoint and returns only the authenticated flag plus the verified email/name.
- Logout is a same-origin-protected DELETE and clears the environment-appropriate session cookie using the same `__Host-` name, `Secure`, `HttpOnly`, `SameSite=Lax`, and root path contract used at issuance.
- The client previously treated any resolved fetch as successful logout, including non-2xx responses. It now checks `response.ok`; on failure it keeps the user state and reports the failure instead of presenting a false success.
- Source commit: `814e85fb9c36ab88b481a29190bb5a4a8ddd4988`.

**Limits:** no cookie round-trip, browser logout, expired-session, cross-origin DELETE, or OAuth flow was exercised. The stateless signed session remains valid until expiry unless the browser successfully clears its cookie; no server-side revocation store is implemented. This is an architectural property, not a newly confirmed vulnerability.


## Canonical Google OAuth redirect constraint — 2026-12-24

The OAuth start and callback handlers now share `configuredGoogleRedirectUri()` from `lib/google-auth.ts`.

- Requires the exact callback path `/api/auth/google/callback`.
- Rejects URL credentials, query strings and fragments.
- In production, requires HTTPS and an origin equal to the canonical `siteUrl`.
- In local non-production use, permits HTTPS or HTTP loopback only.
- OAuth initiation, callback preflight, token exchange and post-callback return destination now use the same validated configuration.

Source commits:
- `lib/google-auth.ts`: `60caa022ce5275e1d4bf20b7398cf916e8dd63ff`
- OAuth initiation: `6fdbb604ada519f60068ea818cd89208c923c26b`
- OAuth callback: `37e90f3c38ebd1d2e743b655be11b5a649069563`

**Verification boundary:** source-only. No valid/invalid configuration matrix, Google OAuth round-trip, local development login, browser redirect, Preview or production behavior was tested. A future canonical-domain change must update `lib/site.ts` and the registered Google OAuth redirect URI together.
