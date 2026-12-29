import type { Metadata } from "next";
import { MoverForm } from "@/components/MoverForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PHONE_DISPLAY, WHATSAPP_HREF } from "@/lib/contact";
import { parseLang } from "@/lib/lang";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }): Promise<Metadata> {
  const lang = parseLang((await searchParams).lang);
  return lang === "en"
    ? { title: "Join as a mover | NaqlSouq", description: "Register a furniture moving company with NaqlSouq. First matched leads are free during launch, then SAR 100 per matched lead." }
    : { title: "انضم كشركة نقل | نقل سوق", description: "سجّل شركة نقل العفش في نقل سوق. الطلبات المطابقة الأولى مجانية خلال الإطلاق، ثم 100 ريال لكل طلب مطابق." };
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
            ? "نقل سوق يحوّل طلبات أصحاب المنازل إلى شركات نقل بعد التحقق منها. العميل لا يدفع للمنصة. الشركة تدفع مقابل كل طلب مطابق نحوّله إليها. الطلبات المطابقة الأولى مجانية خلال فترة الإطلاق، وبعدها سعر الطلب المطابق 100 ريال."
            : "NaqlSouq passes household moving requests to vetted movers. The customer does not pay the marketplace. The mover pays per matched lead. The first matched leads are free during launch, then each matched lead costs SAR 100."}
        </p>
      </section>
      <section className="band split">
        <div className="prose">
          <section>
            <h2>{ar ? "كيف يعمل الدفع" : "How payment works"}</h2>
            <p>
              {ar
                ? "لا يوجد اشتراك شهري في هذه المرحلة. بعد قبول شركتك، يصلك طلب عندما يطابق نطاق تغطيتك. خلال الإطلاق تكون الطلبات المطابقة الأولى مجانية، ثم يصبح سعر كل طلب مطابق 100 ريال. لن نخصم مبلغاً من هذه الصفحة."
                : "There is no monthly subscription at this stage. After your company is approved, you receive a request when it matches your coverage. During launch the first matched leads are free, then each matched lead costs SAR 100. This page does not take payment."}
            </p>
          </section>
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
              {ar ? "لأسئلة الانضمام راسلنا على واتساب " : "For joining questions, message us on WhatsApp at "}
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" dir="ltr">{PHONE_DISPLAY}</a>
              {ar ? "." : "."}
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
