import { requireIdentity } from "../../../../cursor/identity";
import { siteFetch } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const response = await siteFetch("/api/internal/quotes");
  const data = await response.json();
  return Response.json(data, { status: response.status, headers: { "cache-control": "private, no-store" } });
}

export async function PATCH(request: Request) {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  const body = await request.text();
  const response = await siteFetch("/api/internal/quotes", {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body,
  });
  const data = await response.json();
  return Response.json(data, { status: response.status, headers: { "cache-control": "private, no-store" } });
}
