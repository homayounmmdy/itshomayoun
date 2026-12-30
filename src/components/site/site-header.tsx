"use client";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { T, type Lang } from "./i18n";

/** The other language's address for this page: / <-> /en, /stories <-> /en/stories; elsewhere the other home. */
function otherHref(path: string, lang: Lang): string {
  if (lang === "en") return path.startsWith("/en/stories") ? "/stories" : "/";
  return path === "/stories" ? "/en/stories" : "/en";
}

/** A thin translucent bar fixed at the top, in the page's language, with a language switch. */
export default function SiteHeader() {
  const path = usePathname() ?? "/";
  const lang: Lang = path === "/en" || path.startsWith("/en/") ? "en" : "fa";
  const t = T[lang];
  return (
    <header className="site-header" data-pagefind-ignore="all" dir={t.dir} lang={lang}>
      <nav className="site-header__inner" aria-label={lang === "en" ? "Main" : "اصلی"}>
        <Link href={t.home} className="site-header__brand">{lang === "en" ? "Homayoun" : "همایون"}</Link>
        <div className="site-header__links">
          <Link href={t.storiesHref}>{t.nav.stories}</Link>
          <Link href="/posts">{t.nav.archive}</Link>
          <Link href="/playlists">{t.nav.lists}</Link>
          <Link href={otherHref(path, lang)} className="site-header__lang" title={t.switchTitle} hrefLang={lang === "en" ? "fa" : "en"}>{t.switchLabel}</Link>
        </div>
      </nav>
    </header>
  );
}
