export function siteOrigin(): string {
  return process.env.NAQLSOUQ_SITE_ORIGIN?.trim() || "http://127.0.0.1:3000";
}

export function siteHeaders(): HeadersInit {
  const secret = process.env.ADMIN_BRIDGE_SECRET?.trim() ?? "";
  return secret ? { authorization: `Bearer ${secret}` } : {};
}

export async function siteFetch(path: string, init?: RequestInit) {
  const response = await fetch(`${siteOrigin()}${path}`, {
    ...init,
    headers: { ...siteHeaders(), ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  return response;
}
