import { rateLimit, readJson } from "@/lib/guard";
import { insertQuote } from "@/lib/leads";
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
    await insertQuote({
      id,
      created_at: new Date().toISOString(),
      status: "new",
      from_district: parsed.fromDistrict,
      to_place: parsed.toPlace,
      to_kind: parsed.toKind,
      move_date: parsed.moveDate,
      home_type: parsed.homeType,
      rooms: parsed.rooms,
      extras: parsed.extras.join(","),
      customer_name: parsed.customerName,
      mobile: parsed.mobile,
      lang: parsed.lang,
      source_page: parsed.sourcePage,
      assigned_movers: "",
      admin_note: "",
    });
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
