import Link from "next/link";

export default function NotFound() {
  return (
    <main className="band">
      <h1>الصفحة غير موجودة</h1>
      <p className="lead">تحقق من الرابط أو ارجع إلى الصفحة الرئيسية.</p>
      <p style={{ marginTop: 18 }}>
        <Link className="btn" href="/">نقل سوق</Link>
      </p>
    </main>
  );
}
