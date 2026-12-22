import { createRemoteJWKSet, jwtVerify } from "jose";
import { hashPassword } from "better-auth/crypto";
import { handleAuthProxyRequest } from "@neon/auth/server";

type Env = {
  DATABASE_URL?: string;
  NEON_AUTH_BASE_URL?: string;
  NEON_AUTH_JWKS_URL?: string;
  NEON_AUTH_COOKIE_SECRET?: string;
  ASSETS: { fetch(request: Request): Promise<Response> };
};
import { neon } from "@neondatabase/serverless";
import { and, asc, desc, eq, ilike, or, sql as drizzleSql } from "drizzle-orm";
import { getDatabase } from "../db/client.ts";
import { adminAccounts, auditEvents, contentItems, contentRevisions, contentTranslations } from "../db/schema.ts";
import { archiveSchema, contentCreateSchema, contentTypes, contentUpdateSchema, publishSchema, validateContentPayload } from "../domain/content.ts";
import { publicBodyKeys, publicPayloadKeys, pickKeys } from "../domain/public-content.ts";
import { classifyOwnerProvisioning } from "../domain/health.ts";

type Owner = { id: string; authUserId: string; email: string; name: string | null };

let jwksCache: { url: string; value: ReturnType<typeof createRemoteJWKSet> } | null = null;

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
  headers.set("X-Permitted-Cross-Domain-Policies", "none");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  if (html) headers.set("Content-Security-Policy",
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; img-src 'self' data: blob:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://*.neon.tech; upgrade-insecure-requests");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("Origin");
  const safeMethod = ["GET", "HEAD", "OPTIONS"].includes(request.method);
  return origin ? origin === new URL(request.url).origin : safeMethod;
}
async function readJson(request: Request): Promise<unknown> {
  try { return await request.json(); } catch { return null; }
}

async function digestAttemptKey(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function authProxy(request: Request, env: Env): Promise<Response> {
  if (!env.NEON_AUTH_BASE_URL || !env.NEON_AUTH_COOKIE_SECRET || !env.DATABASE_URL) {
    return secure(json({ code: "AUTH_PROXY_NOT_CONFIGURED" }, 503));
  }
  if (!sameOrigin(request)) return secure(json({ code: "ORIGIN_DENIED" }, 403));

  const url = new URL(request.url);
  const authPath = url.pathname.slice("/api/auth".length) || "/";
  const isPasswordSignIn = request.method === "POST" && authPath === "/sign-in/email";
  const isPasswordReset = request.method === "POST" && authPath === "/request-password-reset";
  let attemptKey: string | null = null;

  if (isPasswordSignIn || isPasswordReset) {
    const body = await request.clone().json().catch(() => null) as { email?: unknown } | null;
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    if (email) {
      if (isPasswordReset) {
        try {
          const db = neon(requireDatabaseUrl(env));
          const [owner] = await db`SELECT email FROM admin_accounts
            WHERE role = 'owner' AND status = 'active' LIMIT 1`;
          if (!owner || String(owner.email).toLowerCase() !== email) {
            return secure(json({ status: true }));
          }
        } catch {
          return secure(json({ code: "PASSWORD_RESET_UNAVAILABLE" }, 503));
        }
      }
      const ip = request.headers.get("cf-connecting-ip")
        ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
        ?? "unknown";
      const kind = isPasswordReset ? "password-reset" : "password-sign-in";
      attemptKey = await digestAttemptKey(kind + "|" + ip + "|" + email);
      try {
        const db = neon(requireDatabaseUrl(env));
        const [lock] = await db`SELECT locked_until FROM admin_login_attempts
          WHERE attempt_key = ${attemptKey} AND locked_until > now() LIMIT 1`;
        if (lock?.locked_until) {
          const retrySeconds = Math.max(1, Math.ceil((new Date(String(lock.locked_until)).getTime() - Date.now()) / 1000));
          return secure(new Response(JSON.stringify({
            code: isPasswordReset ? "RESET_RATE_LIMITED" : "LOGIN_LOCKED",
            message: "Too many authentication requests. Try again later.",
            retryAfterSeconds: retrySeconds
          }), {
            status: 429,
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "no-store, max-age=0",
              "Retry-After": String(retrySeconds)
            }
          }));
        }
      } catch {
        return secure(json({ code: "LOGIN_GUARD_UNAVAILABLE" }, 503));
      }
    }
  }

  let upstream: Response;
  try {
    // Use Neon Auth's maintained server proxy rather than a hand-written
    // upstream fetch. It applies the required proxy headers, session-cookie
    // handling, and JWT response processing consistently.
    upstream = await handleAuthProxyRequest({
      request,
      path: authPath.replace(/^\/+/, ""),
      baseUrl: env.NEON_AUTH_BASE_URL,
      cookieSecret: env.NEON_AUTH_COOKIE_SECRET,
      sessionDataTtl: 300,
      sameSite: "lax"
    });
  } catch {
    return secure(json({ code: "AUTH_PROVIDER_UNAVAILABLE" }, 503));
  }

  if (attemptKey) {
    try {
      const db = neon(requireDatabaseUrl(env));
      if (isPasswordSignIn && upstream.status === 401) {
        const [attempt] = await db`INSERT INTO admin_login_attempts
          (attempt_key, failed_attempts, window_started_at, locked_until, updated_at)
          VALUES (${attemptKey}, 1, now(), NULL, now())
          ON CONFLICT (attempt_key) DO UPDATE SET
            failed_attempts = CASE
              WHEN admin_login_attempts.window_started_at < now() - interval '15 minutes'
                OR admin_login_attempts.locked_until <= now()
              THEN 1 ELSE admin_login_attempts.failed_attempts + 1 END,
            window_started_at = CASE
              WHEN admin_login_attempts.window_started_at < now() - interval '15 minutes'
                OR admin_login_attempts.locked_until <= now()
              THEN now() ELSE admin_login_attempts.window_started_at END,
            locked_until = CASE
              WHEN (CASE
                WHEN admin_login_attempts.window_started_at < now() - interval '15 minutes'
                  OR admin_login_attempts.locked_until <= now()
                THEN 1 ELSE admin_login_attempts.failed_attempts + 1 END) >= 5
              THEN now() + interval '15 minutes' ELSE NULL END,
            updated_at = now()
          RETURNING failed_attempts, locked_until`;
        if (attempt?.locked_until) {
          return secure(new Response(JSON.stringify({
            code: "LOGIN_LOCKED",
            message: "Five failed sign-in attempts. Try again in 15 minutes.",
            retryAfterSeconds: 900
          }), {
            status: 429,
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "no-store, max-age=0",
              "Retry-After": "900"
            }
          }));
        }
      } else if (isPasswordSignIn && upstream.ok) {
        await db`DELETE FROM admin_login_attempts WHERE attempt_key = ${attemptKey}`;
      } else if (isPasswordReset && upstream.ok) {
        await db`INSERT INTO admin_login_attempts
          (attempt_key, failed_attempts, window_started_at, locked_until, updated_at)
          VALUES (${attemptKey}, 1, now(), NULL, now())
          ON CONFLICT (attempt_key) DO UPDATE SET
            failed_attempts = CASE
              WHEN admin_login_attempts.window_started_at < now() - interval '15 minutes'
                OR admin_login_attempts.locked_until <= now()
              THEN 1 ELSE admin_login_attempts.failed_attempts + 1 END,
            window_started_at = CASE
              WHEN admin_login_attempts.window_started_at < now() - interval '15 minutes'
                OR admin_login_attempts.locked_until <= now()
              THEN now() ELSE admin_login_attempts.window_started_at END,
            locked_until = CASE
              WHEN (CASE
                WHEN admin_login_attempts.window_started_at < now() - interval '15 minutes'
                  OR admin_login_attempts.locked_until <= now()
                THEN 1 ELSE admin_login_attempts.failed_attempts + 1 END) >= 3
              THEN now() + interval '15 minutes' ELSE NULL END,
            updated_at = now()`;
      }
    } catch {
      return secure(json({ code: "LOGIN_GUARD_UNAVAILABLE" }, 503));
    }
  }

  return secure(new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: upstream.headers
  }));
}
function requireDatabaseUrl(env: Env): string {
  if (!env.DATABASE_URL) throw new Error("DATABASE_NOT_CONFIGURED");
  return env.DATABASE_URL;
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
    // Managed Neon Auth sets both JWT iss and aud to the Auth URL's origin.
    const issuer = new URL(env.NEON_AUTH_BASE_URL).origin;
    if (!jwksCache || jwksCache.url !== env.NEON_AUTH_JWKS_URL) {
      jwksCache = { url: env.NEON_AUTH_JWKS_URL, value: createRemoteJWKSet(new URL(env.NEON_AUTH_JWKS_URL)) };
    }
    const verified = await jwtVerify(authorization.slice(7).trim(), jwksCache.value, {
      algorithms: ["EdDSA"], issuer, audience: issuer
    });
    payload = verified.payload;
  } catch {
    return json({ error: "INVALID_SESSION" }, 401);
  }

  const userId = typeof payload.sub === "string" ? payload.sub : "";
  const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
  if (!userId || !email || payload.banned === true) {
    return json({ error: "FORBIDDEN" }, 403);
  }

  try {
    const db = getDatabase(requireDatabaseUrl(env));
    const [row] = await db.select({
      id: adminAccounts.id, authUserId: adminAccounts.authUserId, email: adminAccounts.email
    }).from(adminAccounts).where(and(
      eq(adminAccounts.authUserId, userId), eq(adminAccounts.role, "owner"), eq(adminAccounts.status, "active")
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
  const requestedTypes = (url.searchParams.get("types") ?? "").split(",").map(value => value.trim()).filter(Boolean);
  const status = url.searchParams.get("status");
  const search = url.searchParams.get("search")?.trim().slice(0, 160);
  const validStatuses = ["draft", "review", "published", "archived"];
  if (requestedTypes.some(value => !contentTypes.includes(value as typeof contentTypes[number]))) {
    return json({ error: "INVALID_CONTENT_TYPE_FILTER" }, 400);
  }
  if (type && !contentTypes.includes(type as typeof contentTypes[number])) {
    return json({ error: "INVALID_CONTENT_TYPE_FILTER" }, 400);
  }
  if (status && !validStatuses.includes(status)) return json({ error: "INVALID_CONTENT_STATUS_FILTER" }, 400);
  if (requestedTypes.length) {
    conditions.push(requestedTypes.length === 1
      ? eq(contentItems.contentType, requestedTypes[0])
      : or(...requestedTypes.map(value => eq(contentItems.contentType, value)))!);
  } else if (type) conditions.push(eq(contentItems.contentType, type));
  if (status) conditions.push(eq(contentItems.status, status));
  if (search) conditions.push(or(ilike(contentItems.slug, "%" + search + "%"), ilike(contentTranslations.title, "%" + search + "%"))!);
  const db = getDatabase(requireDatabaseUrl(env));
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
  const db = getDatabase(requireDatabaseUrl(env));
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
  const sql = neon(requireDatabaseUrl(env));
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

async function updateContent(request: Request, env: Env, owner: Owner, id: string): Promise<Response> {
  if (!sameOrigin(request)) return json({ error: "ORIGIN_DENIED" }, 403);
  const parsed = contentUpdateSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: "VALIDATION_FAILED", issues: parsed.error.issues }, 422);
  const input = parsed.data;
  const payloadCheck = validateContentPayload(input.contentType, input.payload);
  if (!payloadCheck.success) return json({ error: "PAYLOAD_VALIDATION_FAILED", issues: payloadCheck.error.issues }, 422);

  const operationId = crypto.randomUUID();
  const nextVersion = input.expectedVersion + 1;
  const snapshot = JSON.stringify({
    id, contentType: input.contentType, slug: input.slug, ownershipBasis: input.ownershipBasis,
    visibility: input.visibility, status: input.status, featured: input.featured,
    sortOrder: input.sortOrder, payload: input.payload, version: nextVersion, translations: input.translations
  });
  const sql = neon(requireDatabaseUrl(env));
  const queries = [
    sql`UPDATE content_items SET content_type=${input.contentType},slug=${input.slug},
      ownership_basis=${input.ownershipBasis},visibility=${input.visibility},status=${input.status},
      featured=${input.featured},sort_order=${input.sortOrder},payload=${JSON.stringify(input.payload)}::jsonb,
      payload_version=1,published_at=NULL,archived_at=NULL,updated_at=now(),version=version+1,last_operation_id=${operationId}
      WHERE id=${id} AND version=${input.expectedVersion} RETURNING id`,
    sql`DELETE FROM content_translations WHERE content_id=${id}
      AND EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`,
    ...input.translations.map(t => sql`INSERT INTO content_translations
      (id,content_id,locale,title,summary,body,seo_title,seo_description,translation_status)
      SELECT ${crypto.randomUUID()},${id},${t.locale},${t.title},${t.summary ?? null},
      ${JSON.stringify(t.body)}::jsonb,${t.seoTitle ?? null},${t.seoDescription ?? null},${t.translationStatus}
      WHERE EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`),
    sql`INSERT INTO content_revisions (content_id,version,snapshot,changed_by_auth_user_id,change_summary)
      SELECT ${id},${nextVersion},${snapshot}::jsonb,${owner.authUserId},${input.changeSummary ?? "Content updated"}
      WHERE EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`,
    sql`INSERT INTO audit_events (actor_auth_user_id,action,entity_type,entity_id,outcome,request_id,metadata)
      SELECT ${owner.authUserId},'content.update','content',${id},'success',${request.headers.get("cf-ray") ?? operationId},
      ${JSON.stringify({version:nextVersion})}::jsonb
      WHERE EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`
  ];
  try {
    const results = await sql.transaction(queries);
    const changed = (results[0] as unknown[] | undefined)?.length ?? 0;
    if (!changed) return json({ error: "VERSION_CONFLICT" }, 409);
    return json({ id, version: nextVersion });
  } catch (error) { return databaseError(error); }
}

async function archiveContent(request: Request, env: Env, owner: Owner, id: string): Promise<Response> {
  if (!sameOrigin(request)) return json({ error: "ORIGIN_DENIED" }, 403);
  const parsed = archiveSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: "VALIDATION_FAILED", issues: parsed.error.issues }, 422);
  const db = getDatabase(requireDatabaseUrl(env));
  const [item] = await db.select().from(contentItems).where(eq(contentItems.id, id)).limit(1);
  if (!item) return json({ error: "NOT_FOUND" }, 404);
  if (item.version !== parsed.data.expectedVersion) return json({ error: "VERSION_CONFLICT" }, 409);
  const translations = await db.select().from(contentTranslations).where(eq(contentTranslations.contentId, id));
  const operationId = crypto.randomUUID();
  const nextVersion = item.version + 1;
  const archivedAt = new Date().toISOString();
  const snapshot = JSON.stringify({
    id, contentType: item.contentType, slug: item.slug, ownershipBasis: item.ownershipBasis,
    visibility: item.visibility, status: "archived", featured: item.featured, sortOrder: item.sortOrder,
    payload: item.payload, version: nextVersion, archivedAt, translations
  });
  const sql = neon(requireDatabaseUrl(env));
  try {
    const results = await sql.transaction([
      sql`UPDATE content_items SET status='archived',archived_at=${archivedAt},updated_at=now(),
        version=version+1,last_operation_id=${operationId}
        WHERE id=${id} AND version=${parsed.data.expectedVersion} RETURNING id`,
      sql`INSERT INTO content_revisions (content_id,version,snapshot,changed_by_auth_user_id,change_summary)
        SELECT ${id},${nextVersion},${snapshot}::jsonb,${owner.authUserId},${parsed.data.changeSummary ?? "Content archived"}
        WHERE EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`,
      sql`INSERT INTO audit_events (actor_auth_user_id,action,entity_type,entity_id,outcome,request_id,metadata)
        SELECT ${owner.authUserId},'content.archive','content',${id},'success',${request.headers.get("cf-ray") ?? operationId},
        ${JSON.stringify({version:nextVersion})}::jsonb
        WHERE EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`
    ]);
    const changed = (results[0] as unknown[] | undefined)?.length ?? 0;
    if (!changed) return json({ error: "VERSION_CONFLICT" }, 409);
    return json({ id, version: nextVersion, status: "archived" });
  } catch (error) { return databaseError(error); }
}

async function publishContent(request: Request, env: Env, owner: Owner, id: string): Promise<Response> {
  if (!sameOrigin(request)) return json({ error: "ORIGIN_DENIED" }, 403);
  const parsed = publishSchema.safeParse(await readJson(request));
  if (!parsed.success) return json({ error: "VALIDATION_FAILED", issues: parsed.error.issues }, 422);
  const db = getDatabase(requireDatabaseUrl(env));
  const [item] = await db.select().from(contentItems).where(eq(contentItems.id, id)).limit(1);
  if (!item) return json({ error: "NOT_FOUND" }, 404);
  if (item.version !== parsed.data.expectedVersion) return json({ error: "VERSION_CONFLICT" }, 409);
  if (item.status !== "review" || item.visibility !== "public") {
    return json({ error: "PUBLISH_REQUIRES_PUBLIC_REVIEW_STATE" }, 422);
  }
  const translations = await db.select().from(contentTranslations).where(eq(contentTranslations.contentId, id));
  if (item.contentType === "project" && item.slug === "aegis-titan") {
    const allowedPayloadKeys = new Set([
      "category","stack","statusAr","statusEn","contribution","contributionEn","labelAr","labelEn",
      "repository","stage","lifecycleLabelAr","lifecycleLabelEn","updatedAt","imagePath","disclosureScope"
    ]);
    const allowedBodyKeys = new Set(["label","status","contribution"]);
    const payload = (item.payload ?? {}) as Record<string,unknown>;
    const payloadKeys = Object.keys(payload);
    const bodyKeys = translations.flatMap(t => Object.keys((t.body ?? {}) as Record<string,unknown>));
    const expected = {
      ar:{summary:"مشروع هندسي مستقل طويل الأمد، يعكس توجهاً نحو بناء حلول متقدمة بمنهجية واضحة وتطوير متدرج. يُعرض هنا على مستوى الرؤية والقيمة المهنية، دون تفاصيل داخلية.",label:"مشروع هندسي مستقل",status:"مشروع مستقل · قيد التطوير",contribution:"تطوير وقيادة فردية للمشروع، من بلورة الفكرة إلى مواصلة العمل الهندسي والتحسين المنهجي."},
      en:{summary:"A long-term independent engineering project shaped by disciplined thinking and iterative development. Presented through its professional direction and value, without internal project details.",label:"Independent Engineering Project",status:"Independent project · In development",contribution:"Individually led and continuously developed."}
    } as const;
    if (payloadKeys.some(key => !allowedPayloadKeys.has(key)) || bodyKeys.some(key => !allowedBodyKeys.has(key))) {
      return json({ error: "AEGIS_PUBLIC_DISCLOSURE_POLICY_DENIED" }, 422);
    }
    for (const translation of translations) {
      const locale = translation.locale === "en" ? "en" : "ar";
      const body = (translation.body ?? {}) as Record<string,unknown>;
      const safe = expected[locale];
      if (translation.title !== "AEGIS-TITAN" || translation.summary !== safe.summary ||
          body.label !== safe.label || body.status !== safe.status || body.contribution !== safe.contribution) {
        return json({ error: "AEGIS_PUBLIC_DISCLOSURE_TEXT_REQUIRES_ENGINEERING_REVIEW" }, 422);
      }
    }
  }
  if (item.contentType === "profile") {
    const approvedAegis = {
      ar:{title:"AEGIS-TITAN",description:"مشروع هندسي مستقل طويل الأمد، يعكس عملاً متواصلاً على فكرة تقنية وتطويرها بمنهجية واضحة. يُعرض هنا على مستوى الرؤية والقيمة المهنية فقط."},
      en:{title:"AEGIS-TITAN",description:"A long-term independent engineering project shaped by disciplined thinking and iterative development. Its public profile focuses on professional direction and value only."}
    } as const;
    for (const translation of translations) {
      const locale = translation.locale === "en" ? "en" : "ar";
      const body = (translation.body ?? {}) as Record<string,unknown>;
      const highlights = Array.isArray(body.workHighlights) ? body.workHighlights : [];
      const aegis = highlights.find((entry) => typeof entry === "object" && entry !== null && (entry as Record<string,unknown>).id === "aegis-titan") as Record<string,unknown> | undefined;
      if (aegis) {
        const allowed = new Set(["id","kind","title","description","tags","href"]);
        if (Object.keys(aegis).some(key=>!allowed.has(key)) ||
            aegis.title !== approvedAegis[locale].title ||
            aegis.description !== approvedAegis[locale].description ||
            aegis.href !== "/projects/aegis-titan") {
          return json({ error: "AEGIS_PROFILE_DISCLOSURE_POLICY_DENIED" }, 422);
        }
      }
    }
  }
  const completeLocales = new Set(translations.filter(t => t.translationStatus === "complete").map(t => t.locale));
  if (!completeLocales.has("ar") || !completeLocales.has("en")) {
    return json({ error: "PUBLISH_REQUIRES_COMPLETE_AR_EN_TRANSLATIONS" }, 422);
  }
  const operationId = crypto.randomUUID();
  const nextVersion = item.version + 1;
  const publishedAt = new Date().toISOString();
  const snapshot = JSON.stringify({
    id,contentType:item.contentType,slug:item.slug,ownershipBasis:item.ownershipBasis,
    visibility:item.visibility,status:"published",featured:item.featured,sortOrder:item.sortOrder,
    payload:item.payload,version:nextVersion,publishedAt,translations
  });
  const sql = neon(requireDatabaseUrl(env));
  try {
    const results = await sql.transaction([
      sql`UPDATE content_items SET status='published',published_at=${publishedAt},updated_at=now(),
        version=version+1,last_operation_id=${operationId}
        WHERE id=${id} AND version=${parsed.data.expectedVersion} AND status='review' AND visibility='public'
        RETURNING id`,
      sql`INSERT INTO content_revisions (content_id,version,snapshot,changed_by_auth_user_id,change_summary)
        SELECT ${id},${nextVersion},${snapshot}::jsonb,${owner.authUserId},${parsed.data.changeSummary ?? "Content published"}
        WHERE EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`,
      sql`INSERT INTO audit_events (actor_auth_user_id,action,entity_type,entity_id,outcome,request_id,metadata)
        SELECT ${owner.authUserId},'content.publish','content',${id},'success',${request.headers.get("cf-ray") ?? operationId},
        ${JSON.stringify({version:nextVersion})}::jsonb
        WHERE EXISTS (SELECT 1 FROM content_items WHERE id=${id} AND last_operation_id=${operationId})`
    ]);
    const changed = (results[0] as unknown[] | undefined)?.length ?? 0;
    if (!changed) return json({ error: "VERSION_CONFLICT" }, 409);
    return json({ id,version:nextVersion,status:"published",publishedAt });
  } catch (error) { return databaseError(error); }
}

async function listRevisions(request: Request, env: Env, id: string): Promise<Response> {
  const owner = await requireOwner(request, env);
  if (owner instanceof Response) return owner;
  const db = getDatabase(requireDatabaseUrl(env));
  const rows = await db.select().from(contentRevisions)
    .where(eq(contentRevisions.contentId,id)).orderBy(desc(contentRevisions.createdAt)).limit(50);
  return json({ revisions: rows });
}

async function listAudit(request: Request, env: Env): Promise<Response> {
  const owner = await requireOwner(request, env);
  if (owner instanceof Response) return owner;
  const url = new URL(request.url);
  const limit = Math.min(100,Math.max(1,Number(url.searchParams.get("limit"))||50));
  const db = getDatabase(requireDatabaseUrl(env));
  const rows = await db.select().from(auditEvents).orderBy(desc(auditEvents.createdAt)).limit(limit);
  return json({ events: rows });
}

const publicOrigins = new Set([
  "https://arfat-phi.vercel.app",
  "https://arfat-alkamly.vercel.app",
  "http://localhost:3000"
]);
function publicResponse(data: unknown, request: Request, status=200): Response {
  const origin=request.headers.get("Origin");
  if (origin && !publicOrigins.has(origin)) return json({error:"ORIGIN_DENIED"},403);
  const headers=new Headers({
    "Content-Type":"application/json; charset=utf-8",
    "Cache-Control":status>=400?"no-store":"public, max-age=60, s-maxage=300, stale-while-revalidate=600",
    "Vary":"Origin",
    "X-Content-Type-Options":"nosniff"
  });
  if(origin) headers.set("Access-Control-Allow-Origin",origin);
  headers.set("Access-Control-Allow-Methods","GET, OPTIONS");
  headers.set("Access-Control-Allow-Headers","Content-Type");
  return new Response(JSON.stringify(data),{status,headers});
}
function publicPreflight(request: Request): Response {
  const origin=request.headers.get("Origin");
  if(origin && !publicOrigins.has(origin)) return json({error:"ORIGIN_DENIED"},403);
  const headers=new Headers({
    "Cache-Control":"no-store",
    "Access-Control-Allow-Methods":"GET, OPTIONS",
    "Access-Control-Allow-Headers":"Content-Type",
    "Vary":"Origin"
  });
  if(origin) headers.set("Access-Control-Allow-Origin",origin);
  return new Response(null,{status:204,headers});
}
async function publicContent(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get("Origin");
  if (origin && !publicOrigins.has(origin)) return json({error:"ORIGIN_DENIED"},403);
  const url=new URL(request.url);
  const locale=url.searchParams.get("locale")==="en"?"en":"ar";
  const limit=Math.min(100,Math.max(1,Number(url.searchParams.get("limit"))||50));
  const type=url.searchParams.get("type");
  const slug=url.searchParams.get("slug");
  if(type && !contentTypes.includes(type as typeof contentTypes[number])) return publicResponse({error:"INVALID_CONTENT_TYPE"},request,400);
  if(slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return publicResponse({error:"INVALID_SLUG"},request,400);
  if(!env.DATABASE_URL) return publicResponse({error:"PUBLIC_CONTENT_UNAVAILABLE"},request,503);
  const db=getDatabase(requireDatabaseUrl(env));
  const rows=await db.select({
    id:contentItems.id,contentType:contentItems.contentType,slug:contentItems.slug,
    featured:contentItems.featured,sortOrder:contentItems.sortOrder,payload:contentItems.payload,
    updatedAt:contentItems.updatedAt,publishedAt:contentItems.publishedAt,
    title:contentTranslations.title,summary:contentTranslations.summary,body:contentTranslations.body
  }).from(contentItems).innerJoin(contentTranslations,and(
    eq(contentTranslations.contentId,contentItems.id),
    eq(contentTranslations.locale,locale),
    eq(contentTranslations.translationStatus,"complete")
  )).where(and(eq(contentItems.status,"published"),eq(contentItems.visibility,"public"),
    ...(type?[eq(contentItems.contentType,type)]:[]),...(slug?[eq(contentItems.slug,slug)]:[])))
    .orderBy(desc(contentItems.featured),asc(contentItems.sortOrder),desc(contentItems.updatedAt)).limit(limit);
  const records=rows.map(row=>{
    const payload=pickKeys(row.payload,publicPayloadKeys[row.contentType]??[]);
    const bodyKeys=row.contentType==="project"&&row.slug==="aegis-titan"
      ? ["label","status","contribution"]
      : publicBodyKeys[row.contentType]??[];
    return {
      id:row.id,type:row.contentType,slug:row.slug,title:row.title,summary:row.summary,
      body:pickKeys(row.body,bodyKeys),payload,featured:row.featured,sortOrder:row.sortOrder,
      updatedAt:row.updatedAt,publishedAt:row.publishedAt
    };
  });
  return publicResponse({locale,records,count:records.length},request);
}

async function initializeOwner(request: Request, env: Env): Promise<Response> {
  if (!sameOrigin(request)) return secure(json({ code: "ORIGIN_DENIED" }, 403));
  if (!env.DATABASE_URL) return secure(json({ code: "DATABASE_NOT_CONFIGURED" }, 503));
  const body = await readJson(request) as { token?: unknown; email?: unknown; password?: unknown } | null;
  const token = typeof body?.token === "string" ? body.token : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!/^[a-f0-9]{64}$/i.test(token)) return secure(json({ code: "SETUP_TOKEN_INVALID" }, 403));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return secure(json({ code: "SETUP_EMAIL_INVALID" }, 422));
  }
  if (password.length < 12) return secure(json({ code: "SETUP_PASSWORD_TOO_SHORT" }, 422));
  if (password.length > 128) return secure(json({ code: "SETUP_PASSWORD_TOO_LONG" }, 422));
  let stage = "DATABASE_CONNECT";
  try {
    const sql = neon(requireDatabaseUrl(env));
    stage = "TOKEN_DIGEST";
    const tokenDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
    const tokenHash = Array.from(new Uint8Array(tokenDigest), byte => byte.toString(16).padStart(2, "0")).join("");
    stage = "TOKEN_LOOKUP";
    const [valid] = await sql`SELECT public.owner_setup_token_valid(${tokenHash}) AS valid`;
    if (!valid?.valid) return secure(json({ code: "SETUP_TOKEN_INVALID" }, 403));
    stage = "PASSWORD_HASH";
    const passwordHash = await hashPassword(password);
    stage = "OWNER_CREDENTIAL_WRITE";
    const [result] = await sql`SELECT public.set_owner_credentials(
      ${tokenHash}, ${email}, ${passwordHash}
    ) AS status`;
    const status = String(result?.status ?? "");
    if (status === "OK") return secure(json({ ok: true }));
    if (status === "ALREADY_INITIALIZED") return secure(json({ code: "OWNER_ALREADY_INITIALIZED" }, 409));
    if (status === "TOKEN_INVALID") return secure(json({ code: "SETUP_TOKEN_INVALID" }, 403));
    if (status === "OWNER_NOT_FOUND") return secure(json({ code: "OWNER_NOT_FOUND" }, 403));
    if (status === "EMAIL_TAKEN") return secure(json({ code: "OWNER_EMAIL_TAKEN" }, 409));
    if (status === "CREDENTIAL_ACCOUNT_NOT_FOUND") return secure(json({ code: "OWNER_CREDENTIAL_ACCOUNT_MISSING" }, 503));
    return secure(json({ code: "OWNER_SETUP_UNAVAILABLE", stage: "OWNER_CREDENTIAL_WRITE", result: status || "EMPTY_STATUS" }, 503));
  } catch (error) {
    const candidate = error as { code?: unknown; name?: unknown };
    const databaseCode = typeof candidate?.code === "string" && /^[0-9A-Z]{5}$/.test(candidate.code)
      ? candidate.code : undefined;
    console.error("OWNER_SETUP_FAILURE", { stage, name: typeof candidate?.name === "string" ? candidate.name : "UNKNOWN", databaseCode });
    return secure(json({ code: "OWNER_SETUP_UNAVAILABLE", stage, databaseCode }, 503));
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    try {
    const url = new URL(request.url);
    if (url.pathname === "/api/public/content" && request.method === "OPTIONS") return publicPreflight(request);
    if (url.pathname.startsWith("/api/auth/")) {
      return await authProxy(request, env);
    }
    if (url.pathname === "/api/owner/setup" && request.method === "POST") {
      return await initializeOwner(request, env);
    }
    if (url.pathname === "/api/public/content" && request.method === "GET") {
      try { return await publicContent(request,env); }
      catch { return publicResponse({error:"PUBLIC_CONTENT_UNAVAILABLE"},request,503); }
    }
    if (url.pathname.startsWith("/api/")) {
      if (url.pathname === "/api/health" && request.method === "GET") {
        const jwksUrl = env.NEON_AUTH_JWKS_URL;
        const configured = Boolean(env.DATABASE_URL && env.NEON_AUTH_BASE_URL && jwksUrl && env.NEON_AUTH_COOKIE_SECRET);
        if (!configured || !jwksUrl) {
          return secure(json({
            service: "arfat-admin", state: "awaiting-runtime-secrets",
            authProvider: "neon-managed-better-auth", database: "not-configured",
            publicRegistration: "disabled"
          }, 503));
        }
        try {
          const jwksResponse = await fetch(jwksUrl, {
            headers: { Accept: "application/json" },
            signal: AbortSignal.timeout(5000)
          });
          if (!jwksResponse.ok) throw new Error("AUTH_JWKS_UNAVAILABLE");
          const jwks = await jwksResponse.json() as { keys?: unknown[] };
          if (!Array.isArray(jwks.keys) || jwks.keys.length === 0) throw new Error("AUTH_JWKS_INVALID");
        } catch {
          return secure(json({
            service: "arfat-admin", state: "auth-provider-unavailable",
            authProvider: "unavailable", database: "not-checked",
            ownerProvisioned: "unknown", publicRegistration: "disabled"
          }, 503));
        }
        try {
          const db = getDatabase(requireDatabaseUrl(env));
          const [ownerCount] = await db.select({
            count: drizzleSql<number>`count(*)::int`
          }).from(adminAccounts).where(and(eq(adminAccounts.role, "owner"), eq(adminAccounts.status, "active")));
          const ownerHealth = classifyOwnerProvisioning(Number(ownerCount?.count ?? 0));
          const { statusCode, ...ownerState } = ownerHealth;
          return secure(json({
            service: "arfat-admin", ...ownerState,
            authProvider: "neon-managed-better-auth", authProviderStatus: "reachable",
            database: "connected", publicRegistration: "disabled"
          }, statusCode));
        } catch {
          return secure(json({
            service: "arfat-admin", state: "database-unavailable",
            authProvider: "neon-managed-better-auth", authProviderStatus: "reachable",
            database: "unavailable", ownerProvisioned: "unknown",
            publicRegistration: "disabled"
          }, 503));
        }
      }
      if (url.pathname === "/api/admin/me" && request.method === "GET") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        return secure(json({ owner }));
      }
      if (url.pathname === "/api/admin/overview" && request.method === "GET") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        const db = getDatabase(requireDatabaseUrl(env));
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
      if (url.pathname === "/api/admin/audit" && request.method === "GET") return secure(await listAudit(request, env));
      const revisionsMatch = url.pathname.match(/^\/api\/admin\/content\/([0-9a-f-]{36})\/revisions$/i);
      if (revisionsMatch && request.method === "GET") return secure(await listRevisions(request, env, revisionsMatch[1]));
      const publishMatch = url.pathname.match(/^\/api\/admin\/content\/([0-9a-f-]{36})\/publish$/i);
      if (publishMatch && request.method === "POST") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        return secure(await publishContent(request, env, owner, publishMatch[1]));
      }
      const archiveMatch = url.pathname.match(/^\/api\/admin\/content\/([0-9a-f-]{36})\/archive$/i);
      if (archiveMatch && request.method === "POST") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        return secure(await archiveContent(request, env, owner, archiveMatch[1]));
      }
      const itemMatch = url.pathname.match(/^\/api\/admin\/content\/([0-9a-f-]{36})$/i);
      if (itemMatch && request.method === "GET") return secure(await getContent(request, env, itemMatch[1]));
      if (itemMatch && request.method === "PATCH") {
        const owner = await requireOwner(request, env);
        if (owner instanceof Response) return secure(owner);
        return secure(await updateContent(request, env, owner, itemMatch[1]));
      }
      return secure(json({ error: "NOT_FOUND" }, 404));
    }
    const response = await env.ASSETS.fetch(request);
    const isHtml = response.headers.get("content-type")?.includes("text/html") ?? false;
    const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    return secure(response, isHtml && !isLocal);
    } catch (error) {
      return secure(databaseError(error));
    }
  }
} satisfies { fetch(request: Request, env: Env): Promise<Response> };