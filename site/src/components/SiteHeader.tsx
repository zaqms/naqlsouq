import { PHONE_DISPLAY, TEL_HREF, WHATSAPP_HREF } from "@/lib/contact";
import { withLang, type Lang } from "@/lib/lang";

export function SiteHeader({ lang, path = "/" }: { lang: Lang; path?: string }) {
  const other = lang === "ar" ? "en" : "ar";
  const switchHref = other === "en" ? `${path}${path.includes("?") ? "&" : "?"}lang=en` : path;
  return (
    <header className="band site">
      <a className="logo" href={withLang("/", lang)}>
        نقل سوق
        <small>{lang === "ar" ? "عروض نقل العفش في الرياض" : "Furniture moving quotes in Riyadh"}</small>
      </a>
      <nav>
        <a href={withLang("/#how", lang)}>{lang === "ar" ? "كيف نعمل" : "How it works"}</a>
        <a href={withLang("/ahya-riyadh", lang)}>{lang === "ar" ? "أحياء الرياض" : "Riyadh districts"}</a>
        <a href={withLang("/join", lang)}>{lang === "ar" ? "للشركات" : "For movers"}</a>
      </nav>
      <a className="header-phone" href={TEL_HREF} dir="ltr">
        {PHONE_DISPLAY}
      </a>
      <a className="header-wa" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
        {lang === "ar" ? "واتساب" : "WhatsApp"}
      </a>
      <a className="btn header-cta" href={withLang("/#request", lang)}>
        {lang === "ar" ? "اطلب عروض أسعار" : "Get free quotes"}
      </a>
      <a className="lang" href={switchHref} lang={other}>
        {lang === "ar" ? "English" : "العربية"}
      </a>
    </header>
  );
}
