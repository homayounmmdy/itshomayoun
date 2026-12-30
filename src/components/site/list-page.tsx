import { Link } from "next-view-transitions";
import fixRTL from "rtl-text-tools";

type Item = { href: string; title: string; note?: string };

/** A minimal listing page (series, tags): a big title, a count and a clean numbered list. */
export function ListPage({ kicker, title, lede, items, back }: { kicker: string; title: string; lede?: string; items: Item[]; back?: { href: string; label: string } }) {
  return (
    <div className="page">
      <header className="page-hero page-hero--start">
        {back && <Link href={back.href} className="crumbs__single">{back.label}</Link>}
        <p className="eyebrow">{kicker}</p>
        <h1 className="display display--md">{title}</h1>
        {lede && <p className="lede lede--start">{lede}</p>}
      </header>
      <ol className="numbered">
        {items.map((it, i) => (
          <li key={it.href}>
            <Link href={it.href}>
              <span className="numbered__n">{(i + 1).toLocaleString("fa", { minimumIntegerDigits: 2 })}</span>
              <span className="numbered__t">{fixRTL(it.title, "persian")}</span>
              {it.note && <span className="numbered__note">{it.note}</span>}
              <span className="numbered__go" aria-hidden="true">←</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
