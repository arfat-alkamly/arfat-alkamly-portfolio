import { createRemoteJWKSet, jwtVerify } from "jose";
import { and, eq, sql } from "drizzle-orm";
import { getDatabase } from "../db/client";
import { adminAccounts, contentItems } from "../db/schema";

type Owner = { id: string; email: string; name: string | null };

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store, max-age=0" }
  });
}

function secure(response: Response, html = false): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  if (html) headers.set("Content-Security-Policy",
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.neon.tech; upgrade-insecure-requests");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

async function requireOwner(request: Request, env: Env): Promise<Owner | Response> {
  if (!env.DATABASE_URL || !env.NEON_AUTH_BASE_URL || !env.NEON_AUTH_JWKS_URL) {
    return json({ error: "ADMIN_PLATFORM_NOT_CONFIGURED" }, 503);
  }
  const authorization = request.headers.get("Authorization");
  if (!authorization?.toLowerCase().startsWith("bearer ")) return json({ error: "UNAUTHENTICATED" }, 401);
  try {
    const issuer = new URL(env.NEON_AUTH_BASE_URL).origin;
    const jwks = createRemoteJWKSet(new URL(env.NEON_AUTH_JWKS_URL));
    const { payload } = await jwtVerify(authorization.slice(7).trim(), jwks, {
      algorithms: ["EdDSA"], issuer, audience: issuer
    });
    const userId = typeof payload.sub === "string" ? payload.sub : "";
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
    if (!userId || !email || payload.emailVerified !== true || payload.banned === true) {
      return json({ error: "FORBIDDEN" }, 403);
    }
    const db = getDatabase(env.DATABASE_URL);
    const [row] = await db.select({
      id: adminAccounts.id, authUserId: adminAccounts.authUserId, email: adminAccounts.email
    }).from(adminAccounts).where(and(
      eq(adminAccounts.authUserId, userId), eq(adminAccounts.status, "active")
    )).limit(1);
    if (!row || row.email.toLowerCase() !== email) return json({ error: "OWNER_NOT_PROVISIONED" }, 403);
    return { id: row.id, email: row.email, name: typeof payload.name === "string" ? payload.name : null };
  } catch {
    return json({ error: "INVALID_SESSION" }, 401);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/health" && request.method === "GET") {
        const ready = Boolean(env.DATABASE_URL && env.NEON_AUTH_BASE_URL && env.NEON_AUTH_JWKS_URL);
        return secure(json({
          service: "arfat-admin",
          state: ready ? "awaiting-owner-provisioning" : "awaiting-runtime-secrets",
          authProvider: "neon-managed-better-auth",
          database: ready ? "configured" : "not-configured",
          publicRegistration: "disabled"
        }, ready ? 200 : 503));
      }
      if (url.pathname === "/api/admin/me" && request.method === "GET") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        return secure(json({ owner }));
      }
      if (url.pathname === "/api/admin/overview" && request.method === "GET") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        const db = getDatabase(env.DATABASE_URL);
        const contentCounts = await db.select({
          contentType: contentItems.contentType,
          status: contentItems.status,
          total: sql<number>`count(*)::int`
        }).from(contentItems).groupBy(contentItems.contentType, contentItems.status);
        return secure(json({ owner, contentCounts }));
      }
      return secure(json({ error: "NOT_FOUND" }, 404));
    }
    const response = await env.ASSETS.fetch(request);
    const isHtml = response.headers.get("content-type")?.includes("text/html") ?? false;
    const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    return secure(response, isHtml && !isLocal);
  }
} satisfies ExportedHandler<Env>;