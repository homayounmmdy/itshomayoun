import { Link } from "next-view-transitions";
import fixRTL from "rtl-text-tools";
import { notFound } from "next/navigation";
import { fa, getPlaylists } from "@/lib/playlist";
import { SeriesProgress } from "@/components/series-progress";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PlaylistPage({ params }: Props) {
  const { slug } = await params;
  const playlist = getPlaylists().find((p) => p.name.toLocaleLowerCase().replaceAll(" ", "-") === decodeURIComponent(slug));
  if (!playlist) notFound();
  const minutes = playlist.posts.reduce((t, p) => t + p.minutes, 0);
  const first = playlist.posts[0];

  return (
    <div className="home-anim">
      <p className="archive-eyebrow"><Link href="/playlists">سری‌ها</Link></p>
      <h1>{playlist.name}</h1>
      <p className="archive-lede">{fa(playlist.posts.length)} بخش · حدود {fa(minutes)} دقیقه خواندن</p>
      <div className="not-prose series-actions">
        <Link href={first.slug} className="btn-start">شروع از بخش ۱</Link>
        <SeriesProgress slugs={playlist.posts.map((p) => p.slug)} />
      </div>
      <ol className="series-list not-prose">
        {playlist.posts.map((post, i) => (
          <li key={post.slug} data-series-slug={post.slug}>
            <span className="series-list__n">{fa(i + 1)}</span>
            <Link href={post.slug}>{fixRTL(post.title, "persian")}</Link>
            <span className="series-list__m">{fa(post.minutes)} دقیقه</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
