import { Link } from "next-view-transitions";

export default function NotFound() {
  return (
    <div className="home-anim" style={{ textAlign: "center", padding: "4rem 0" }}>
      <p className="archive-eyebrow">۴۰۴</p>
      <h1>این صفحه پیدا نشد.</h1>
      <p>شاید نشانی عوض شده. از جستجوی بالای صفحه استفاده کن یا سری به همهٔ نوشته‌ها بزن.</p>
      <p><Link href="/posts">همهٔ نوشته‌ها ←</Link></p>
    </div>
  );
}
