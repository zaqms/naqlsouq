import { sql } from "@/lib/db";
import { rateLimit, readJson } from "@/lib/guard";
import { notifyLead } from "@/lib/notify";
import { parseQuote } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await readJson(request);
    const parsed = parseQuote(body);
    if ("error" in parsed) {
      return Response.json({ ok: false, error: parsed.error }, { status: 400 });
    }
    if (parsed.website) {
      return Response.json({ ok: true, id: "ignored" });
    }
    if (!(await rateLimit(request, "quote"))) {
      return Response.json({ ok: false, error: "rate" }, { status: 429 });
    }
    const id = crypto.randomUUID();
    await sql(
      `insert into quote_requests
        (id, from_district, to_place, to_kind, move_date, home_type, rooms, extras, customer_name, mobile, lang, source_page)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [
        id,
        parsed.fromDistrict,
        parsed.toPlace,
        parsed.toKind,
        parsed.moveDate,
        parsed.homeType,
        parsed.rooms,
        parsed.extras.join(","),
        parsed.customerName,
        parsed.mobile,
        parsed.lang,
        parsed.sourcePage,
      ],
    );
    await notifyLead({
      kind: "quote",
      id,
      summary: `طلب نقل ${id}\nمن ${parsed.fromDistrict} إلى ${parsed.toPlace}\n${parsed.customerName} ${parsed.mobile}`,
    });
    return Response.json({ ok: true, id });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
