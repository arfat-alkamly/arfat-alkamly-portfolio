import { defineConfig } from "cf/config";
import * as worker from "./src/worker/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "arfat-admin",
    entrypoint: worker,
    compatibilityDate: "2026-12-19",
    compatibilityFlags: ["nodejs_compat"],
    assets: { binding: "ASSETS", notFoundHandling: "single-page-application", runWorkerFirst: true },
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 1 },
      traces: { enabled: true, headSamplingRate: 0.1 }
    },
    vars: {
      NEON_AUTH_BASE_URL: "https://ep-still-morning-bhglkwie.neonauth.c-10.eu-central-1.aws.neon.tech/neondb/auth",
      NEON_AUTH_JWKS_URL: "https://ep-still-morning-bhglkwie.neonauth.c-10.eu-central-1.aws.neon.tech/neondb/auth/.well-known/jwks.json"
    }
  }
});