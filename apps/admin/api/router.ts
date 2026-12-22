// Fixed Vercel function entrypoint; all nested API paths are forwarded by vercel.json.
import worker from "../src/worker/index.ts";

type VercelRequest = AsyncIterable<Uint8Array> & {
  method?: string;
  url?: string;
  headers: Record<string, string | string[] | undefined>;
};
type VercelResponse = {
  status(code: number): VercelResponse;
  setHeader(name: string, value: string | string[]): void;
  send(body: Buffer): void;
};

export const config = {
  api: { bodyParser: false }
};

function requestHeaders(source: VercelRequest["headers"]): Headers {
  const headers = new Headers();
  for (const [key, raw] of Object.entries(source)) {
    if (raw === undefined) continue;
    headers.set(key, Array.isArray(raw) ? raw.join(", ") : raw);
  }
  return headers;
}

async function readBody(request: VercelRequest): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of request) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const method = (req.method || "GET").toUpperCase();
    const headers = requestHeaders(req.headers);
    const host = headers.get("host") || "localhost";
    const protocol = headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
    const url = new URL(req.url || "/api/health", `${protocol}://${host}`);

    // Vercel's native API filesystem routes do not provide a multi-segment catch-all.
    // The rewrite forwards the original API path in this private routing parameter.
    const originalPath = url.searchParams.get("__dipep_path");
    if (originalPath !== null) {
      const safePath = originalPath.split("/").filter(Boolean).join("/");
      url.pathname = safePath ? `/api/${safePath}` : "/api";
      url.searchParams.delete("__dipep_path");
    }

    const body = method === "GET" || method === "HEAD" ? undefined : await readBody(req);
    const webRequest = new Request(url, {
      method,
      headers,
      body: body?.length ? body : undefined,
      ...(body?.length ? { duplex: "half" } : {})
    } as RequestInit);

    const env = {
      DATABASE_URL: process.env.DATABASE_URL,
      NEON_AUTH_BASE_URL: process.env.NEON_AUTH_BASE_URL,
      NEON_AUTH_JWKS_URL: process.env.NEON_AUTH_JWKS_URL,
      NEON_AUTH_COOKIE_SECRET: process.env.NEON_AUTH_COOKIE_SECRET,
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) }
    };

    const response = await worker.fetch(webRequest, env as never);
    res.status(response.status);
    // Node's Headers.forEach() may coalesce multiple Set-Cookie values.
    // Preserve each cookie separately or Neon Auth sessions may not persist.
    const setCookies = response.headers.getSetCookie();
    response.headers.forEach((value: string, key: string) => {
      if (key.toLowerCase() !== "set-cookie") res.setHeader(key, value);
    });
    if (setCookies.length) res.setHeader("Set-Cookie", setCookies);
    res.send(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error("DIPEP API handler failed", error);
    res.status(500);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.send(Buffer.from(JSON.stringify({ error: "INTERNAL_ERROR" })));
  }
}
