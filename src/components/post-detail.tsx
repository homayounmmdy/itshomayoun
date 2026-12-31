import type { ReactNode } from "react";
import { Link } from "next-view-transitions";
import fixRTL from "rtl-text-tools";
import type { CustomMetadata } from "@/app/[[...mdxPath]]/page";
import { getPlaylists } from "@/lib/playlist";
import { getPosts } from "@/lib/get-posts";
import { slugify } from "@/lib/utils";
import GiscusComments from "@/components/giscus-comments";
import { MarkRead } from "@/components/series-progress";
import { Listen } from "@/components/listen";
import fs from "node:fs";
import path from "node:path";

const audioManifest: Record<string, { seconds: number }> = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/audio/manifest.json"), "utf8")); } catch { return {}; }
})();
import { readingMinutesFor } from "@/lib/playlist";

const longDate = (d: string) => new Date(d).toLocaleDateString("fa", { year: "numeric", month: "long", day: "numeric" });

type Heading = { depth: number; value: unknown; id: string };
type Props = { metadata: CustomMetadata & { playlist?: string; description?: string }; toc?: Heading[]; route: string; children: ReactNode };

/**
 * An article of the technical archive: a quiet header, a reading column with a sticky table of contents beside it on
 * wide screens, a reading-progress line, and the previous and next articles of its series.
 */
export async function PostDetail({ metadata, toc = [], route, children }: Props) {
  const title = fixRTL(String(metadata.title ?? ""), "persian");
  const series = metadata.playlist ? getPlaylists().find((p) => p.name === metadata.playlist) : undefined;
  const idx = series ? series.posts.findIndex((p) => p.slug === route) : -1;
  const prev = idx > 0 ? series!.posts[idx - 1] : undefined;
  const next = series && idx >= 0 && idx < series.posts.length - 1 ? series.posts[idx + 1] : undefined;
  const related = series ? [] : (await getPosts({ tags: metadata.tags, excludeByTitle: metadata.title as string, first: 4 }));
  const headings = toc.filter((h) => h.depth <= 3 && typeof h.value === "string");

  return (
    <div className="article-page">
      <MarkRead slug={route} />
      <div className="read-progress" aria-hidden="true" />
      <header className="article-head">
        <nav className="crumbs" aria-label="مسیر">
          <Link href="/posts">نوشته‌ها</Link>
          {series && <><span>/</span><Link href={`/playlists/${slugify(series.name)}`}>{series.name}</Link></>}
        </nav>
        <h1 className="article-title">{title}</h1>
        {metadata.description && <p className="article-lede">{metadata.description}</p>}
        <div className="article-meta">
          <span>{readingMinutesFor(route).toLocaleString("fa")} دقیقه خواندن</span>
          {metadata.date && <time dateTime={String(metadata.date)}>{longDate(String(metadata.date))}</time>}
          {series && idx >= 0 && <span>بخش {(idx + 1).toLocaleString("fa")} از {series.posts.length.toLocaleString("fa")}</span>}
        </div>
        <div className="article-listen">
          {(() => { const stem = route.split("/").pop()!; const rec = audioManifest[stem]; return <Listen src={rec ? `/audio/${stem}.mp3` : null} seconds={rec?.seconds} />; })()}
        </div>
        {metadata.tags?.length ? (
          <div className="chips">{metadata.tags.map((t) => <Link key={t} href={`/tags/${t}`} className="chip">{t}</Link>)}</div>
        ) : null}
      </header>

      {headings.length > 2 && (
        <details className="article-toc">
          <summary>در این مقاله</summary>
          <ol>
            {headings.map((h) => (
              <li key={h.id} className={h.depth === 3 ? "is-sub" : undefined}><a href={`#${h.id}`}>{h.value as string}</a></li>
            ))}
          </ol>
        </details>
      )}

      <div className="article-body" data-pagefind-body>{children}</div>

      {(prev || next) && (
        <nav className="series-nav" aria-label="سری">
          {prev ? <Link href={prev.slug} className="series-nav__item"><span>قبلی</span><strong>{fixRTL(prev.title, "persian")}</strong></Link> : <span />}
          {next ? <Link href={next.slug} className="series-nav__item series-nav__item--next"><span>بعدی</span><strong>{fixRTL(next.title, "persian")}</strong></Link> : <span />}
        </nav>
      )}

      {related.length > 0 && (
        <section className="related">
          <h2>مقاله‌های مرتبط</h2>
          <ol className="related__list">
            {related.map((p) => <li key={p.route}><Link href={p.route}>{fixRTL(p.title, "persian")}</Link></li>)}
          </ol>
        </section>
      )}
      <section className="article-comments" aria-label="نظرها">
        <GiscusComments />
      </section>
    </div>
  );
}
