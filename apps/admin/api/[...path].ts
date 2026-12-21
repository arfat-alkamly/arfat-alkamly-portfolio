import worker from "../src/worker/index.ts";

type VercelRequest = AsyncIterable<Uint8Array> & {
  method?: string;
  url?: string;
  headers: Record<string, string | string[] | undefined>;
};
type VercelResponse = {
  status(code: number): VercelResponse;
  setHeader(name: string, value: string): void;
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
  for await (const chunk of request) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const method = (req.method || "GET").toUpperCase();
    const headers = requestHeaders(req.headers);
    const host = headers.get("host") || "localhost";
    const protocol = headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
    const url = new URL(req.url || "/api/health", `${protocol}://${host}`);
    const body = method === "GET" || method === "HEAD" ? undefined : await readBody(req);

    const request = new Request(url, {
      method,
      headers,
      body: body?.length ? body : undefined,
      ...(body?.length ? { duplex: "half" } : {})
    } as RequestInit);

    const env = {
      DATABASE_URL: process.env.DATABASE_URL,
      NEON_AUTH_BASE_URL: process.env.NEON_AUTH_BASE_URL,
      NEON_AUTH_JWKS_URL: process.env.NEON_AUTH_JWKS_URL,
      // API routes never serve static assets; Vercel handles the SPA output.
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) }
    };

    const response = await worker.fetch(request, env as never);
    res.status(response.status);
    response.headers.forEach((value: string, key: string) => res.setHeader(key, value));
    res.send(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.status(500);
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.send(Buffer.from(JSON.stringify({ error: "INTERNAL_ERROR" })));
  }
}
