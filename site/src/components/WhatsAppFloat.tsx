import { WHATSAPP_HREF } from "@/lib/contact";
import type { Lang } from "@/lib/lang";

export function WhatsAppFloat({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  return (
    <a
      className="wa-float"
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ar ? "واتساب" : "WhatsApp"}
    >
      <span aria-hidden="true">{ar ? "واتساب" : "WhatsApp"}</span>
    </a>
  );
}
