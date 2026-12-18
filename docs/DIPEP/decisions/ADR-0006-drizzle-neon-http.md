# ADR-0006 — Drizzle with Neon Serverless HTTP

**Status:** approved for development implementation · **Date:** 2026-12-19

Use Drizzle ORM with the Neon serverless HTTP driver for Worker queries. Keep schema definitions in TypeScript and SQL migrations in Git.

HTTP transport avoids long-lived PostgreSQL socket pools across Worker requests. The app uses the dedicated runtime role; controlled migration operations use the Neon owner role. No Hyperdrive resource is required for this HTTP-based access path.

Multi-step write workflows must explicitly review transaction requirements; HTTP query transport is not a substitute for interactive transactions.