import Link from "next/link";
import { notFound } from "next/navigation";
import { ELIXIRS, ELIXIR, RUNG, HERB, tempWord, moistWord, minutesIn, fillMeasures, type SafetyLevel } from "@/lib/cafe";
import { gardenSpot } from "@/lib/cafe/garden";
import { herbSvg, cupSvg } from "@/lib/cafe/art";
import { authoredLessonTitle } from "@/lib/authored-overlay";
import { isOn } from "@/lib/flags";
import { loadMeasures, MeasureLine, measureHtml } from "@/components/cafe/Measure";
import { BrewMode, TastingJournal, PrintButton } from "@/components/cafe/CafeClient";
import { Eyebrow } from "@/components/ds";
import "@/components/cafe/cafe.css";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const e = ELIXIR.get((await params).slug);
  return e ? { title: `${e.name} · The Café · Academy of Natural Wellness`, description: e.line } : {};
}

const LEVEL: Record<SafetyLevel, string> = { food: "Food-level", ask: "Ask first", avoid: "Avoid" };
const WHO = { pregnancy: "Pregnancy and nursing", children: "Children", medicines: "Medicines" } as const;

export default async function ElixirPage({ params }: { params: Promise<{ slug: string }> }) {
  if (!(await isOn("cafe"))) notFound();
  const e = ELIXIR.get((await params).slug);
  if (!e) notFound();
  const values = await loadMeasures();
  const rung = RUNG.get(e.rung)!;
  const herbs = e.herbs.map((k) => HERB.get(k)!).filter(Boolean);
  const idx = ELIXIRS.indexOf(e);
  const prev = ELIXIRS[idx - 1], next = ELIXIRS[idx + 1];
  const steps = e.method.map((m) => {
    const timed = fillMeasures(e.slug, m, values).find((p) => p.slot?.filled && /time|how long/i.test(p.slot.label) && minutesIn(p.text) !== null);
    return { html: measureHtml(e.slug, m, values), minutes: timed ? minutesIn(timed.text) : null };
  });
  const tempPct = ((e.temp + 2) / 4) * 100;

  return (
    <div className="cafe cafe-cup">
      <nav className="cafe-crumbs" aria-label="Where you are">
        <Link href="/cafe">The Café</Link><span aria-hidden="true">›</span><Link href={`/cafe#rung-${rung.key}`}>Rung {rung.numeral} · {rung.title}</Link>
      </nav>

      <header className="cafe-cup-head">
        <div className="cafe-cup-art" dangerouslySetInnerHTML={{ __html: cupSvg(e.slug, e.rung, !["cold-pot", "honey-vinegar"].includes(e.rung) && !/^(cool|over ice)/i.test(e.serve)) }} />
        <Eyebrow>{rung.method}</Eyebrow>
        <h1>{e.name}</h1>
        <p className="cafe-cup-line">{e.line}</p>
        <div className="cafe-cup-plates">
          {herbs.map((h) => (
            <Link key={h.key} href={`/cafe/pantry#${h.key}`} className="cafe-mini-plate" aria-label={`${h.common} in the pantry`}>
              <span dangerouslySetInnerHTML={{ __html: herbSvg(h.art) }} />
              <span className="nm">{h.common}</span>
            </Link>
          ))}
        </div>
      </header>

      <div className="cafe-cup-grid">
        <article className="paper paper--aged fold cafe-recipe">
          <div className="letter-head cafe-recipe-head"><span>The Café · Recipe card</span><span>Rung {rung.numeral}</span></div>
          <div className="double-rule" style={{ margin: "14px 0 20px" }} />
          <section aria-labelledby="why-h">
            <h2 id="why-h" className="cafe-h2 on-paper">Why this cup</h2>
            {e.why.map((p, i) => <p key={i}>{p}</p>)}
          </section>
          <section aria-labelledby="you-h">
            <h2 id="you-h" className="cafe-h2 on-paper">You will need</h2>
            <p className="cafe-need">{[...herbs.map((h) => `${h.common} (${h.part.toLowerCase()})`), ...e.also].join(" · ")}</p>
          </section>
          <section aria-labelledby="method-h">
            <h2 id="method-h" className="cafe-h2 on-paper">Method</h2>
            <ol className="cafe-method">
              {e.method.map((m, i) => <li key={i}><MeasureLine slug={e.slug} text={m} values={values} /></li>)}
            </ol>
            <div className="cafe-brew-cta"><BrewMode name={e.name} steps={steps} /></div>
          </section>
          <dl className="cafe-serve">
            <div><dt>To serve</dt><dd><MeasureLine slug={e.slug} text={e.serve} values={values} /></dd></div>
            <div><dt>It keeps</dt><dd><MeasureLine slug={e.slug} text={e.keeps} values={values} /></dd></div>
          </dl>
          <div className="cafe-print"><PrintButton /></div>
          <p className="cafe-signed"><span className="hand">Write down what you did, every time. A cup you can&apos;t repeat isn&apos;t a skill yet.</span></p>
        </article>

        <aside className="cafe-side">
          <section className="cafe-safety" aria-labelledby="safety-h">
            <h2 id="safety-h" className="cafe-h2">Before you make it</h2>
            <ul>
              {(["pregnancy", "children", "medicines"] as const).map((k) => (
                <li key={k} className={`lvl-${e.safety[k].level}`}>
                  <div className="cafe-safety-top"><span className="cafe-seal" aria-hidden="true" /><span className="typed">{WHO[k]}</span><span className="cafe-level">{LEVEL[e.safety[k].level]}</span></div>
                  <p>{e.safety[k].note}</p>
                </li>
              ))}
            </ul>
            {e.safety.also?.length ? <ul className="cafe-also">{e.safety.also.map((a, i) => <li key={i}>{a}</li>)}</ul> : null}
            <p className="cafe-safety-foot">The Café teaches foods and traditional preparations. It doesn&apos;t diagnose or treat anything. In an emergency, call your local emergency number.</p>
          </section>

          <section className="cafe-reading" aria-labelledby="nature-h">
            <h2 id="nature-h" className="cafe-h2">Its nature</h2>
            <div className="cafe-tastes">{e.taste.map((t) => <span key={t} className={`taste taste-${t}`}>{t}</span>)}</div>
            <div className="cafe-temp" role="img" aria-label={`${tempWord(e.temp)}, ${moistWord(e.moisture).toLowerCase()}`}>
              <div className="cafe-temp-bar"><i style={{ left: `${tempPct}%` }} /></div>
              <div className="cafe-temp-ends"><span>Cooling</span><span>{tempWord(e.temp)} · {moistWord(e.moisture)}</span><span>Warming</span></div>
            </div>
          </section>

          <section className="cafe-taught" aria-labelledby="taught-h">
            <h2 id="taught-h" className="cafe-h2">Where it&apos;s taught</h2>
            <ul>
              {e.lessons.map((l) => (
                <li key={`${l.course}-${l.n}`}>
                  <Link href={`/cafe/lesson/${l.course}/${l.n}`}>
                    <span className="cafe-lesson-title">{authoredLessonTitle(l.course, l.n, l.why)}</span>
                    <span className="cafe-lesson-why">{l.why}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="cafe-grows" aria-labelledby="grows-h">
            <h2 id="grows-h" className="cafe-h2">Where it grows</h2>
            <ul>
              {herbs.map((h) => {
                const spot = gardenSpot(h);
                return (
                  <li key={h.key}>
                    {spot
                      ? <><Link href={spot.href}><span className="cafe-bed">{h.common}</span></Link><span className="cafe-bed-herbs">In the garden walk, room {spot.numeral}: {spot.room}.</span></>
                      : <><span className="cafe-bed">{h.common}</span><span className="cafe-bed-herbs">From the larder: the garden doesn&apos;t grow it, so it&apos;s bought dried.</span></>}
                  </li>
                );
              })}
            </ul>
          </section>
        </aside>
      </div>

      <div className="cafe-cup-lower">
        <TastingJournal slug={e.slug} question={e.notice} numeral={rung.numeral} />
        {e.pairs.length ? (
          <section className="cafe-pairs" aria-labelledby="pairs-h">
            <h2 id="pairs-h" className="cafe-h2">Goes well with</h2>
            <ul>{e.pairs.map((s) => ELIXIR.get(s)).filter(Boolean).map((p) => <li key={p!.slug}><Link href={`/cafe/${p!.slug}`}><span className="nm">{p!.name}</span><span className="ln">{p!.line}</span></Link></li>)}</ul>
          </section>
        ) : null}
      </div>

      <nav className="cafe-prevnext" aria-label="Along the ladder">
        {prev ? <Link href={`/cafe/${prev.slug}`}>← {prev.name}</Link> : <span />}
        <Link href="/cafe#ladder">The whole ladder</Link>
        {next ? <Link href={`/cafe/${next.slug}`}>{next.name} →</Link> : <span />}
      </nav>
    </div>
  );
}
