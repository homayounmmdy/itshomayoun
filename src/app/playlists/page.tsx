import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import { getPlaylists } from "@/lib/playlist";
import { slugify } from "@/lib/utils";

export const metadata: Metadata = { title: "فهرست‌ها", description: "سری‌های مقاله‌های فنی همایون: PWA، دسترس‌پذیری، Clean Code، لایسنس‌ها و طراحی سیستم." };

export default function AllPlayListsPage() {
  const playlists = getPlaylists();
  return (
    <div className="page">
      <header className="page-hero page-hero--start">
        <p className="eyebrow">آرشیو فنی</p>
        <h1 className="display display--md">فهرست‌ها</h1>
        <p className="lede lede--start">مقاله‌های فنی، سری به سری.</p>
      </header>
      <div className="series-grid">
        {playlists.map((pl, i) => (
          <Link key={pl.name} href={`/playlists/${slugify(pl.name)}`} className="series-card">
            <span className="series-card__n">{(i + 1).toLocaleString("fa", { minimumIntegerDigits: 2 })}</span>
            <strong>{pl.name}</strong>
            <span className="series-card__count">{pl.posts.length.toLocaleString("fa")} مقاله</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
