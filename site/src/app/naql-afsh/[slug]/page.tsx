import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { parseLang, withLang } from "@/lib/lang";
import { allPlaces, getPlace } from "@/lib/places";

export function generateStaticParams() {
  return allPlaces.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lang = parseLang((await searchParams).lang);
  const place = getPlace(slug);
  if (!place) return { title: "نقل سوق" };
  return {
    title: lang === "ar" ? place.titleAr : place.titleEn,
    description: lang === "ar" ? place.descriptionAr : place.descriptionEn,
    alternates: {
      canonical: `/naql-afsh/${place.slug}`,
      languages: {
        ar: `/naql-afsh/${place.slug}`,
        en: `/naql-afsh/${place.slug}?lang=en`,
      },
    },
  };
}

export default async function PlacePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug } = await params;
  const lang = parseLang((await searchParams).lang);
  const place = getPlace(slug);
  if (!place) notFound();
  const ar = lang === "ar";
  const defaultFrom = place.kind === "district" ? place.slug : "";
  const defaultTo = place.kind === "route" ? place.slug.replace("riyadh-", "") : "";
  const defaultToKind = place.kind === "route" ? "city" : "district";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: ar ? place.h1Ar : place.h1En,
              serviceType: ar ? "نقل عفش" : "Furniture moving",
              areaServed: ar ? place.ar : place.en,
              provider: { "@type": "Organization", name: "NaqlSouq" },
              description: ar ? place.descriptionAr : place.descriptionEn,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: ar ? "الرئيسية" : "Home", item: "/" },
                { "@type": "ListItem", position: 2, name: ar ? place.ar : place.en, item: `/naql-afsh/${place.slug}` },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: place.faqs.map((faq) => ({
                "@type": "Question",
                name: ar ? faq.qAr : faq.qEn,
                acceptedAnswer: { "@type": "Answer", text: ar ? faq.aAr : faq.aEn },
              })),
            },
          ],
        }}
      />
      <SiteHeader lang={lang} path={`/naql-afsh/${place.slug}`} />
      <section className="hero band">
        <div className="say">
          <h1>{ar ? place.h1Ar : place.h1En}</h1>
          <p>{ar ? place.leadAr : place.leadEn}</p>
          <ul className="trust">
            <li>{ar ? "مجاناً للعملاء" : "Free for customers"}</li>
            <li>{ar ? "حتى 3 عروض" : "Up to 3 quotes"}</li>
            <li>{ar ? "دون التزام" : "No obligation"}</li>
          </ul>
        </div>
        <div id="request">
          <QuoteForm
            lang={lang}
            defaultFrom={defaultFrom}
            defaultTo={defaultTo}
            defaultToKind={defaultToKind}
            sourcePage={`/naql-afsh/${place.slug}`}
          />
        </div>
      </section>
      <section className="band prose">
        {place.sections.map((section) => (
          <section key={section.hAr}>
            <h2>{ar ? section.hAr : section.hEn}</h2>
            <p>{ar ? section.pAr : section.pEn}</p>
          </section>
        ))}
      </section>
      <section className="band faq" style={{ background: "var(--sand)" }}>
        <h2>{ar ? "أسئلة شائعة" : "Common questions"}</h2>
        {place.faqs.map((faq) => (
          <details key={faq.qAr}>
            <summary>{ar ? faq.qAr : faq.qEn}</summary>
            <p>{ar ? faq.aAr : faq.aEn}</p>
          </details>
        ))}
      </section>
      <section className="band">
        <h2>{ar ? "صفحات قريبة" : "Nearby pages"}</h2>
        <div className="places">
          {place.nearby.map((near) => {
            const item = getPlace(near);
            if (!item) return null;
            return (
              <a key={near} href={withLang(`/naql-afsh/${near}`, lang)}>
                {ar ? (item.kind === "district" ? `نقل عفش ${item.ar}` : item.ar) : item.en}
              </a>
            );
          })}
          <a href={withLang("/ahya-riyadh", lang)}>{ar ? "كل الأحياء" : "All districts"}</a>
        </div>
      </section>
      <SiteFooter lang={lang} />
    </>
  );
}
