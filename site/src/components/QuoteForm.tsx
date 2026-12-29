"use client";

import { FormEvent, useMemo, useState } from "react";
import { cities, formDistricts } from "@/lib/places";
import { extraOptions, homeTypes, roomOptions } from "@/lib/quotes";
import { normalizeSaudiMobile } from "@/lib/validate";
import type { Lang } from "@/lib/lang";

const copy = {
  ar: {
    title: "اطلب عروض أسعار مجانية",
    step: (n: number) => `الخطوة ${n} من 2`,
    from: "النقل من (حي في الرياض)",
    toKind: "الوجهة",
    district: "حي في الرياض",
    city: "مدينة أخرى",
    to: "النقل إلى",
    date: "موعد النقل",
    home: "نوع السكن",
    apartment: "شقة",
    villa: "فيلا",
    rooms: "عدد الغرف",
    extras: "خدمات إضافية",
    packing: "تغليف",
    assembly: "فك وتركيب الأثاث",
    storage: "تخزين",
    ac: "فك المكيفات",
    name: "الاسم",
    mobile: "رقم الجوال",
    next: "التالي",
    back: "رجوع",
    send: "أرسل الطلب",
    consent: "أوافق على استخدام بياناتي لمراجعة الطلب ومشاركته مع 3 شركات نقل كحد أقصى بعد التأكيد.",
    promise: "مجاني. حتى 3 عروض من شركات نتحقق منها. دون التزام.",
    choose: "اختر",
    errFrom: "اختر حي الانطلاق.",
    errTo: "اختر الوجهة.",
    errDate: "اختر موعد النقل.",
    errHome: "اختر نوع السكن.",
    errRooms: "اختر عدد الغرف.",
    errName: "اكتب الاسم.",
    errMobile: "أدخل رقم جوال سعودي يبدأ بـ 05 ويتكون من 10 أرقام.",
    errConsent: "يلزم الموافقة قبل الإرسال.",
    fail: "تعذر الإرسال. بياناتك ما زالت هنا، حاول مرة أخرى.",
    roomsMap: { studio: "استوديو", "1": "غرفة", "2": "غرفتان", "3": "3 غرف", "4": "4 غرف", "5plus": "5 غرف أو أكثر" },
  },
  en: {
    title: "Request free quotes",
    step: (n: number) => `Step ${n} of 2`,
    from: "Moving from (Riyadh district)",
    toKind: "Destination",
    district: "A Riyadh district",
    city: "Another city",
    to: "Moving to",
    date: "Move date",
    home: "Home type",
    apartment: "Apartment",
    villa: "Villa",
    rooms: "Number of rooms",
    extras: "Extras",
    packing: "Packing",
    assembly: "Dismantling and assembly",
    storage: "Storage",
    ac: "AC removal",
    name: "Name",
    mobile: "Mobile number",
    next: "Next",
    back: "Back",
    send: "Send request",
    consent: "I agree that my details may be used to review this request and shared with up to 3 movers after confirmation.",
    promise: "Free. Up to 3 quotes from vetted movers. No obligation.",
    choose: "Choose",
    errFrom: "Choose the starting district.",
    errTo: "Choose the destination.",
    errDate: "Choose the move date.",
    errHome: "Choose the home type.",
    errRooms: "Choose the number of rooms.",
    errName: "Enter your name.",
    errMobile: "Enter a Saudi mobile number starting with 05, 10 digits.",
    errConsent: "Consent is required before sending.",
    fail: "Sending failed. Your details are still here. Try again.",
    roomsMap: { studio: "Studio", "1": "1 room", "2": "2 rooms", "3": "3 rooms", "4": "4 rooms", "5plus": "5 or more rooms" },
  },
} as const;

export function QuoteForm({
  lang,
  defaultFrom = "",
  defaultTo = "",
  defaultToKind = "district",
  sourcePage = "/",
}: {
  lang: Lang;
  defaultFrom?: string;
  defaultTo?: string;
  defaultToKind?: "district" | "city";
  sourcePage?: string;
}) {
  const c = copy[lang];
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [step, setStep] = useState(1);
  const [fromDistrict, setFromDistrict] = useState(defaultFrom);
  const [toKind, setToKind] = useState<"district" | "city">(defaultToKind);
  const [toPlace, setToPlace] = useState(defaultTo);
  const [moveDate, setMoveDate] = useState("");
  const [homeType, setHomeType] = useState("");
  const [rooms, setRooms] = useState("");
  const [extras, setExtras] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function toggleExtra(value: string) {
    setExtras((current) => (current.includes(value) ? current.filter((item) => item !== value) : [...current, value]));
  }

  function validateStep1() {
    if (!fromDistrict) return c.errFrom;
    if (!toPlace) return c.errTo;
    if (!moveDate) return c.errDate;
    if (!homeType) return c.errHome;
    if (!rooms) return c.errRooms;
    return "";
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    if (step === 1) {
      const message = validateStep1();
      setError(message);
      if (!message) setStep(2);
      return;
    }
    if (customerName.trim().length < 2) return setError(c.errName);
    if (!normalizeSaudiMobile(mobile)) return setError(c.errMobile);
    if (!consent) return setError(c.errConsent);
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fromDistrict,
          toPlace,
          toKind,
          moveDate,
          homeType,
          rooms,
          extras,
          customerName,
          mobile,
          lang,
          sourcePage,
          website,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; id?: string };
      if (!response.ok || !data.ok || !data.id) throw new Error("fail");
      const summary = {
        kind: "quote",
        id: data.id,
        lang,
        rows: [
          [c.from, formDistricts.find((d) => d.slug === fromDistrict)?.[lang] ?? fromDistrict],
          [c.to, (toKind === "city" ? cities : formDistricts).find((d) => d.slug === toPlace)?.[lang] ?? toPlace],
          [c.date, moveDate],
          [c.home, homeType === "villa" ? c.villa : c.apartment],
          [c.rooms, c.roomsMap[rooms as keyof typeof c.roomsMap] ?? rooms],
        ],
      };
      sessionStorage.setItem("naqlsouq_thanks", JSON.stringify(summary));
      location.assign(lang === "en" ? "/thank-you?lang=en" : "/thank-you");
    } catch {
      setBusy(false);
      setError(c.fail);
    }
  }

  const destinations = toKind === "city" ? cities : formDistricts;

  return (
    <form className="card" id="lead" onSubmit={onSubmit} noValidate>
      <div>
        <h2>{c.title}</h2>
        <p style={{ color: "var(--soft)" }}>{c.step(step)}</p>
      </div>
      <p className="reassure">{c.promise}</p>
      {step === 1 ? (
        <div className="step">
          <div className="f">
            <label htmlFor="fromDistrict">{c.from}</label>
            <select id="fromDistrict" value={fromDistrict} onChange={(e) => setFromDistrict(e.target.value)}>
              <option value="">{c.choose}</option>
              {formDistricts.map((d) => (
                <option key={d.slug} value={d.slug}>{d[lang]}</option>
              ))}
            </select>
          </div>
          <div className="f">
            <label htmlFor="toKind">{c.toKind}</label>
            <select
              id="toKind"
              value={toKind}
              onChange={(e) => {
                setToKind(e.target.value as "district" | "city");
                setToPlace("");
              }}
            >
              <option value="district">{c.district}</option>
              <option value="city">{c.city}</option>
            </select>
          </div>
          <div className="f">
            <label htmlFor="toPlace">{c.to}</label>
            <select id="toPlace" value={toPlace} onChange={(e) => setToPlace(e.target.value)}>
              <option value="">{c.choose}</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>{d[lang]}</option>
              ))}
            </select>
          </div>
          <div className="two">
            <div className="f">
              <label htmlFor="moveDate">{c.date}</label>
              <input id="moveDate" type="date" min={today} value={moveDate} onChange={(e) => setMoveDate(e.target.value)} />
            </div>
            <div className="f">
              <label htmlFor="homeType">{c.home}</label>
              <select id="homeType" value={homeType} onChange={(e) => setHomeType(e.target.value)}>
                <option value="">{c.choose}</option>
                {homeTypes.map((value) => (
                  <option key={value} value={value}>{value === "villa" ? c.villa : c.apartment}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="f">
            <label htmlFor="rooms">{c.rooms}</label>
            <select id="rooms" value={rooms} onChange={(e) => setRooms(e.target.value)}>
              <option value="">{c.choose}</option>
              {roomOptions.map((value) => (
                <option key={value} value={value}>{c.roomsMap[value]}</option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        <div className="step">
          <div>
            <div className="lab">{c.extras}</div>
            <div className="chips">
              {extraOptions.map((value) => (
                <button key={value} type="button" aria-pressed={extras.includes(value)} onClick={() => toggleExtra(value)}>
                  {c[value]}
                </button>
              ))}
            </div>
          </div>
          <div className="f">
            <label htmlFor="customerName">{c.name}</label>
            <input id="customerName" value={customerName} onChange={(e) => setCustomerName(e.target.value)} autoComplete="name" maxLength={80} />
          </div>
          <div className="f">
            <label htmlFor="mobile">{c.mobile}</label>
            <input id="mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} inputMode="tel" dir="ltr" placeholder="05xxxxxxxx" maxLength={20} autoComplete="tel" />
          </div>
          <label className="ok">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>{c.consent}</span>
          </label>
        </div>
      )}
      <div className="trap" aria-hidden="true">
        <input id="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <p className="err" role="alert">{error}</p>
      <div className="go">
        {step === 2 ? (
          <button className="btn alt" type="button" onClick={() => { setStep(1); setError(""); }}>{c.back}</button>
        ) : null}
        <button className="btn" type="submit" disabled={busy}>{step === 1 ? c.next : c.send}</button>
      </div>
    </form>
  );
}
