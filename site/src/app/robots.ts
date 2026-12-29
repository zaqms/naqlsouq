import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "127.0.0.1:3000";
  const proto = h.get("x-forwarded-proto") || "http";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/thank-you", "/api/"],
    },
    sitemap: `${proto}://${host}/sitemap.xml`,
  };
}
