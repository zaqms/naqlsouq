"use client";

import { FormEvent, useState } from "react";
import { normalizeCr, normalizeSaudiMobile } from "@/lib/validate";
import type { Lang } from "@/lib/lang";

const copy = {
  ar: {
    title: "سجّل شركتك",
    company: "اسم الشركة",
    cr: "رقم السجل التجاري",
    person: "اسم المسؤول",
    mobile: "رقم الجوال",
    coverage: "الأحياء والمدن التي تخدمها",
    services: "الخدمات",
    trucks: "عدد الشاحنات",
    photos: "رابط صور الأعمال",
    send: "أرسل طلب الانضمام",
    consent: "أوافق على استخدام بيانات الشركة لمراجعة طلب الانضمام والتواصل معي.",
    fail: "تعذر الإرسال. حاول مرة أخرى.",
    err: "أكمل الحقول المطلوبة بصيغة صحيحة. الجوال 05xxxxxxxx والسجل التجاري 10 أرقام.",
    errConsent: "يلزم الموافقة قبل الإرسال.",
  },
  en: {
    title: "Register your company",
    company: "Company name",
    cr: "CR number",
    person: "Contact person",
    mobile: "Mobile number",
    coverage: "Districts and cities you serve",
    services: "Services",
    trucks: "Truck count",
    photos: "Link to work photos",
    send: "Send application",
    consent: "I agree that the company details may be used to review this application and to contact me.",
    fail: "Sending failed. Try again.",
    err: "Complete the required fields. Mobile must be 05xxxxxxxx and the CR number 10 digits.",
    errConsent: "Consent is required before sending.",
  },
} as const;

export function MoverForm({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const payload = {
      companyName: String(form.get("companyName") || ""),
      crNumber: String(form.get("crNumber") || ""),
      contactPerson: String(form.get("contactPerson") || ""),
      mobile: String(form.get("mobile") || ""),
      coverage: String(form.get("coverage") || ""),
      services: String(form.get("services") || ""),
      truckCount: Number(form.get("truckCount") || 0),
      photosLink: String(form.get("photosLink") || ""),
      lang,
      website: String(form.get("website") || ""),
      consent: form.get("consent") === "on",
    };
    if (
      payload.companyName.trim().length < 2 ||
      !normalizeCr(payload.crNumber) ||
      payload.contactPerson.trim().length < 2 ||
      !normalizeSaudiMobile(payload.mobile) ||
      payload.coverage.trim().length < 2 ||
      payload.services.trim().length < 2 ||
      payload.truckCount < 1
    ) {
      setError(c.err);
      return;
    }
    if (!payload.consent) {
      setError(c.errConsent);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/movers", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { ok?: boolean; id?: string };
      if (!response.ok || !data.ok || !data.id) throw new Error("fail");
      sessionStorage.setItem(
        "naqlsouq_thanks",
        JSON.stringify({
          kind: "mover",
          id: data.id,
          lang,
          rows: [
            [c.company, payload.companyName],
            [c.person, payload.contactPerson],
            [c.mobile, payload.mobile],
          ],
        }),
      );
      location.assign(lang === "en" ? "/thank-you?lang=en" : "/thank-you");
    } catch {
      setBusy(false);
      setError(c.fail);
    }
  }

  return (
    <form className="card" onSubmit={onSubmit} noValidate>
      <h2>{c.title}</h2>
      <div className="two">
        <div className="f"><label htmlFor="companyName">{c.company}</label><input id="companyName" name="companyName" maxLength={100} required /></div>
        <div className="f"><label htmlFor="crNumber">{c.cr}</label><input id="crNumber" name="crNumber" dir="ltr" placeholder="10xxxxxxxx" maxLength={14} required /></div>
        <div className="f"><label htmlFor="contactPerson">{c.person}</label><input id="contactPerson" name="contactPerson" maxLength={80} required /></div>
        <div className="f"><label htmlFor="moverMobile">{c.mobile}</label><input id="moverMobile" name="mobile" dir="ltr" placeholder="05xxxxxxxx" maxLength={20} required /></div>
      </div>
      <div className="f"><label htmlFor="coverage">{c.coverage}</label><textarea id="coverage" name="coverage" maxLength={400} required /></div>
      <div className="f"><label htmlFor="services">{c.services}</label><textarea id="services" name="services" maxLength={400} required /></div>
      <div className="two">
        <div className="f"><label htmlFor="truckCount">{c.trucks}</label><input id="truckCount" name="truckCount" type="number" min={1} max={200} required /></div>
        <div className="f"><label htmlFor="photosLink">{c.photos}</label><input id="photosLink" name="photosLink" dir="ltr" placeholder="https://" maxLength={300} /></div>
      </div>
      <label className="ok"><input type="checkbox" name="consent" /><span>{c.consent}</span></label>
      <div className="trap" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <p className="err" role="alert">{error}</p>
      <button className="btn" type="submit" disabled={busy}>{c.send}</button>
    </form>
  );
}
