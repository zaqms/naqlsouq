import type { Metadata } from "next";
import { MoverForm } from "@/components/MoverForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WHATSAPP_HREF } from "@/lib/contact";
import { parseLang } from "@/lib/lang";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }): Promise<Metadata> {
  const lang = parseLang((await searchParams).lang);
  return lang === "en"
    ? { title: "Join as a mover | NaqlSouq", description: "Register a furniture moving company with NaqlSouq. We review the commercial registration, work photos and references." }
    : { title: "انضم كشركة نقل | نقل سوق", description: "سجّل شركة نقل العفش في نقل سوق. نراجع السجل التجاري وصور العمل والمراجع." };
}

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = parseLang((await searchParams).lang);
  const ar = lang === "ar";
  return (
    <>
      <SiteHeader lang={lang} path="/join" />
      <section className="page-hero band">
        <h1>{ar ? "انضم كشركة نقل عفش" : "Join as a furniture mover"}</h1>
        <p className="lead">
          {ar
            ? "نقل سوق يحوّل طلبات أصحاب المنازل إلى شركات نقل بعد التحقق منها. أرسل بيانات شركتك، ونراجع السجل التجاري وصور العمل والمراجع قبل أي تواصل مع العملاء."
            : "NaqlSouq passes household moving requests to movers after review. Send your company details, and we check the commercial registration, work photos and references before any customer contact."}
        </p>
      </section>
      <section className="band split">
        <div className="prose">
          <section>
            <h2>{ar ? "شروط التحقق" : "Vetting criteria"}</h2>
            <p>
              {ar
                ? "نطلب سجلاً تجارياً سارياً لنشاط النقل، وصوراً من أعمال نقل حقيقية، ومراجع يمكن التواصل معها. الطلب أدناه يبدأ المراجعة، وقد نتواصل لطلب الصور والمراجع إن لم تُرفق في الرابط."
                : "We ask for a valid commercial registration for moving activity, photos of real moving work, and references we can contact. The form below starts the review. We may contact you for photos and references if they are not in the link."}
            </p>
          </section>
          <section>
            <h2>{ar ? "تواصل معنا" : "Contact us"}</h2>
            <p>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">{ar ? "واتساب" : "WhatsApp"}</a>
            </p>
          </section>
          <section>
            <h2>{ar ? "ماذا يحدث بعد الإرسال؟" : "What happens after you apply?"}</h2>
            <p>
              {ar
                ? "نراجع الطلب. إن اكتملت الشروط نتواصل معك. لا تُرسل طلبات العملاء إلى شركة قبل قبولها."
                : "We review the application. If the criteria are met, we contact you. Customer requests are not sent to a company before it is approved."}
            </p>
          </section>
        </div>
        <MoverForm lang={lang} />
      </section>
      <SiteFooter lang={lang} />
    </>
  );
}
