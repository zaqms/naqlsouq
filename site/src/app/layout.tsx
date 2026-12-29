import type { Metadata } from "next";
import { headers } from "next/headers";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import "./globals.css";

export const metadata: Metadata = {
  title: "نقل سوق | عروض أسعار نقل العفش في الرياض",
  description: "اطلب عروض أسعار مجانية لنقل العفش في الرياض. حتى 3 شركات نقل نتحقق منها، ودون التزام.",
  icons: { icon: "/favicon.svg" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = (await headers()).get("x-naql-lang") === "en" ? "en" : "ar";
  return (
    <html lang={lang} dir={lang === "en" ? "ltr" : "rtl"}>
      <head>
        <meta property="og:title" content="NaqlSouq" />
        <meta property="og:site_name" content="NaqlSouq" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        {children}
        <WhatsAppFloat lang={lang} />
      </body>
    </html>
  );
}
