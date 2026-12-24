import Link from "next/link";
import { notFound } from "next/navigation";
import { HERBS, elixirsWithHerb, tempWord, moistWord, type BedKey } from "@/lib/cafe";
import { GARDEN_BEDS, gardenHref } from "@/lib/cafe/garden";
import { herbSvg } from "@/lib/cafe/art";
import { authoredLessonTitle } from "@/lib/authored-overlay";
import { isOn } from "@/lib/flags";
import { Eyebrow } from "@/components/ds";
import "@/components/cafe/cafe.css";

export const metadata = { title: "The pantry · The Café · Academy of Natural Wellness" };

const ORDER: BedKey[] = ["glasshouse", "kitchen-beds", "walled-herb-garden", "meadow-edge", "hedgerow", "woodland-walk"];

export default async function PantryPage() {
  if (!(await isOn("cafe"))) notFound();
  return (
    <div className="cafe cafe-pantry">
      <nav className="cafe-crumbs" aria-label="Where you are"><Link href="/cafe">The Café</Link><span aria-hidden="true">›</span><span>The pantry</span></nav>
      <header className="cafe-head cafe-head--plain">
        <div>
          <Eyebrow>Behind the counter</Eyebrow>
          <h1>The pantry</h1>
          <p className="cafe-lede">Every herb the Café pours, drawn and labelled, in the order you would meet them walking the garden: through the glasshouse, past the kitchen beds, into the walled garden, out to the meadow, along the hedgerow and down the woodland walk.</p>
        </div>
        <nav className="cafe-head-nav" aria-label="Beds">
          {ORDER.map((b) => <a key={b} href={`#bed-${b}`}>{GARDEN_BEDS[b].name.replace(/^The /, "")}</a>)}
        </nav>
      </header>

      {ORDER.map((bed) => {
        const herbs = HERBS.filter((h) => h.bed === bed);
        if (!herbs.length) return null;
        return (
          <section key={bed} id={`bed-${bed}`} className="cafe-bedsec" aria-labelledby={`bed-h-${bed}`}>
            <div className="cafe-bedsec-head">
              <h2 id={`bed-h-${bed}`}>{GARDEN_BEDS[bed].name}</h2>
              <p>{GARDEN_BEDS[bed].line} <Link href={gardenHref(bed)} className="link-arrow">Walk there</Link></p>
            </div>
            <div className="cafe-herbs">
              {herbs.map((h) => {
                const cups = elixirsWithHerb(h.key);
                return (
                  <article key={h.key} id={h.key} className="cafe-herb">
                    <div className="cafe-herb-plate" dangerouslySetInnerHTML={{ __html: herbSvg(h.art) }} />
                    <div className="cafe-herb-body">
                      <h3>{h.common}</h3>
                      <p className="cafe-herb-latin">{h.latin} · {h.family}</p>
                      <p className="typed typed--plain faint cafe-herb-part">{h.part}</p>
                      <div className="cafe-tastes">{h.taste.map((t) => <span key={t} className={`taste taste-${t}`}>{t}</span>)}<span className="taste taste-temp">{tempWord(h.temp)} · {moistWord(h.moisture)}</span></div>
                      <p className="cafe-herb-note">{h.note}</p>
                      <p className="cafe-herb-caution"><span className="typed">Before you use it</span> {h.caution}</p>
                      <p className="cafe-herb-where"><span className="typed">In the garden</span> {h.where}</p>
                      <div className="cafe-herb-links">
                        {cups.length ? <div><span className="typed">In the cups</span> {cups.map((c, i) => <span key={c.slug}>{i ? ", " : ""}<Link href={`/cafe/${c.slug}`}>{c.name}</Link></span>)}</div> : null}
                        <div><span className="typed">In the lessons</span> {h.lessons.map((l, i) => <span key={`${l.course}-${l.n}`}>{i ? ", " : ""}<Link href={`/cafe/lesson/${l.course}/${l.n}`}>{authoredLessonTitle(l.course, l.n, l.why)}</Link></span>)}</div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
      <p className="cafe-key-note" style={{ padding: "0 clamp(16px,4vw,48px) 80px" }}>The pantry is education. Before using any herb regularly, talk it over with your naturopath, herbalist, or whoever you consider your medical provider, especially in pregnancy, with children, or alongside medicines.</p>
    </div>
  );
}
