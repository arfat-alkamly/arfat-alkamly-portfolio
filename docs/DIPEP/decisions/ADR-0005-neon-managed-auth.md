# ADR-0005 — Neon Managed Better Auth

**Status:** approved for development implementation; production security review pending · **Date:** 2026-12-19

Use Neon Managed Better Auth on development. Email/password sign-in is enabled, public sign-up is disabled, email verification is required, OTP verification is selected and sessions are revoked after password reset.

The Worker verifies short-lived EdDSA JWTs against the branch JWKS and also requires an active `admin_accounts` row matching Auth user ID and verified email. Missing, disabled or mismatched owner records are denied.

Managed Neon Auth currently does not expose MFA in its supported plugin set. This is accepted only for development implementation, not final production security acceptance. Add an approved compensating control or replace this ADR with a stronger identity design before production.

No owner account is provisioned yet; no email or credential has been guessed.