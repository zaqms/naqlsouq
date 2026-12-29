import { sql } from "./db";
import { clientIp, hashIp } from "./validate";

const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";

export async function readJson(request: Request, maxBytes = 8000): Promise<unknown> {
  const length = Number(request.headers.get("content-length") || "0");
  if (length > maxBytes) throw new Error("too_large");
  const text = await request.text();
  if (text.length > maxBytes) throw new Error("too_large");
  return JSON.parse(text) as unknown;
}

export async function rateLimit(request: Request, kind: string, max = 8): Promise<boolean> {
  const ipHash = await hashIp(clientIp(request));
  const rows = await sql<{ n: string }>(
    `select count(*)::text as n from submission_log
     where ip_hash = $1 and kind = $2 and created_at > now() - interval '1 hour'`,
    [ipHash, kind],
  );
  if (Number(rows[0]?.n ?? 0) >= max) return false;
  await sql("insert into submission_log (ip_hash, kind) values ($1, $2)", [ipHash, kind]);
  return true;
}

export function internalAuthorized(request: Request): boolean {
  const secret = process.env.ADMIN_BRIDGE_SECRET?.trim() ?? "";
  if (!published && secret === "") return true;
  if (secret === "") return false;
  const header = request.headers.get("authorization") ?? "";
  return header === `Bearer ${secret}`;
}
