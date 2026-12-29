const ARABIC_INDIC = /[٠-٩]/g;
const EASTERN_INDIC = /[۰-۹]/g;

export function westernDigits(value: string): string {
  return value
    .replace(ARABIC_INDIC, (d) => String(d.charCodeAt(0) - 1632))
    .replace(EASTERN_INDIC, (d) => String(d.charCodeAt(0) - 1776));
}

export function normalizeSaudiMobile(value: string): string | null {
  const digits = westernDigits(value).replace(/\D/g, "");
  const match = digits.match(/^(?:00966|966|0)?(5\d{8})$/);
  return match ? `0${match[1]}` : null;
}

export function normalizeCr(value: string): string | null {
  const digits = westernDigits(value).replace(/\D/g, "");
  return /^\d{10}$/.test(digits) ? digits : null;
}

export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(`naqlsouq:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
