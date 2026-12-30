import { Link } from "next-view-transitions";
import fixRTL from "rtl-text-tools";
import { getPosts } from "@/lib/get-posts";
import { getPlaylists } from "@/lib/playlist";
import { slugify } from "@/lib/utils";
import { formatDate } from "@/lib/format-date";

/** The technical archive (/posts): every older technical article, grouped by series, at its original address. */
export default async function Archive() {
  const posts = await getPosts();
  const playlists = getPlaylists();
  const inSeries = new Set(playlists.flatMap((p) => p.posts.map((x) => x.slug)));
  const loose = posts.filter((p) => !inSeries.has(p.route));
  return (
    <div className="page">
      <header className="page-hero">
        <p className="eyebrow">{posts.length.toLocaleString("fa")} مقاله</p>
        <h1 className="display display--md">آرشیو فنی</h1>
        <p className="lede">نوشته‌های فنی قبلی‌ام، دسته‌بندی‌شده. دیگر مقالهٔ فنی تازه اینجا نمی‌آید؛ روایت‌ها جای آن را گرفته‌اند.</p>
      </header>
      <div className="archive">
        {playlists.map((pl) => (
          <section key={pl.name} className="archive__group">
            <h2 className="archive__title">
              <Link href={`/playlists/${slugify(pl.name)}`}>{pl.name}</Link>
              <span>{pl.posts.length.toLocaleString("fa")}</span>
            </h2>
            <ol className="archive__list">
              {pl.posts.map((p) => (
                <li key={p.slug}><Link href={p.slug}>{fixRTL(p.title, "persian")}</Link></li>
              ))}
            </ol>
          </section>
        ))}
        {loose.length > 0 && (
          <section className="archive__group">
            <h2 className="archive__title">دیگر مقاله‌ها<span>{loose.length.toLocaleString("fa")}</span></h2>
            <ol className="archive__list">
              {loose.map((p) => (
                <li key={p.route}><Link href={p.route}>{fixRTL(p.title, "persian")}</Link><time>{formatDate(p.frontMatter.date)}</time></li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}
