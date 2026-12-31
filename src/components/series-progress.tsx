"use client";

import { useEffect, useState } from "react";

const KEY = "itshomayoun:read";
const readSet = (): Set<string> => {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { return new Set(); }
};

/** Marks the post the reader is on as read (kept in this browser only). */
export function MarkRead({ slug }: { slug: string }) {
  useEffect(() => {
    const s = readSet(); s.add(slug);
    try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch {}
  }, [slug]);
  return null;
}

/** How much of a series this browser has read, and a tick beside each read post. */
export function SeriesProgress({ slugs }: { slugs: string[] }) {
  const [read, setRead] = useState<Set<string> | null>(null);
  useEffect(() => {
    const s = readSet(); setRead(s);
    document.querySelectorAll<HTMLElement>("[data-series-slug]").forEach((el) => {
      if (s.has(el.dataset.seriesSlug!)) el.classList.add("is-read");
    });
  }, []);
  if (!read) return null;
  const done = slugs.filter((x) => read.has(x)).length;
  if (!done) return null;
  return (
    <div className="series-progress" aria-label="پیشرفت">
      <div className="series-progress__bar"><span style={{ width: `${(done / slugs.length) * 100}%` }} /></div>
      <span>{done.toLocaleString("fa")} از {slugs.length.toLocaleString("fa")} بخش خوانده‌شده</span>
    </div>
  );
}
