import { getPosts } from "@/lib/get-posts";
import { StoryCard } from "./story-card";
import { T, type Lang } from "./i18n";

export default async function StoriesIndex({ lang = "fa" }: { lang?: Lang }) {
  const t = T[lang];
  const stories = await getPosts({ section: "/stories" });
  const [first, ...rest] = stories;
  return (
    <div className="page" dir={t.dir} lang={lang}>
      <header className="page-hero">
        <p className="eyebrow reveal">{t.storiesKicker}</p>
        <h1 className="display display--md reveal reveal--2">{t.storiesTitle}</h1>
        <p className="lede reveal reveal--3">{t.storiesLede}</p>
      </header>
      <section className="section section--tight">
        {first && <StoryCard story={first} featured ui={lang} />}
        <div className="story-grid">{rest.map((s) => <StoryCard key={s.route} story={s} ui={lang} />)}</div>
      </section>
    </div>
  );
}
