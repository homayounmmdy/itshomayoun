import { Link } from "next-view-transitions";
import { getPosts, getPostsCount } from "@/lib/get-posts";
import { StoryCard } from "./story-card";

const fa = (n: number) => n.toLocaleString("fa");

/** The home page: a huge statement, a full-bleed photograph, the newest stories, the technical archive, and a short about. */
export default async function Home() {
  const stories = await getPosts({ section: "/stories", first: 3 });
  const archiveCount = await getPostsCount();
  const [first, ...rest] = stories;
  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow reveal">همایون محمدی</p>
        <h1 className="display reveal reveal--2">ساختن.<br />نوشتن.<br /><span className="grad">یاد گرفتن.</span></h1>
        <p className="lede reveal reveal--3">روایت‌هایی از مسیرم: کدی که نوشتم، کتاب‌هایی که خواندم و چیزهایی که در راه یاد گرفتم.</p>
        <div className="hero__cta reveal reveal--3">
          <Link href="/stories" className="pill pill--solid">خواندن روایت‌ها</Link>
          <Link href="/posts" className="pill">آرشیو فنی ‹</Link>
        </div>
      </section>

      <figure className="bleed reveal reveal--4">
        <img src="/images/hero.webp" alt="غروب روی کوه‌ها" />
      </figure>

      <section className="section">
        <div className="section__head">
          <h2 className="headline">تازه‌ترین روایت‌ها</h2>
          <Link href="/stories" className="more">همه ‹</Link>
        </div>
        {first && <StoryCard story={first} featured />}
        <div className="story-grid">
          {rest.map((s) => <StoryCard key={s.route} story={s} />)}
        </div>
      </section>

      <section className="section statement">
        <p>فرانت‌اند دولوپرم و بیشتر از چهار سال است که با React و TypeScript می‌سازم. حالا بیشتر از <em>آدم‌ها</em> می‌نویسم تا از ابزارها.</p>
      </section>

      <section className="section">
        <Link href="/posts" className="archive-tile">
          <span className="archive-tile__num">{fa(archiveCount)}</span>
          <span className="archive-tile__text">
            <strong>آرشیو فنی</strong>
            <span>مقاله‌های PWA، دسترس‌پذیری، Clean Code و لایسنس‌ها. همه سر جایشان، با همان آدرس‌ها.</span>
          </span>
          <span className="archive-tile__go" aria-hidden="true">‹</span>
        </Link>
      </section>
    </div>
  );
}
