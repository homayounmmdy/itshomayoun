"use client";

import { useMemo, useState } from "react";
import { Link } from "next-view-transitions";

export type BrowsePost = { route: string; title: string; date: string; series?: string; tags: string[]; minutes: number };

/** All posts with a filter by series and a title search. */
export function PostsBrowser({ posts, series }: { posts: BrowsePost[]; series: string[] }) {
  const [pick, setPick] = useState<string>("");
  const [q, setQ] = useState("");
  const list = useMemo(() => posts.filter((p) => (!pick || (pick === "-" ? !p.series : p.series === pick)) && (!q || p.title.includes(q.trim()))), [posts, pick, q]);
  const fa = (n: number) => n.toLocaleString("fa");
  return (
    <div className="posts-browser not-prose">
      <input className="posts-search" type="search" placeholder="جستجو در عنوان نوشته‌ها…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="جستجو در عنوان" />
      <div className="chips" role="group" aria-label="سری">
        <button className={!pick ? "chip is-on" : "chip"} onClick={() => setPick("")}>همه ({fa(posts.length)})</button>
        {series.map((s) => (
          <button key={s} className={pick === s ? "chip is-on" : "chip"} onClick={() => setPick(s)}>{s} ({fa(posts.filter((p) => p.series === s).length)})</button>
        ))}
        {posts.some((p) => !p.series) && <button className={pick === "-" ? "chip is-on" : "chip"} onClick={() => setPick("-")}>تک‌نوشته‌ها</button>}
      </div>
      <ol className="post-list">
        {list.map((p) => (
          <li key={p.route}>
            <Link href={p.route}>{p.title}</Link>
            <span>{p.series ? p.series + " · " : ""}{fa(p.minutes)} دقیقه · {new Date(p.date).toLocaleDateString("fa", { year: "numeric", month: "long" })}</span>
          </li>
        ))}
      </ol>
      {!list.length && <p className="empty">چیزی پیدا نشد.</p>}
    </div>
  );
}
