import { PHONE_DISPLAY, TEL_HREF, WHATSAPP_HREF } from "@/lib/contact";
import { districts, routes } from "@/lib/places";
import { withLang, type Lang } from "@/lib/lang";

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="band site-footer">
      <div>
        <a className="logo" href={withLang("/", lang)}>نقل سوق</a>
        <p>
          {lang === "ar"
            ? "منصة وسيطة لطلب عروض نقل العفش. لا ننقل الأثاث بأنفسنا، والتعاقد يكون مباشرة مع شركة النقل التي تختارها."
            : "A marketplace for furniture-moving quotes. We do not move furniture ourselves. You contract directly with the mover you choose."}
        </p>
        <p className="footer-contact">
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
            {lang === "ar" ? "واتساب" : "WhatsApp"}
          </a>
          {" · "}
          <a href={TEL_HREF} dir="ltr">{PHONE_DISPLAY}</a>
        </p>
      </div>
      <div className="footer-nav">
        <h2>{lang === "ar" ? "أحياء الرياض" : "Riyadh districts"}</h2>
        {districts.slice(0, 8).map((d) => (
          <a key={d.slug} href={withLang(`/naql-afsh/${d.slug}`, lang)}>
            {lang === "ar" ? `نقل عفش ${d.ar}` : `Moving in ${d.en}`}
          </a>
        ))}
        <a href={withLang("/ahya-riyadh", lang)}>{lang === "ar" ? "كل الأحياء" : "All districts"}</a>
      </div>
      <div className="footer-nav">
        <h2>{lang === "ar" ? "روابط" : "Links"}</h2>
        {routes.map((r) => (
          <a key={r.slug} href={withLang(`/naql-afsh/${r.slug}`, lang)}>
            {lang === "ar" ? r.ar : r.en}
          </a>
        ))}
        <a href={withLang("/join", lang)}>{lang === "ar" ? "انضم كشركة نقل" : "Join as a mover"}</a>
        <a href={withLang("/privacy", lang)}>{lang === "ar" ? "الخصوصية" : "Privacy"}</a>
      </div>
    </footer>
  );
}
