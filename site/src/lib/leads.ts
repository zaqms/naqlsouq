import { get, list, put } from "@vercel/blob";
import { databaseUrl, sql } from "./db";

export type QuoteRow = {
  id: string;
  created_at: string;
  status: string;
  from_district: string;
  to_place: string;
  to_kind: string;
  move_date: string;
  home_type: string;
  rooms: string;
  extras: string;
  customer_name: string;
  mobile: string;
  lang: string;
  source_page: string;
  assigned_movers: string;
  admin_note: string;
};

export type MoverRow = {
  id: string;
  created_at: string;
  status: string;
  company_name: string;
  cr_number: string;
  contact_person: string;
  mobile: string;
  coverage: string;
  services: string;
  truck_count: number;
  photos_link: string;
  lang: string;
  admin_note: string;
};

function blobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim() || process.env.BLOB_STORE_ID?.trim());
}

function blobBackend(): boolean {
  return databaseUrl() === "" && blobConfigured();
}

async function readJson<T>(pathname: string): Promise<T | null> {
  const result = await get(pathname, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  const text = await new Response(result.stream).text();
  return JSON.parse(text) as T;
}

async function writeJson(pathname: string, value: unknown): Promise<void> {
  await put(pathname, JSON.stringify(value), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

async function listJson<T>(prefix: string): Promise<T[]> {
  const rows: T[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 200 });
    for (const blob of page.blobs) {
      const row = await readJson<T>(blob.pathname);
      if (row) rows.push(row);
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor && rows.length < 200);
  return rows
    .sort((a, b) => String((b as { created_at?: string }).created_at ?? "").localeCompare(String((a as { created_at?: string }).created_at ?? "")))
    .slice(0, 200);
}

export async function insertQuote(row: QuoteRow): Promise<void> {
  if (blobBackend()) {
    await writeJson(`quotes/${row.id}.json`, row);
    return;
  }
  await sql(
    `insert into quote_requests
      (id, from_district, to_place, to_kind, move_date, home_type, rooms, extras, customer_name, mobile, lang, source_page)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
    [
      row.id,
      row.from_district,
      row.to_place,
      row.to_kind,
      row.move_date,
      row.home_type,
      row.rooms,
      row.extras,
      row.customer_name,
      row.mobile,
      row.lang,
      row.source_page,
    ],
  );
}

export async function listQuotes(): Promise<QuoteRow[]> {
  if (blobBackend()) return listJson<QuoteRow>("quotes/");
  return sql<QuoteRow>("select * from quote_requests order by created_at desc limit 200");
}

export async function updateQuote(
  id: string,
  status: string,
  assignedMovers: string,
  adminNote: string,
): Promise<QuoteRow | null> {
  if (blobBackend()) {
    const current = await readJson<QuoteRow>(`quotes/${id}.json`);
    if (!current) return null;
    const next = { ...current, status, assigned_movers: assignedMovers, admin_note: adminNote };
    await writeJson(`quotes/${id}.json`, next);
    return next;
  }
  const rows = await sql<QuoteRow>(
    `update quote_requests
     set status = $2, assigned_movers = $3, admin_note = $4
     where id = $1
     returning *`,
    [id, status, assignedMovers, adminNote],
  );
  return rows[0] ?? null;
}

export async function insertMover(row: MoverRow): Promise<void> {
  if (blobBackend()) {
    await writeJson(`movers/${row.id}.json`, row);
    return;
  }
  await sql(
    `insert into mover_applications
      (id, company_name, cr_number, contact_person, mobile, coverage, services, truck_count, photos_link, lang)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
    [
      row.id,
      row.company_name,
      row.cr_number,
      row.contact_person,
      row.mobile,
      row.coverage,
      row.services,
      row.truck_count,
      row.photos_link,
      row.lang,
    ],
  );
}

export async function listMovers(): Promise<MoverRow[]> {
  if (blobBackend()) return listJson<MoverRow>("movers/");
  return sql<MoverRow>("select * from mover_applications order by created_at desc limit 200");
}

export async function updateMover(id: string, status: string, adminNote: string): Promise<MoverRow | null> {
  if (blobBackend()) {
    const current = await readJson<MoverRow>(`movers/${id}.json`);
    if (!current) return null;
    const next = { ...current, status, admin_note: adminNote };
    await writeJson(`movers/${id}.json`, next);
    return next;
  }
  const rows = await sql<MoverRow>(
    `update mover_applications set status = $2, admin_note = $3 where id = $1 returning *`,
    [id, status, adminNote],
  );
  return rows[0] ?? null;
}

export async function recordSubmission(ipHash: string, kind: string, max: number): Promise<boolean> {
  if (blobBackend()) {
    const pathname = `rates/${kind}/${ipHash}.json`;
    const current = (await readJson<{ at: number[] }>(pathname)) ?? { at: [] };
    const cutoff = Date.now() - 60 * 60 * 1000;
    const recent = current.at.filter((stamp) => stamp > cutoff);
    if (recent.length >= max) return false;
    recent.push(Date.now());
    await writeJson(pathname, { at: recent });
    return true;
  }
  const rows = await sql<{ n: string }>(
    `select count(*)::text as n from submission_log
     where ip_hash = $1 and kind = $2 and created_at > now() - interval '1 hour'`,
    [ipHash, kind],
  );
  if (Number(rows[0]?.n ?? 0) >= max) return false;
  await sql("insert into submission_log (ip_hash, kind) values ($1, $2)", [ipHash, kind]);
  return true;
}
