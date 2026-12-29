import { cities, formDistricts } from "./places";
import { cleanText, isIsoDate, normalizeSaudiMobile } from "./validate";

export const homeTypes = ["apartment", "villa"] as const;
export const roomOptions = ["studio", "1", "2", "3", "4", "5plus"] as const;
export const extraOptions = ["packing", "assembly", "storage", "ac"] as const;
export const quoteStatuses = ["new", "sent_to_movers", "won", "lost"] as const;
export const moverStatuses = ["new", "reviewing", "approved", "rejected"] as const;

export type QuoteInput = {
  fromDistrict: string;
  toPlace: string;
  toKind: "district" | "city";
  moveDate: string;
  homeType: (typeof homeTypes)[number];
  rooms: (typeof roomOptions)[number];
  extras: string[];
  customerName: string;
  mobile: string;
  lang: "ar" | "en";
  sourcePage: string;
  website: string;
};

export function parseQuote(body: unknown): QuoteInput | { error: string } {
  if (!body || typeof body !== "object") return { error: "invalid" };
  const data = body as Record<string, unknown>;
  const fromDistrict = cleanText(data.fromDistrict, 40);
  const toPlace = cleanText(data.toPlace, 40);
  const toKind = data.toKind === "city" ? "city" : data.toKind === "district" ? "district" : "";
  const moveDate = cleanText(data.moveDate, 10);
  const homeType = cleanText(data.homeType, 20);
  const rooms = cleanText(data.rooms, 10);
  const extras = Array.isArray(data.extras)
    ? data.extras.map((item) => cleanText(item, 20)).filter((item) => extraOptions.includes(item as (typeof extraOptions)[number]))
    : [];
  const customerName = cleanText(data.customerName, 80);
  const mobile = normalizeSaudiMobile(cleanText(data.mobile, 20));
  const lang = data.lang === "en" ? "en" : "ar";
  const sourcePage = cleanText(data.sourcePage, 120);
  const website = cleanText(data.website, 80);

  if (!formDistricts.some((d) => d.slug === fromDistrict)) return { error: "from" };
  if (toKind === "district" && !formDistricts.some((d) => d.slug === toPlace)) return { error: "to" };
  if (toKind === "city" && !cities.some((c) => c.slug === toPlace)) return { error: "to" };
  if (!toKind) return { error: "to" };
  if (!isIsoDate(moveDate)) return { error: "date" };
  if (!homeTypes.includes(homeType as (typeof homeTypes)[number])) return { error: "home" };
  if (!roomOptions.includes(rooms as (typeof roomOptions)[number])) return { error: "rooms" };
  if (customerName.length < 2) return { error: "name" };
  if (!mobile) return { error: "mobile" };

  return {
    fromDistrict,
    toPlace,
    toKind,
    moveDate,
    homeType: homeType as QuoteInput["homeType"],
    rooms: rooms as QuoteInput["rooms"],
    extras,
    customerName,
    mobile,
    lang,
    sourcePage,
    website,
  };
}
