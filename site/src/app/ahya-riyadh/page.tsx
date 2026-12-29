import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { parseLang, withLang } from "@/lib/lang";
import { districts, extraDistricts, routes } from "@/lib/places";

export const metadata: Metadata = {
  title: "نقل عفش أحياء الرياض | نقل سوق",
  description: "صفحات نقل العفش لأحياء الرياض ومسارات النقل من الرياض إلى جدة والدمام والخبر ومكة.",
};

export default async function DistrictsIndex({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = parseLang((await searchParams).lang);
  const ar = lang === "ar";
  return (
    <>
      <SiteHeader lang={lang} path="/ahya-riyadh" />
      <section className="page-hero band">
        <h1>{ar ? "نقل عفش في أحياء الرياض" : "Furniture moving in Riyadh districts"}</h1>
        <p className="lead">
          {ar
            ? "اختر الحي لتقرأ تفاصيل النقل فيه، ثم أرسل طلباً واحداً مجاناً."
            : "Choose a district to read moving notes for that area, then send one free request."}
        </p>
      </section>
      <section className="band">
        <h2>{ar ? "صفحات الأحياء" : "District pages"}</h2>
        <div className="places">
          {districts.map((d) => (
            <a key={d.slug} href={withLang(`/naql-afsh/${d.slug}`, lang)}>{ar ? d.ar : d.en}</a>
          ))}
        </div>
        <h2 style={{ marginTop: 36 }}>{ar ? "أحياء أخرى في نموذج الطلب" : "Other districts on the request form"}</h2>
        <p className="lead">{ar ? "هذه الأحياء متاحة في النموذج، وصفحاتها التفصيلية تُضاف لاحقاً." : "These districts are on the form. Dedicated pages can be added later."}</p>
        <div className="places">
          {extraDistricts.map((d) => (
            <a key={d.slug} href={withLang(`/?from=${d.slug}#request`, lang)}>{ar ? d.ar : d.en}</a>
          ))}
        </div>
        <h2 style={{ marginTop: 36 }}>{ar ? "النقل من الرياض إلى مدن أخرى" : "Moves from Riyadh to other cities"}</h2>
        <div className="places">
          {routes.map((r) => (
            <a key={r.slug} href={withLang(`/naql-afsh/${r.slug}`, lang)}>{ar ? r.ar : r.en}</a>
          ))}
        </div>
      </section>
      <SiteFooter lang={lang} />
    </>
  );
}
