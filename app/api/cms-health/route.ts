import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export const dynamic = "force-dynamic";

export async function GET() {
  const connectionString = process.env.DIPEP_CMS_DATABASE_URL;
  if (!connectionString) {
    return NextResponse.json({ state: "not-configured" }, { status: 503 });
  }
  try {
    const sql = neon(connectionString);
    const rows = await sql`
      SELECT content_type AS type, count(*)::int AS published
      FROM public.content_items
      WHERE status = 'published' AND visibility = 'public'
      GROUP BY content_type
      ORDER BY content_type
    `;
    return NextResponse.json(
      { state: "connected", publishedByType: rows },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json({ state: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
