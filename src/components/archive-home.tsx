import { Link } from "next-view-transitions";
import fixRTL from "rtl-text-tools";
import { getPostsCount } from "@/lib/get-posts";
import { fa, getPlaylists } from "@/lib/playlist";
import { SeriesCards } from "@/components/series-cards";

/** The home page: what this archive is, its series, and three places to start. */
export default async function ArchiveHome() {
  const total = await getPostsCount();
  const series = getPlaylists().sort((a, b) => b.posts.length - a.posts.length);
  const starts = series.slice(0, 3).map((s) => ({ series: s.name, post: s.posts[0] }));
  return (
    <div className="archive-home">
      <p className="archive-eyebrow">آرشیو نوشته‌های فنی همایون</p>
      <h1 className="archive-title">{fa(total)} نوشته دربارهٔ فرانت‌اند، کد تمیز، دسترس‌پذیری و وب.</h1>
      <p className="archive-lede">من همایون هستم، توسعه‌دهندهٔ فرانت‌اند. این‌ها یادداشت‌هایی است که هنگام یاد گرفتن نوشتم؛ بیشترشان در قالب سری‌هایی که از اول تا آخر خوانده می‌شوند.</p>
      <div className="archive-stats not-prose">
        <div><b>{fa(total)}</b><span>نوشته</span></div>
        <div><b>{fa(series.length)}</b><span>سری</span></div>
        <div><b>{fa(Math.round(series.reduce((t, s) => t + s.posts.reduce((u, p) => u + p.minutes, 0), 0) / 60))}</b><span>ساعت خواندن</span></div>
      </div>

      <h2>سری‌ها</h2>
      <SeriesCards />

      <h2>از اینجا شروع کن</h2>
      <ol className="start-here not-prose">
        {starts.map(({ series, post }) => (
          <li key={post.slug}>
            <Link href={post.slug}><strong>{fixRTL(post.title, "persian")}</strong><span>{series} · {fa(post.minutes)} دقیقه</span></Link>
          </li>
        ))}
      </ol>
      <p><Link href="/posts">همهٔ نوشته‌ها ←</Link></p>
    </div>
  );
}
