import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { parseLang } from "@/lib/lang";

export const metadata: Metadata = {
  title: "الخصوصية | نقل سوق",
  description: "كيف يستخدم نقل سوق بيانات طلبات نقل العفش وطلبات انضمام الشركات.",
};

export default async function PrivacyPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = parseLang((await searchParams).lang);
  const ar = lang === "ar";
  return (
    <>
      <SiteHeader lang={lang} path="/privacy" />
      <section className="page-hero band">
        <h1>{ar ? "الخصوصية" : "Privacy"}</h1>
      </section>
      <section className="band prose">
        <section>
          <h2>{ar ? "ما الذي نجمعه؟" : "What we collect"}</h2>
          <p>
            {ar
              ? "في طلب النقل نجمع حي الانطلاق والوجهة والموعد ونوع السكن وعدد الغرف والخدمات الإضافية والاسم ورقم الجوال. في طلب الشركة نجمع اسم الشركة ورقم السجل التجاري واسم المسؤول والجوال ونطاق التغطية والخدمات وعدد الشاحنات ورابط الصور إن وُجد."
              : "A moving request collects the starting district, destination, date, home type, room count, extras, name and mobile number. A company application collects the company name, CR number, contact person, mobile, coverage, services, truck count, and a photo link if provided."}
          </p>
        </section>
        <section>
          <h2>{ar ? "لماذا نستخدمها؟" : "Why we use it"}</h2>
          <p>
            {ar
              ? "لمراجعة الطلب والتواصل معك ومشاركته مع 3 شركات نقل كحد أقصى بعد التأكيد. لا نبيع البيانات لقائمة مفتوحة من المعلنين."
              : "To review the request, contact you, and share it with up to 3 movers after confirmation. We do not sell the data to an open list of advertisers."}
          </p>
        </section>
        <section>
          <h2>{ar ? "التصحيح والحذف" : "Correction and deletion"}</h2>
          <p>
            {ar
              ? "يمكنك طلب تصحيح بياناتك أو حذفها عبر زر واتساب في الموقع. تُحفظ الطلبات لدى مشغّل المنصة لمراجعتها."
              : "You can ask for your data to be corrected or deleted with the WhatsApp button on the site. Requests are kept by the marketplace operator for review."}
          </p>
        </section>
      </section>
      <SiteFooter lang={lang} />
    </>
  );
}
