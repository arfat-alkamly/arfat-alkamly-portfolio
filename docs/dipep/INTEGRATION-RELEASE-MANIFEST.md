# DIPEP — Unified Integration Release Manifest

**Integration branch:** `integration/dipep-public-site-2026-12`  
**Production branch:** `portfolio` (unchanged)  
**Release posture:** Integration assembly only — not approved for production deployment.

## Purpose

This branch is the single assembly point for the selected DIPEP public-website work. The final Vercel deployment must be produced from this combined branch state after all selected changes have been incorporated together. A restored Vercel build allowance must never be used to deploy only the most recent feature branch or an incomplete subset.

## Integration rules

1. Keep feature work isolated in its own pull request until it is ready to be incorporated.
2. Incorporate each approved PR into this branch in a recorded order; preserve its source PR and commit references.
3. Resolve overlapping changes against the combined branch, not independently against stale snapshots of `portfolio`.
4. Do not merge this branch into `portfolio` or deploy it to production until the owner authorizes release.
5. Do not treat GitHub Actions success as a substitute for a future unified Preview review.
6. No Vercel plan upgrade, paid build purchase, DNS change, environment change, or production operation is authorized by this manifest.

## Current assembly record

| PR | Workstream | Current state | Notes |
|---|---|---|---|
| #47 | Approved public-site engineering plan | Merged into integration | Merge commit `3381e8b5f2f40c77b5f03785f0f36577127690ac` |
| #48 | Stage 0/1 execution backlog | Open | Retains its dependency on #47; not yet in integration |
| #49 | Security and privacy controls | Open | Documentation dependency chain |
| #50 | CMS portability and exit contract | Open | Documentation dependency chain |
| #51 | Content source-of-truth map | Open | Documentation dependency chain |
| #57 | Route/component/data map | Open | Documentation dependency chain |
| #58 | Measured baseline and risk register | Open | Documentation dependency chain |
| #60 | Live Stage 0 evidence update | Open | Depends on the baseline documentation chain |
| #52 | Unique project SEO metadata | Open | Code change; CI previously reported successful |
| #53 | Accessibility corrections | Open | Code change; CI previously reported successful |
| #54 | Credential image optimization | Open | Code change; CI previously reported successful |
| #55 | Avoid duplicate PR builds | Open | CI change; CI previously reported successful |
| #56 | Localized SEO descriptions | Open | Code change; CI previously reported successful |
| #59 | Host-prefixed authentication cookies | Open | Security change; CI previously reported successful; Preview OAuth verification remains outstanding |

## Vercel capacity constraint

The current Vercel Preview blocker is a build-rate/plan limit, not evidence of a failed application build. Until Preview capacity is available, continue source-level assembly and independent GitHub workflow work without repeatedly triggering Vercel builds. Once capacity returns, create or use one Preview for this complete integration branch and validate the combined release candidate there. Only after that unified review should a production release be considered.

## Verification policy

Per the current execution instruction, this assembly step does not initiate additional tests. Existing CI evidence is recorded as historical evidence only; it does not certify the combined integration branch. The integrated release remains unverified until the later unified verification stage.

## Current snapshot

- Integration branch created from `portfolio` baseline `a2d5b71665fc88e3b69d418a09ea0da4d8e46478`.
- PR #47 is the only item currently merged into this branch.
- No application code from PRs #52–#56 or #59 has been merged into this branch yet.
- Production branch and production deployment have not been changed.
