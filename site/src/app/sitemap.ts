import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { allPlaces } from "@/lib/places";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "127.0.0.1:3000";
  const proto = h.get("x-forwarded-proto") || "http";
  const base = `${proto}://${host}`;
  const paths = ["/", "/join", "/privacy", "/ahya-riyadh", ...allPlaces.map((place) => `/naql-afsh/${place.slug}`)];
  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
