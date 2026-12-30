import type { ReactNode } from "react";
import { Link } from "next-view-transitions";
import type { CustomMetadata } from "@/app/[[...mdxPath]]/page";
import { storyDate } from "./date";

export type StoryMetadata = CustomMetadata & { lang?: "fa" | "en"; cover?: string; description?: string };

/** A story: a huge centred title, a full-bleed cover, then a calm reading column in the story's own language. */
export function StoryDetail({ metadata, children }: { metadata: StoryMetadata; children: ReactNode }) {
  const lang = metadata.lang ?? "fa";
  const dir = lang === "en" ? "ltr" : "rtl";
  return (
    <article className="story" lang={lang} dir={dir}>
      <header className="story__hero">
        <Link href="/stories" className="eyebrow story__back">{lang === "en" ? "Stories" : "روایت‌ها"}</Link>
        <h1 className="display display--md">{metadata.title as string}</h1>
        {metadata.description && <p className="lede">{metadata.description}</p>}
        <p className="story__date">{storyDate(metadata.date as string, lang)}</p>
      </header>
      {metadata.cover && (
        <figure className="bleed"><img src={metadata.cover} alt="" /></figure>
      )}
      <div className="story__body x:prose x:dark:prose-invert" data-pagefind-body>
        {children}
      </div>
    </article>
  );
}
