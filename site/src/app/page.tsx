import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { parseLang, withLang } from "@/lib/lang";
import { districts, routes } from "@/lib/places";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }): Promise<Metadata> {
  const lang = parseLang((await searchParams).lang);
  return lang === "en"
    ? {
        title: "NaqlSouq | Furniture moving quotes in Riyadh",
        description: "Request free furniture-moving quotes in Riyadh. Up to 3 vetted movers, no obligation.",
      }
    : {
        title: "نقل سوق | عروض أسعار نقل العفش في الرياض",
        description: "اطلب عروض أسعار مجانية لنقل العفش في الرياض. حتى 3 شركات نقل نتحقق منها، ودون التزام.",
      };
}

const faqs = {
  ar: [
    ["هل الخدمة مجانية؟", "نعم لصاحب المنزل. شركات النقل تدفع مقابل الطلبات المطابقة. خلال الإطلاق تكون الطلبات المطابقة الأولى مجانية، ثم سعر كل طلب مطابق 100 ريال."],
    ["هل تنقلون العفش بأنفسكم؟", "لا. نحن منصة وسيطة. الشركة التي تختارها تتعاقد معك وتنفذ النقل."],
    ["كم عرض سعر يصلني؟", "حتى 3 عروض كحد أقصى، وقد يكون العدد أقل إذا لم تتوفر شركات مناسبة لموعدك."],
    ["متى تتصلون بي؟", "نتواصل خلال يوم عمل واحد لتأكيد التفاصيل، خلال ساعات العمل بتوقيت الرياض."],
    ["ما المدن التي تغطونها؟", "نبدأ من الرياض، ونستقبل أيضاً النقل إلى مدن مثل جدة والدمام والخبر ومكة. إن كانت وجهتك مدينة أخرى، أرسل الطلب وسنخبرك عند الاتصال."],
    ["كيف تُستخدم بياناتي؟", "نستخدمها لمراجعة الطلب ومشاركته مع 3 شركات كحد أقصى بعد التأكيد. يمكنك طلب تصحيح بياناتك أو حذفها."],
  ],
  en: [
    ["Is the service free?", "Yes for the household. Movers pay for matched leads. During launch the first matched leads are free, then each matched lead costs SAR 100."],
    ["Do you move the furniture yourselves?", "No. We are a marketplace. The mover you choose contracts with you and carries out the move."],
    ["How many quotes will I get?", "Up to 3. The number may be lower if suitable movers are not available for your date."],
    ["When do you call?", "We contact you within one business day to confirm the details, during Riyadh business hours."],
    ["Which cities do you cover?", "We start in Riyadh and also take moves to cities such as Jeddah, Dammam, Khobar and Makkah. If your destination is another city, send the request and we will tell you on the call."],
    ["How is my data used?", "To review the request and share it with up to 3 movers after confirmation. You can ask us to correct or delete your data."],
  ],
} as const;

export default async function HomePage({ searchParams }: { searchParams: Promise<{ lang?: string; from?: string }> }) {
  const params = await searchParams;
  const lang = parseLang(params.lang);
  const ar = lang === "ar";
  const faq = faqs[lang];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "NaqlSouq",
              alternateName: "نقل سوق",
              description: ar
                ? "منصة لطلب عروض أسعار نقل العفش في الرياض"
                : "A marketplace for furniture-moving quotes in Riyadh",
            },
            {
              "@type": "WebSite",
              name: "NaqlSouq",
              inLanguage: lang,
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }}
      />
      <SiteHeader lang={lang} path="/" />
      <section className="hero band" id="top">
        <div className="say">
          <h1>{ar ? "عروض أسعار نقل العفش في الرياض" : "Furniture moving quotes in Riyadh"}</h1>
          <p>
            {ar
              ? "الخدمة مجانية لأصحاب المنازل. نتصل بك لتأكيد تفاصيل النقل، ثم نرسل طلبك إلى 3 شركات نقل كحد أقصى بعد التحقق منها."
              : "Free for households. We call to confirm the move details, then send your request to up to 3 vetted movers."}
          </p>
          <ul className="trust">
            <li>{ar ? "مجاناً للعملاء" : "Free for customers"}</li>
            <li>{ar ? "شركات نتحقق منها قبل انضمامها" : "Movers vetted before they join"}</li>
            <li>{ar ? "3 عروض أسعار كحد أقصى" : "Up to 3 quotes"}</li>
          </ul>
        </div>
        <div id="request">
          <QuoteForm lang={lang} defaultFrom={params.from ?? ""} sourcePage="/" />
        </div>
      </section>

      <section className="band how" id="how">
        <h2>{ar ? "من الطلب إلى عرض السعر" : "From request to quote"}</h2>
        <ol>
          <li>
            <h3>{ar ? "أرسل طلبك" : "Send your request"}</h3>
            <p>{ar ? "الحي والوجهة والموعد وحجم المنزل في خطوتين." : "District, destination, date and home size, in two short steps."}</p>
          </li>
          <li>
            <h3>{ar ? "نتصل ونتأكد" : "We call and check"}</h3>
            <p>{ar ? "نتأكد من الموقع والخدمات حتى تتمكن الشركات من التسعير بدقة." : "We confirm the location and services so movers can price the job properly."}</p>
          </li>
          <li>
            <h3>{ar ? "قارن واختر" : "Compare and choose"}</h3>
            <p>{ar ? "تتواصل معك 3 شركات كحد أقصى، وتتعاقد مباشرة مع من تختار، دون أي التزام." : "Up to 3 movers contact you. You contract directly with the one you prefer, or none."}</p>
          </li>
        </ol>
      </section>

      <section className="band vet" id="vetting">
        <h2>{ar ? "كيف نتحقق من شركات النقل" : "How we check the movers"}</h2>
        <p className="lead">
          {ar
            ? "قبل أن نشارك بياناتك، نتأكد من أن كل شركة اجتازت خطوات التحقق التالية."
            : "Before we share your details, we make sure every mover has passed these checks."}
        </p>
        <ol>
          <li>
            <h3>{ar ? "سجل تجاري ساري لنشاط النقل" : "A valid moving commercial registration"}</h3>
            <p>{ar ? "نتأكد من أن الشركة مسجلة، وأن نشاطها يشمل نقل العفش أو نقل الأثاث." : "We check that the company is registered and that its activity covers furniture moving."}</p>
          </li>
          <li>
            <h3>{ar ? "صور عمل حقيقي" : "Photos of real work"}</h3>
            <p>{ar ? "نراجع صوراً من نقل سابق نفذته الشركة، لا صوراً عامة من الإنترنت." : "We review photos from moves the company actually carried out, not generic images from the internet."}</p>
          </li>
          <li>
            <h3>{ar ? "مراجع من عملاء سابقين" : "References from past clients"}</h3>
            <p>{ar ? "نطلب بيانات مراجع يمكن التواصل معهم للسؤال عن التجربة." : "We ask for references we can contact about the company’s work."}</p>
          </li>
        </ol>
      </section>

      <section className="band">
        <h2>{ar ? "نقل عفش حسب الحي" : "Furniture moving by district"}</h2>
        <p className="lead">{ar ? "صفحات مستقلة لأحياء الرياض، ولكل صفحة تفاصيل تناسب الحي." : "Separate pages for Riyadh districts, each with copy that fits that area."}</p>
        <div className="places">
          {districts.map((d) => (
            <a key={d.slug} href={withLang(`/naql-afsh/${d.slug}`, lang)}>
              {ar ? `نقل عفش ${d.ar}` : `Moving in ${d.en}`}
            </a>
          ))}
        </div>
      </section>

      <section className="band" style={{ background: "var(--sand)" }}>
        <h2>{ar ? "نقل بين المدن" : "Intercity moves"}</h2>
        <div className="places">
          {routes.map((r) => (
            <a key={r.slug} href={withLang(`/naql-afsh/${r.slug}`, lang)}>{ar ? r.ar : r.en}</a>
          ))}
        </div>
      </section>

      <section className="band join" id="join">
        <div className="split">
          <div>
            <h2>{ar ? "هل لديك شركة نقل عفش؟" : "Do you run a furniture moving company?"}</h2>
            <p className="lead">
              {ar
                ? "انضم إلى نقل سوق لتصلك طلبات نقل تناسب نطاق عملك. الطلبات المطابقة الأولى مجانية خلال الإطلاق، ثم سعر كل طلب مطابق 100 ريال."
                : "Join NaqlSouq to receive moving requests that match your coverage. The first matched leads are free during launch, then each matched lead costs SAR 100."}
            </p>
            <ul>
              <li>{ar ? "نتأكد من كل طلب مع العميل قبل إرساله" : "We check each request with the customer before sending it"}</li>
              <li>{ar ? "3 شركات كحد أقصى لكل طلب" : "No more than 3 movers per request"}</li>
              <li><a href={withLang("/join", lang)}>{ar ? "صفحة الانضمام وشروط التحقق" : "Join page and vetting criteria"}</a></li>
            </ul>
          </div>
          <p className="card" style={{ color: "var(--ink)" }}>
            {ar
              ? "نموذج تسجيل الشركات في صفحة مستقلة، مع شرح الدفع مقابل الطلب وشروط السجل التجاري وصور العمل والمراجع."
              : "The company form is on its own page, with the pay-per-lead explanation and the registration, photo and reference checks."}
            <a className="btn" href={withLang("/join", lang)} style={{ marginTop: 16 }}>{ar ? "انضم كشركة نقل" : "Join as a mover"}</a>
          </p>
        </div>
      </section>

      <section className="band faq" id="faq">
        <h2>{ar ? "أسئلة قبل الإرسال" : "Questions before you send"}</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <SiteFooter lang={lang} />
    </>
  );
}
