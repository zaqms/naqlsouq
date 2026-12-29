"use client";

import { useEffect, useState } from "react";
import { PHONE_DISPLAY, WHATSAPP_HREF } from "@/lib/contact";

type Thanks = {
  kind: "quote" | "mover";
  id: string;
  lang: "ar" | "en";
  rows: [string, string][];
};

export default function ThankYouPage() {
  const [data, setData] = useState<Thanks | null>(null);
  const lang = typeof window !== "undefined" && new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ar";

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("naqlsouq_thanks");
      if (raw) setData(JSON.parse(raw) as Thanks);
    } catch {
      setData(null);
    }
  }, []);

  const ar = (data?.lang ?? lang) === "ar";
  const quote = (data?.kind ?? "quote") === "quote";

  return (
    <main className="band thanks" style={{ marginInline: "auto" }}>
      <p><a href={ar ? "/" : "/?lang=en"}>{ar ? "نقل سوق" : "NaqlSouq"}</a></p>
      <h1 style={{ marginTop: 18 }}>
        {quote
          ? ar ? "وصل طلبك" : "Your request was received"
          : ar ? "وصل طلب الانضمام" : "Your application was received"}
      </h1>
      <p className="lead">
        {quote
          ? ar
            ? "سنتواصل معك خلال يوم عمل واحد لتأكيد التفاصيل، ثم قد تتواصل معك حتى 3 شركات نقل. الطلب مجاني ودون التزام."
            : "We will contact you within one business day to confirm the details. Up to 3 movers may then contact you. The request is free and without obligation."
          : ar
            ? "سنراجع بيانات الشركة وشروط التحقق، ثم نتواصل معك. لن تصلك طلبات عملاء قبل قبول الشركة."
            : "We will review the company details and vetting criteria, then contact you. Customer requests are not sent before approval."}
      </p>
      {data ? (
        <>
          <p className="placeholder" style={{ marginTop: 16 }}>{ar ? "رقم الطلب" : "Reference"}: {data.id}</p>
          <dl>
            {data.rows.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </>
      ) : (
        <p className="lead">{ar ? "إذا أرسلت طلباً للتو، فقد حُفظ. يمكنك العودة إلى الصفحة الرئيسية." : "If you just sent a request, it was saved. You can return to the homepage."}</p>
      )}
      <p className="lead" style={{ marginTop: 18 }}>
        {ar ? "للاستفسار راسلنا على واتساب " : "Questions? Message us on WhatsApp at "}
        <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" dir="ltr">{PHONE_DISPLAY}</a>
        {ar ? "." : "."}
      </p>
      <p style={{ marginTop: 24 }}>
        <a className="btn" href={ar ? "/" : "/?lang=en"}>{ar ? "العودة للرئيسية" : "Back to home"}</a>
        {" "}
        <a className="btn alt" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">{ar ? "واتساب" : "WhatsApp"}</a>
      </p>
    </main>
  );
}
