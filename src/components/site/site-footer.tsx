"use client";
import { Search } from "nextra/components";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { T, type Lang } from "./i18n";
import ThemeToggle from "./theme-toggle";

export default function SiteFooter() {
  const path = usePathname() ?? "/";
  const lang: Lang = path === "/en" || path.startsWith("/en/") ? "en" : "fa";
  const t = T[lang];
  return (
    <footer className="site-footer" data-pagefind-ignore="all" dir={t.dir} lang={lang}>
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <p className="site-footer__cta">{lang === "en" ? "Write, build, learn." : "بنویس، بساز، یاد بگیر."}</p>
          <div className="site-footer__search"><Search placeholder={t.search} /></div>
        </div>
        <div className="site-footer__links">
          <Link href={t.storiesHref}>{t.nav.stories}</Link>
          <Link href="/posts">{t.nav.archive}</Link>
          <Link href="/playlists">{t.nav.lists}</Link>
          <a href="/rss.xml" target="_blank" rel="noreferrer">RSS</a>
          <a href="https://github.com/homayounmmdy" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {t.rights}</span>
          <ThemeToggle label={lang === "en" ? "Light or dark" : "روشن یا تیره"} />
        </div>
      </div>
      <div className="site-footer__word" aria-hidden="true">Homayoun</div>
    </footer>
  );
}
