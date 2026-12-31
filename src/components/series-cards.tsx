import { Link } from "next-view-transitions";
import { fa, getPlaylists, seriesHref } from "@/lib/playlist";

/** Each series as a card: its name, how many parts, how long, and where to start. */
export function SeriesCards() {
  const series = getPlaylists().sort((a, b) => b.posts.length - a.posts.length);
  return (
    <div className="series-cards not-prose">
      {series.map((s) => {
        const minutes = s.posts.reduce((t, p) => t + p.minutes, 0);
        return (
          <Link key={s.name} href={seriesHref(s.name)} className="series-card">
            <span className="series-card__meta">{fa(s.posts.length)} بخش · {minutes < 60 ? `${fa(minutes)} دقیقه` : `حدود ${fa(Math.round(minutes / 60))} ساعت`}</span>
            <strong>{s.name}</strong>
            <span className="series-card__go">شروع از بخش ۱ ←</span>
          </Link>
        );
      })}
    </div>
  );
}
