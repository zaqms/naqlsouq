export type Lang = "ar" | "en";

export function parseLang(value: string | string[] | undefined | null): Lang {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "en" ? "en" : "ar";
}

export function withLang(path: string, lang: Lang): string {
  if (lang !== "en") return path;
  return path.includes("?") ? `${path}&lang=en` : `${path}?lang=en`;
}

export function t<T>(lang: Lang, pair: { ar: T; en: T }): T {
  return pair[lang];
}
