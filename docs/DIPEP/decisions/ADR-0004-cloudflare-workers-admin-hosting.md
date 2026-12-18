# ADR-0004 — Cloudflare Workers for the Independent Admin Portal

**Status:** approved for foundation implementation · **Date:** 2026-12-19

Build the private portal as a React/Vite SPA with a Cloudflare Worker API and Workers Static Assets. Use Cloudflare CLI `cf` and typed `cloudflare.config.ts` for new Worker configuration.

Intended hostname: `arfat-admin.arfat-alkamly.workers.dev`. The workers.dev namespace exists, but no Worker has been deployed.

The app lives under `apps/admin` with an independent package/build/runtime boundary. The public Next.js/Vercel application remains unchanged. Worker logs and traces are enabled in the deployment configuration.