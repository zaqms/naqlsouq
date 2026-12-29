import { headers } from "next/headers";
import { getIdentity } from "../../cursor/identity";
import { AdminBoard } from "@/components/AdminBoard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const identity = await getIdentity(await headers());
  if (!identity.verified) {
    return (
      <main className="wrap">
        <h1>يلزم تسجيل الدخول</h1>
        <p className="muted">لوحة الإدارة خاصة، وتفتح بعد تسجيل الدخول عبر Grok Bot.</p>
      </main>
    );
  }
  return (
    <>
      <header>
        <strong>نقل سوق · الإدارة</strong>
        <span>{identity.kind === "person" ? identity.name || "مشغّل" : identity.name}</span>
      </header>
      <AdminBoard />
    </>
  );
}
