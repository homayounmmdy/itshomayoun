import { Link } from "next-view-transitions";
import { getPosts, getPostsCount } from "@/lib/get-posts";
import Gem from "./gem";
import { StoryCard } from "./story-card";
import { T, num, type Lang } from "./i18n";

/**
 * The home page, in Persian (/) or English (/en): a dark hero with the 3D ruby, the manifesto lit word by word as you
 * scroll, a photograph that opens up, the newest stories, the things I love, and the technical archive.
 */
export default async function Home({ lang = "fa" }: { lang?: Lang }) {
  const t = T[lang];
  const stories = await getPosts({ section: "/stories", first: 3 });
  const archiveCount = await getPostsCount();
  const [first, ...rest] = stories;
  const words = t.manifesto.split(" ");
  return (
    <div className="home" dir={t.dir} lang={lang}>
      <section className="hero-x">
        <Gem />
        <div className="hero-x__glow" aria-hidden="true" />
        <div className="hero-x__content">
          <p className="eyebrow reveal">{t.eyebrow}</p>
          <h1 className="display hero-x__title">
            {t.hero.map((w, i) => (
              <span key={w} className={`line reveal reveal--${i + 2}`}>{i === 2 ? <span className="grad">{w}</span> : w}</span>
            ))}
          </h1>
          <p className="lede reveal reveal--4">{t.lede}</p>
          <div className="hero__cta reveal reveal--4">
            <Link href={t.storiesHref} className="pill pill--light">{t.ctaStories}</Link>
            <Link href="/posts" className="pill pill--ghost">{t.ctaArchive}</Link>
          </div>
        </div>
        <span className="hero-x__scroll" aria-hidden="true">{t.scroll}</span>
      </section>

      <section className="manifesto" data-progress="sticky" style={{ ["--n" as string]: words.length }}>
        <div className="manifesto__sticky">
          <p className="eyebrow">{t.manifestoKicker}</p>
          <p className="manifesto__text">
            {words.map((w, i) => <span key={i} style={{ ["--i" as string]: i }}>{w} </span>)}
          </p>
        </div>
      </section>

      <section className="opener" data-progress>
        <figure className="opener__frame">
          <img src="/images/hero.webp" alt="" />
          <figcaption>{t.photoCaption}</figcaption>
        </figure>
      </section>

      <section className="section">
        <div className="section__head" data-reveal>
          <h2 className="headline">{t.latest}</h2>
          <Link href={t.storiesHref} className="more">{t.all}</Link>
        </div>
        {first && <StoryCard story={first} featured ui={lang} />}
        <div className="story-grid">{rest.map((s) => <StoryCard key={s.route} story={s} ui={lang} />)}</div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...t.marquee, ...t.marquee, ...t.marquee].map((w, i) => <span key={i}>{w}<i>✦</i></span>)}
        </div>
      </div>

      <section className="section">
        <h2 className="headline" data-reveal>{t.lovesTitle}</h2>
        <div className="bento">
          {t.loves.map((l, i) => (
            <article key={l.t} className={`bento__tile bento__tile--${i + 1}`} data-reveal>
              <span className="bento__k">{l.k}</span>
              <h3>{l.t}</h3>
              <p>{l.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <Link href="/posts" className="archive-tile" data-reveal>
          <span className="archive-tile__num">{num(archiveCount, lang)}</span>
          <span className="archive-tile__text">
            <strong>{t.archiveTitle}</strong>
            <span>{t.archiveText}</span>
          </span>
          <span className="archive-tile__go" aria-hidden="true">{lang === "en" ? "→" : "←"}</span>
        </Link>
      </section>

      <section className="section outro" data-reveal>
        <p className="display display--md">{t.footerCta}</p>
      </section>
    </div>
  );
}
