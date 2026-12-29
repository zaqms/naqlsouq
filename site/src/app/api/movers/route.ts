import { sql } from "@/lib/db";
import { rateLimit, readJson } from "@/lib/guard";
import { notifyLead } from "@/lib/notify";
import { cleanText, isHttpUrl, normalizeCr, normalizeSaudiMobile } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    const companyName = cleanText(body.companyName, 100);
    const crNumber = normalizeCr(cleanText(body.crNumber, 20));
    const contactPerson = cleanText(body.contactPerson, 80);
    const mobile = normalizeSaudiMobile(cleanText(body.mobile, 20));
    const coverage = cleanText(body.coverage, 400);
    const services = cleanText(body.services, 400);
    const truckCount = Number(body.truckCount);
    const photosLink = cleanText(body.photosLink, 300);
    const lang = body.lang === "en" ? "en" : "ar";
    const website = cleanText(body.website, 80);

    if (website) return Response.json({ ok: true, id: "ignored" });
    if (
      companyName.length < 2 ||
      !crNumber ||
      contactPerson.length < 2 ||
      !mobile ||
      coverage.length < 2 ||
      services.length < 2 ||
      !Number.isInteger(truckCount) ||
      truckCount < 1 ||
      truckCount > 200 ||
      (photosLink !== "" && !isHttpUrl(photosLink))
    ) {
      return Response.json({ ok: false, error: "invalid" }, { status: 400 });
    }
    if (!(await rateLimit(request, "mover", 6))) {
      return Response.json({ ok: false, error: "rate" }, { status: 429 });
    }
    const id = crypto.randomUUID();
    await sql(
      `insert into mover_applications
        (id, company_name, cr_number, contact_person, mobile, coverage, services, truck_count, photos_link, lang)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [id, companyName, crNumber, contactPerson, mobile, coverage, services, truckCount, photosLink, lang],
    );
    await notifyLead({
      kind: "mover",
      id,
      summary: `طلب انضمام ${id}\n${companyName}\n${contactPerson} ${mobile}`,
    });
    return Response.json({ ok: true, id });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
