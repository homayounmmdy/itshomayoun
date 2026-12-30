import { ThemeSwitch } from "nextra-theme-blog";
import { Search } from "nextra/components";
import { Link } from "next-view-transitions";

export default function SiteFooter() {
  return (
    <footer className="site-footer" data-pagefind-ignore="all">
      <div className="site-footer__inner">
        <div className="site-footer__search"><Search placeholder="جستجو..." /></div>
        <div className="site-footer__links">
          <Link href="/stories">روایت‌ها</Link>
          <Link href="/posts">آرشیو فنی</Link>
          <Link href="/playlists">فهرست‌ها</Link>
          <a href="/rss.xml" target="_blank" rel="noreferrer">RSS</a>
          <a href="https://github.com/homayounmmdy" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} همایون محمدی</span>
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  );
}
