import assert from "node:assert/strict";
import test from "node:test";
import worker from "../src/worker/index.ts";
import { classifyOwnerProvisioning } from "../src/domain/health.ts";

const configuredEnv = {
  DATABASE_URL: "postgresql://dipep_test:unused@localhost/neondb",
  NEON_AUTH_BASE_URL: "https://auth.example.test/neondb/auth",
  NEON_AUTH_JWKS_URL: "https://auth.example.test/neondb/auth/.well-known/jwks.json",
  NEON_AUTH_COOKIE_SECRET: "test-only-cookie-secret-that-is-not-used",
  ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) }
};

async function request(path: string, init?: RequestInit, env: Record<string, unknown> = configuredEnv) {
  return worker.fetch(new Request("https://admin.example.test" + path, init), env as never);
}

test("health endpoint reports missing runtime configuration without leaking secrets", async () => {
  const response = await request("/api/health", undefined, {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) }
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    service: "arfat-admin",
    state: "awaiting-runtime-secrets",
    authProvider: "neon-managed-better-auth",
    database: "not-configured",
    publicRegistration: "disabled"
  });
});

test("owner profile endpoint rejects unauthenticated requests before database access", async () => {
  const response = await request("/api/admin/me");
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { error: "UNAUTHENTICATED" });
});

test("overview endpoint rejects unauthenticated requests before database access", async () => {
  const response = await request("/api/admin/overview");
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { error: "UNAUTHENTICATED" });
});

test("public content rejects untrusted origins before attempting a database query", async () => {
  const response = await request("/api/public/content?type=project", {
    headers: { Origin: "https://untrusted.example" }
  }, {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) }
  });
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { error: "ORIGIN_DENIED" });
});

test("public content fails closed when the database runtime is not configured", async () => {
  const response = await request("/api/public/content?type=project", undefined, {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) }
  });
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "PUBLIC_CONTENT_UNAVAILABLE" });
});

test("public preflight rejects untrusted origins", async () => {
  const response = await request("/api/public/content", {
    method: "OPTIONS",
    headers: { Origin: "https://untrusted.example" }
  });
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { error: "ORIGIN_DENIED" });
});

test("health reports ready only when exactly one active owner is provisioned", () => {
  assert.deepEqual(classifyOwnerProvisioning(0), {
    state: "awaiting-owner-provisioning",
    ownerProvisioned: false,
    statusCode: 503
  });
  assert.deepEqual(classifyOwnerProvisioning(1), {
    state: "ready",
    ownerProvisioned: true,
    statusCode: 200
  });
  assert.deepEqual(classifyOwnerProvisioning(2), {
    state: "owner-configuration-invalid",
    ownerProvisioned: false,
    statusCode: 503
  });
});

test("health requires the private auth proxy secret as well as public endpoints", async () => {
  const { NEON_AUTH_COOKIE_SECRET: _cookieSecret, ...withoutCookieSecret } = configuredEnv;
  const response = await request("/api/health", undefined, withoutCookieSecret);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), {
    service: "arfat-admin",
    state: "awaiting-runtime-secrets",
    authProvider: "neon-managed-better-auth",
    database: "not-configured",
    publicRegistration: "disabled"
  });
});

