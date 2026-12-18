import { createRemoteJWKSet, jwtVerify } from "jose";
import { neon } from "@neondatabase/serverless";
import { and, desc, eq, ilike, or, sql as drizzleSql } from "drizzle-orm";
import { getDatabase } from "../db/client";
import { adminAccounts, contentItems, contentTranslations } from "../db/schema";
import { contentCreateSchema, validateContentPayload } from "../domain/content";

type Owner = { id: string; authUserId: string; email: string; name: string | null };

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
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; img-src 'self' data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.neon.tech; upgrade-insecure-requests");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}
async function readJson(request: Request): Promise<unknown> {
  try { return await request.json(); } catch { return null; }
}
function databaseError(error: unknown): Response {
  const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
  if (["23505","23514","23503","22P02"].includes(code)) return json({ error: "CONTENT_CONFLICT_OR_CONSTRAINT" }, 409);
  return json({ error: "INTERNAL_ERROR" }, 500);
}

async function requireOwner(request: Request, env: Env): Promise<Owner | Response> {
  if (!env.DATABASE_URL || !env.NEON_AUTH_BASE_URL || !env.NEON_AUTH_JWKS_URL) {
    return json({ error: "ADMIN_PLATFORM_NOT_CONFIGURED" }, 503);
  }
  const authorization = request.headers.get("Authorization");
  if (!authorization?.toLowerCase().startsWith("bearer ")) return json({ error: "UNAUTHENTICATED" }, 401);

  let payload;
  try {
    const issuer = new URL(env.NEON_AUTH_BASE_URL).origin;
    const jwks = createRemoteJWKSet(new URL(env.NEON_AUTH_JWKS_URL));
    const verified = await jwtVerify(authorization.slice(7).trim(), jwks, {
      algorithms: ["EdDSA"], issuer, audience: issuer
    });
    payload = verified.payload;
  } catch {
    return json({ error: "INVALID_SESSION" }, 401);
  }

  const userId = typeof payload.sub === "string" ? payload.sub : "";
  const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
  if (!userId || !email || payload.emailVerified !== true || payload.banned === true) {
    return json({ error: "FORBIDDEN" }, 403);
  }

  try {
    const db = getDatabase(env.DATABASE_URL);
    const [row] = await db.select({
      id: adminAccounts.id, authUserId: adminAccounts.authUserId, email: adminAccounts.email
    }).from(adminAccounts).where(and(
      eq(adminAccounts.authUserId, userId), eq(adminAccounts.status, "active")
    )).limit(1);
    if (!row || row.email.toLowerCase() !== email) return json({ error: "OWNER_NOT_PROVISIONED" }, 403);
    return { id: row.id, authUserId: row.authUserId, email: row.email, name: typeof payload.name === "string" ? payload.name : null };
  } catch {
    return json({ error: "AUTHORIZATION_STORE_UNAVAILABLE" }, 503);
  }
}

async function listContent(request: Request, env: Env): Promise<Response> {
  const owner = await requireOwner(request, env);
  if (owner instanceof Response) return owner;
  const url = new URL(request.url);
  const locale = url.searchParams.get("locale") === "en" ? "en" : "ar";
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit")) || 30));
  const offset = Math.min(10000, Math.max(0, Number(url.searchParams.get("offset")) || 0));
  const conditions = [];
  const type = url.searchParams.get("type");
  const status = url.searchParams.get("status");
  const search = url.searchParams.get("search")?.trim();
  if (type) conditions.push(eq(contentItems.contentType, type));
  if (status) conditions.push(eq(contentItems.status, status));
  if (search) conditions.push(or(ilike(contentItems.slug, "%" + search + "%"), ilike(contentTranslations.title, "%" + search + "%"))!);
  const db = getDatabase(env.DATABASE_URL);
  const rows = await db.select({
    id: contentItems.id, contentType: contentItems.contentType, slug: contentItems.slug,
    ownershipBasis: contentItems.ownershipBasis, visibility: contentItems.visibility,
    status: contentItems.status, featured: contentItems.featured, sortOrder: contentItems.sortOrder,
    version: contentItems.version, updatedAt: contentItems.updatedAt,
    title: contentTranslations.title, summary: contentTranslations.summary, locale: contentTranslations.locale
  }).from(contentItems).leftJoin(contentTranslations, and(
    eq(contentTranslations.contentId, contentItems.id), eq(contentTranslations.locale, locale)
  )).where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(contentItems.updatedAt)).limit(limit).offset(offset);
  return json({ items: rows, limit, offset });
}

async function getContent(request: Request, env: Env, id: string): Promise<Response> {
  const owner = await requireOwner(request, env);
  if (owner instanceof Response) return owner;
  const db = getDatabase(env.DATABASE_URL);
  const [item] = await db.select().from(contentItems).where(eq(contentItems.id, id)).limit(1);
  if (!item) return json({ error: "NOT_FOUND" }, 404);
  const translations = await db.select().from(contentTranslations).where(eq(contentTranslations.contentId, id));
  return json({ item, translations });
}

async function createContent(request: Request, env: Env, owner: Owner): Promise<Response> {
  if (!sameOrigin(request)) return json({ error: "ORIGIN_DENIED" }, 403);
  const parsed = contentCreateSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: "VALIDATION_FAILED", issues: parsed.error.issues }, 422);
  const input = parsed.data;
  const payloadCheck = validateContentPayload(input.contentType, input.payload);
  if (!payloadCheck.success) return json({ error: "PAYLOAD_VALIDATION_FAILED", issues: payloadCheck.error.issues }, 422);
  const id = crypto.randomUUID();
  const operationId = crypto.randomUUID();
  const snapshot = JSON.stringify({
    id, contentType: input.contentType, slug: input.slug, ownershipBasis: input.ownershipBasis,
    visibility: input.visibility, status: input.status, featured: input.featured,
    sortOrder: input.sortOrder, payload: input.payload, version: 1, translations: input.translations
  });
  const sql = neon(env.DATABASE_URL);
  const queries = [
    sql`INSERT INTO content_items
      (id,content_type,slug,ownership_basis,visibility,status,featured,sort_order,payload,payload_version,version,last_operation_id)
      VALUES (${id},${input.contentType},${input.slug},${input.ownershipBasis},${input.visibility},${input.status},
      ${input.featured},${input.sortOrder},${JSON.stringify(input.payload)}::jsonb,1,1,${operationId})`,
    ...input.translations.map(t => sql`INSERT INTO content_translations
      (id,content_id,locale,title,summary,body,seo_title,seo_description,translation_status)
      VALUES (${crypto.randomUUID()},${id},${t.locale},${t.title},${t.summary ?? null},
      ${JSON.stringify(t.body)}::jsonb,${t.seoTitle ?? null},${t.seoDescription ?? null},${t.translationStatus})`),
    sql`INSERT INTO content_revisions (content_id,version,snapshot,changed_by_auth_user_id,change_summary)
      VALUES (${id},1,${snapshot}::jsonb,${owner.authUserId},${input.changeSummary ?? "Initial content creation"})`,
    sql`INSERT INTO audit_events (actor_auth_user_id,action,entity_type,entity_id,outcome,request_id,metadata)
      VALUES (${owner.authUserId},'content.create','content',${id},'success',${request.headers.get("cf-ray") ?? operationId},
      ${JSON.stringify({contentType:input.contentType,slug:input.slug})}::jsonb)`
  ];
  try {
    await sql.transaction(queries);
    return json({ id, version: 1, status: input.status }, 201);
  } catch (error) { return databaseError(error); }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/health" && request.method === "GET") {
        const ready = Boolean(env.DATABASE_URL && env.NEON_AUTH_BASE_URL && env.NEON_AUTH_JWKS_URL);
        return secure(json({
          service: "arfat-admin", state: ready ? "awaiting-owner-provisioning" : "awaiting-runtime-secrets",
          authProvider: "neon-managed-better-auth", database: ready ? "configured" : "not-configured",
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
          contentType: contentItems.contentType, status: contentItems.status,
          total: drizzleSql<number>`count(*)::int`
        }).from(contentItems).groupBy(contentItems.contentType, contentItems.status);
        return secure(json({ owner, contentCounts }));
      }
      if (url.pathname === "/api/admin/content" && request.method === "GET") return secure(await listContent(request, env));
      if (url.pathname === "/api/admin/content" && request.method === "POST") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        return secure(await createContent(request, env, owner));
      }
      const itemMatch = url.pathname.match(/^\/api\/admin\/content\/([0-9a-f-]{36})$/i);
      if (itemMatch && request.method === "GET") return secure(await getContent(request, env, itemMatch[1]));
      return secure(json({ error: "NOT_FOUND" }, 404));
    }
    const response = await env.ASSETS.fetch(request);
    const isHtml = response.headers.get("content-type")?.includes("text/html") ?? false;
    const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    return secure(response, isHtml && !isLocal);
  }
} satisfies ExportedHandler<Env>;