import { internalAuthorized, readJson } from "@/lib/guard";
import { listQuotes, updateQuote } from "@/lib/leads";
import { quoteStatuses } from "@/lib/quotes";
import { cleanText } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!internalAuthorized(request)) return Response.json({ error: "unauthorized" }, { status: 401 });
  const rows = await listQuotes();
  return Response.json({ rows }, { headers: { "cache-control": "private, no-store" } });
}

export async function PATCH(request: Request) {
  if (!internalAuthorized(request)) return Response.json({ error: "unauthorized" }, { status: 401 });
  const body = (await readJson(request)) as Record<string, unknown>;
  const id = cleanText(body.id, 80);
  const status = cleanText(body.status, 30);
  const assignedMovers = cleanText(body.assignedMovers, 300);
  const adminNote = cleanText(body.adminNote, 500);
  if (!id || !quoteStatuses.includes(status as (typeof quoteStatuses)[number])) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  const row = await updateQuote(id, status, assignedMovers, adminNote);
  if (!row) return Response.json({ error: "missing" }, { status: 404 });
  return Response.json({ row }, { headers: { "cache-control": "private, no-store" } });
}
