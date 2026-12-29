"use client";

import { FormEvent, useEffect, useState } from "react";

type Quote = {
  id: string;
  created_at: string;
  status: string;
  from_district: string;
  to_place: string;
  move_date: string;
  home_type: string;
  rooms: string;
  extras: string;
  customer_name: string;
  mobile: string;
  assigned_movers: string;
  admin_note: string;
};

type Mover = {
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
  admin_note: string;
};

const quoteStatuses = [
  ["new", "جديد"],
  ["sent_to_movers", "أُرسل للشركات"],
  ["won", "تم الاتفاق"],
  ["lost", "لم يتم"],
] as const;

const moverStatuses = [
  ["new", "جديد"],
  ["reviewing", "قيد المراجعة"],
  ["approved", "مقبول"],
  ["rejected", "مرفوض"],
] as const;

const places: Record<string, string> = {
  hittin: "حطين",
  "al-malqa": "الملقا",
  "al-narjis": "النرجس",
  "al-yasmin": "الياسمين",
  "al-olaya": "العليا",
  "al-sulimaniyah": "السليمانية",
  "al-rawdah": "الروضة",
  "al-naseem": "النسيم",
  "al-suwaidi": "السويدي",
  "al-shifa": "الشفا",
  "al-aqiq": "العقيق",
  "al-sahafah": "الصحافة",
  "al-qirawan": "القيروان",
  qurtubah: "قرطبة",
  "al-nakheel": "النخيل",
  "al-malaz": "الملز",
  tuwaiq: "طويق",
  ishbiliyah: "إشبيلية",
  "al-arid": "العارض",
  "al-wurud": "الورود",
  "al-muruj": "المروج",
  "al-ghadeer": "الغدير",
  "al-murabba": "المربع",
  "al-khaleej": "الخليج",
  "al-manar": "المنار",
  "al-uraija": "العريجاء",
  laban: "لبن",
  "dhahrat-laban": "ظهرة لبن",
  "al-marwah": "المروة",
  badr: "بدر",
  "al-yarmuk": "اليرموك",
  "al-munsiyah": "المونسية",
  "al-rabwah": "الربوة",
  jeddah: "جدة",
  dammam: "الدمام",
  khobar: "الخبر",
  makkah: "مكة",
  madinah: "المدينة المنورة",
  other: "مدينة أخرى",
};

const homes: Record<string, string> = { apartment: "شقة", villa: "فيلا" };
const rooms: Record<string, string> = {
  studio: "استوديو",
  "1": "غرفة",
  "2": "غرفتان",
  "3": "3 غرف",
  "4": "4 غرف",
  "5plus": "5 غرف أو أكثر",
};
const extras: Record<string, string> = {
  packing: "تغليف",
  assembly: "فك وتركيب",
  storage: "تخزين",
  ac: "فك المكيفات",
};

function labelPlace(slug: string) {
  return places[slug] ?? slug;
}

function labelExtras(value: string) {
  if (!value) return "بدون إضافات";
  return value.split(",").map((item) => extras[item] ?? item).join("، ");
}

export function AdminBoard() {
  const [tab, setTab] = useState<"quotes" | "movers">("quotes");
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [movers, setMovers] = useState<Mover[]>([]);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  async function load() {
    setError("");
    const [q, m] = await Promise.all([fetch("/api/quotes"), fetch("/api/movers")]);
    if (!q.ok || !m.ok) {
      setError("تعذر تحميل الطلبات. تأكد أن موقع العملاء يعمل وأن الربط مضبوط.");
      return;
    }
    const qj = (await q.json()) as { rows?: Quote[] };
    const mj = (await m.json()) as { rows?: Mover[] };
    setQuotes(qj.rows ?? []);
    setMovers(mj.rows ?? []);
  }

  useEffect(() => {
    void load();
  }, []);

  async function saveQuote(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/quotes", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id,
        status: form.get("status"),
        assignedMovers: form.get("assignedMovers"),
        adminNote: form.get("adminNote"),
      }),
    });
    if (!response.ok) setError("تعذر حفظ طلب النقل.");
    else {
      setSaved("تم حفظ طلب النقل.");
      await load();
    }
  }

  async function saveMover(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/movers", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id,
        status: form.get("status"),
        adminNote: form.get("adminNote"),
      }),
    });
    if (!response.ok) setError("تعذر حفظ طلب الشركة.");
    else {
      setSaved("تم حفظ طلب الشركة.");
      await load();
    }
  }

  return (
    <div className="wrap">
      <h1>لوحة الطلبات</h1>
      <p className="muted">طلبات نقل العفش وطلبات انضمام الشركات. حدّث الحالة واكتب أسماء الشركات التي أُرسل إليها كل طلب.</p>
      <div className="tabs">
        <a href="#quotes" aria-current={tab === "quotes" ? "page" : undefined} onClick={(e) => { e.preventDefault(); setTab("quotes"); }}>طلبات النقل ({quotes.length})</a>
        <a href="#movers" aria-current={tab === "movers" ? "page" : undefined} onClick={(e) => { e.preventDefault(); setTab("movers"); }}>طلبات الشركات ({movers.length})</a>
      </div>
      {error ? <p>{error}</p> : null}
      {saved ? <p className="saved">{saved}</p> : null}
      {tab === "quotes"
        ? quotes.map((quote) => (
            <form className="card row" key={quote.id} onSubmit={(event) => saveQuote(event, quote.id)}>
              <strong>{quote.customer_name} · {quote.mobile}</strong>
              <div className="muted">{labelPlace(quote.from_district)} إلى {labelPlace(quote.to_place)} · <span dir="ltr">{String(quote.move_date).slice(0, 10)}</span> · {homes[quote.home_type] ?? quote.home_type} · {rooms[quote.rooms] ?? quote.rooms} · {labelExtras(quote.extras)}</div>
              <label>الحالة
                <select name="status" defaultValue={quote.status}>
                  {quoteStatuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label>الشركات التي أُرسل إليها الطلب (1 إلى 3)
                <input name="assignedMovers" defaultValue={quote.assigned_movers} maxLength={300} placeholder="اسم الشركة 1، اسم الشركة 2" />
              </label>
              <label>ملاحظة
                <textarea name="adminNote" defaultValue={quote.admin_note} maxLength={500} />
              </label>
              <button type="submit">حفظ</button>
            </form>
          ))
        : movers.map((mover) => (
            <form className="card row" key={mover.id} onSubmit={(event) => saveMover(event, mover.id)}>
              <strong>{mover.company_name} · سجل {mover.cr_number}</strong>
              <div className="muted">{mover.contact_person} · {mover.mobile} · شاحنات: {mover.truck_count}</div>
              <div>{mover.coverage}</div>
              <div>{mover.services}</div>
              {mover.photos_link ? <a href={mover.photos_link} target="_blank" rel="noreferrer">رابط الصور</a> : <span className="muted">لا يوجد رابط صور</span>}
              <label>الحالة
                <select name="status" defaultValue={mover.status}>
                  {moverStatuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label>ملاحظة
                <textarea name="adminNote" defaultValue={mover.admin_note} maxLength={500} />
              </label>
              <button type="submit">حفظ</button>
            </form>
          ))}
      {tab === "quotes" && quotes.length === 0 ? <p className="card">لا توجد طلبات نقل بعد.</p> : null}
      {tab === "movers" && movers.length === 0 ? <p className="card">لا توجد طلبات شركات بعد.</p> : null}
    </div>
  );
}
