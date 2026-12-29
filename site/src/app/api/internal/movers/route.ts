import { sql } from "@/lib/db";
import { internalAuthorized, readJson } from "@/lib/guard";
import { moverStatuses } from "@/lib/quotes";
import { cleanText } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!internalAuthorized(request)) return Response.json({ error: "unauthorized" }, { status: 401 });
  const rows = await sql("select * from mover_applications order by created_at desc limit 200");
  return Response.json({ rows }, { headers: { "cache-control": "private, no-store" } });
}

export async function PATCH(request: Request) {
  if (!internalAuthorized(request)) return Response.json({ error: "unauthorized" }, { status: 401 });
  const body = (await readJson(request)) as Record<string, unknown>;
  const id = cleanText(body.id, 80);
  const status = cleanText(body.status, 30);
  const adminNote = cleanText(body.adminNote, 500);
  if (!id || !moverStatuses.includes(status as (typeof moverStatuses)[number])) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const rows = await sql(
    `update mover_applications set status = $2, admin_note = $3 where id = $1 returning *`,
    [id, status, adminNote],
  );
  if (!rows[0]) return Response.json({ error: "missing" }, { status: 404 });
  return Response.json({ row: rows[0] }, { headers: { "cache-control": "private, no-store" } });
}
