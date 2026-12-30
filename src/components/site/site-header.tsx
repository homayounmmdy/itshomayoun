import { Link } from "next-view-transitions";

const NAV = [
  { href: "/stories", label: "روایت‌ها" },
  { href: "/posts", label: "آرشیو فنی" },
  { href: "/playlists", label: "فهرست‌ها" },
];

/** A thin, translucent bar fixed at the top, like apple.com's. */
export default function SiteHeader() {
  return (
    <header className="site-header" data-pagefind-ignore="all">
      <nav className="site-header__inner" aria-label="اصلی">
        <Link href="/" className="site-header__brand">همایون</Link>
        <div className="site-header__links">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
