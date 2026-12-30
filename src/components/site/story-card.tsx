import { Link } from "next-view-transitions";
import type { PostItem } from "@/lib/get-posts";
import { storyDate } from "./date";
import { T, type Lang } from "./i18n";

/** A story as a large image tile; `featured` spans the full width with the title over the picture. */
export function StoryCard({ story, featured = false, ui = "fa" }: { story: PostItem; featured?: boolean; ui?: Lang }) {
  const fm = story.frontMatter;
  const lang = fm.lang ?? "fa";
  return (
    <Link href={story.route} className={featured ? "story-card story-card--featured" : "story-card"} lang={lang} dir={lang === "en" ? "ltr" : "rtl"} data-reveal>
      <div className="story-card__media">
        {fm.cover && <img src={fm.cover} alt="" loading={featured ? "eager" : "lazy"} />}
      </div>
      <div className="story-card__body">
        <span className="story-card__meta">{T[ui].langName[lang]} · {storyDate(fm.date, lang)}</span>
        <h3 className="story-card__title">{story.title}</h3>
        {fm.description && <p className="story-card__desc">{fm.description}</p>}
      </div>
    </Link>
  );
}
