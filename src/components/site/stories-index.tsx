import { getPosts } from "@/lib/get-posts";
import { StoryCard } from "./story-card";

export default async function StoriesIndex() {
  const stories = await getPosts({ section: "/stories" });
  const [first, ...rest] = stories;
  return (
    <div className="page">
      <header className="page-hero">
        <p className="eyebrow">فارسی و English</p>
        <h1 className="display display--md">روایت‌ها</h1>
        <p className="lede">دربارهٔ خودم، تجربه‌ها و چیزهایی که یاد گرفتم.</p>
      </header>
      <section className="section section--tight">
        {first && <StoryCard story={first} featured />}
        <div className="story-grid">{rest.map((s) => <StoryCard key={s.route} story={s} />)}</div>
      </section>
    </div>
  );
}
