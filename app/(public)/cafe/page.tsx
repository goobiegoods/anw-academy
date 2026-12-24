import Link from "next/link";
import { notFound } from "next/navigation";
import { ELIXIRS, RUNGS, byRung, todaysPour, HOUR_WORDS, tempWord, HERBS, seasonOf } from "@/lib/cafe";
import { isOn } from "@/lib/flags";
import CafeScene from "@/components/cafe/CafeScene";
import { TodaysPour, CafeCard, PourName, type PourOption } from "@/components/cafe/CafeClient";
import HourLine from "@/components/site/HourLine";
import { Eyebrow } from "@/components/ds";
import "@/components/cafe/cafe.css";

export const metadata = {
  title: "The Café · Academy of Natural Wellness",
  description: "Learn herbs as drinks: thirty-five cups on a ladder from cacao and water to tea blends, bark decoctions, honeys and broths. Every cup with its method, its safety and the lesson that teaches it.",
};

export default async function CafePage() {
  if (!(await isOn("cafe"))) notFound();
  const rungTitle = new Map(RUNGS.map((r) => [r.key, r]));
  const options: PourOption[] = ELIXIRS.map((e) => ({
    slug: e.slug, name: e.name, line: e.line, hours: e.hours, seasons: e.seasons,
    rungTitle: rungTitle.get(e.rung)!.title, numeral: rungTitle.get(e.rung)!.numeral,
    safe: e.safety.pregnancy.level !== "avoid" && e.safety.children.level !== "avoid",
  }));
  const server = todaysPour(new Date(), "day");
  const fallback = options.find((o) => o.slug === server.slug)!;
  const rungOf = Object.fromEntries(ELIXIRS.map((e) => [e.slug, e.rung]));
  const season = seasonOf(new Date().getMonth());

  return (
    <div className="cafe">
      <header className="cafe-head">
        <div>
          <Eyebrow>The grounds · beside the glasshouse</Eyebrow>
          <h1>The Café</h1>
          <p className="cafe-lede">Herbs learned the oldest way: as something to drink. Thirty-five cups on a ladder, from cacao stirred into warm water to tea blends, cold pots, roots, barks, honeys and broths. Each one tells you what it is, how to make it, who should leave it alone, and which lesson teaches it properly.</p>
        </div>
        <nav className="cafe-head-nav" aria-label="The Café">
          <Link href="/cafe/pantry">The pantry</Link>
          <Link href="/cafe/blend">The blending table</Link>
          <Link href="#ladder">The ladder</Link>
        </nav>
      </header>

      <section className="cafe-stage" aria-label="The Café counter">
        <div className="cafe-pan"><CafeScene pour={<PourName options={options} fallback={fallback.name} />} /></div>
        <p className="cafe-hint" aria-hidden="true">← SLIDE ALONG THE COUNTER · TAP A JAR →</p>
        <div className="cafe-now">
          <HourLine className="scene-caption" style={{ margin: 0 }} lines={HOUR_WORDS} />
          <p className="typed faint" style={{ margin: 0, fontSize: 11 }}>Every jar is an herb in the pantry. {HERBS.length} jars, {ELIXIRS.length} cups.</p>
        </div>
      </section>

      <section className="cafe-intro">
        <TodaysPour options={options} fallback={fallback} />
        <CafeCard rungs={RUNGS.map((r) => ({ key: r.key, numeral: r.numeral, title: r.title }))} rungOf={rungOf} total={ELIXIRS.length} />
      </section>

      <section id="ladder" className="cafe-ladder" aria-labelledby="ladder-h">
        <div className="cafe-ladder-head">
          <Eyebrow>The ladder of extraction</Eyebrow>
          <h2 id="ladder-h">From the softest cup <em>to the hardest bark.</em></h2>
          <p>Each rung is one way of opening a plant, and the plants climb from delicate to dense. Work up the ladder and you will understand why a leaf is steeped, a root is simmered, a gel wants cold water and a bark wants patience. That one idea runs under every preparation in the apothecary.</p>
          <div className="cafe-scale" aria-hidden="true"><span>Flower</span><i /><span>Leaf</span><i /><span>Seed</span><i /><span>Root</span><i /><span>Bark</span></div>
        </div>
        <ol className="cafe-rungs">
          {RUNGS.map((r) => (
            <li key={r.key} id={`rung-${r.key}`} className="cafe-rung">
              <div className="cafe-rung-mark"><span className="numeral">{r.numeral}</span></div>
              <div className="cafe-rung-body">
                <div className="cafe-rung-top">
                  <h3>{r.title}</h3>
                  <span className="typed">{r.method}</span>
                </div>
                <p className="cafe-rung-lede">{r.lede}</p>
                <details className="cafe-why"><summary>Why this rung works</summary><p>{r.why}</p></details>
                <ul className="cafe-board">
                  {byRung(r.key).map((e) => (
                    <li key={e.slug}>
                      <Link href={`/cafe/${e.slug}`}>
                        <span className="cafe-board-name">{e.name}{e.seasons.includes(season) && e.seasons.length < 4 ? <span className="cafe-season" title={`In season: ${season}`}>in season</span> : null}</span>
                        <span className="cafe-board-dots" aria-hidden="true" />
                        <span className="cafe-board-temp">{tempWord(e.temp)}</span>
                        <span className="cafe-board-line">{e.line}</span>
                        <span className="cafe-board-safety" aria-label="Safety at a glance">
                          {(["pregnancy", "children", "medicines"] as const).map((k) => <i key={k} className={`lvl-${e.safety[k].level}`} title={`${k}: ${e.safety[k].level === "food" ? "food-level" : e.safety[k].level === "ask" ? "ask first" : "avoid"}`} />)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="cafe-doors">
        <Link href="/cafe/pantry" className="cafe-door">
          <span className="typed eyebrow">The pantry</span>
          <span className="cafe-door-title">{HERBS.length} herbs, drawn and labelled</span>
          <span className="cafe-door-line">Where each one grows in the garden, how it tastes, what it warms or cools, and the one thing to know before you use it.</span>
        </Link>
        <Link href="/cafe/blend" className="cafe-door">
          <span className="typed eyebrow">The blending table</span>
          <span className="cafe-door-title">Make a blend of your own</span>
          <span className="cafe-door-line">Choose up to four herbs. See how they taste together, whether the pot warms or cools, how to brew it, and every caution the blend carries.</span>
        </Link>
        <Link href="/garden" className="cafe-door">
          <span className="typed eyebrow">The garden</span>
          <span className="cafe-door-title">Walk where they grow</span>
          <span className="cafe-door-line">Nine rooms, from the Wicket Gate to the Café Terrace. The walk ends at this door, and most of what grows there can be poured into a cup.</span>
        </Link>
      </section>

      <footer className="cafe-key">
        <p className="typed">Reading the dots</p>
        <ul>
          <li><i className="lvl-food" /> Food-level: taken as an everyday food or drink</li>
          <li><i className="lvl-ask" /> Ask first: talk to your naturopath, herbalist, or whoever you consider your medical provider</li>
          <li><i className="lvl-avoid" /> Avoid</li>
        </ul>
        <p className="cafe-key-order">The three dots on each cup are, in order: pregnancy, children, medicines.</p>
        <p className="cafe-key-note">The Café is education. Its cups are foods and traditional preparations, not treatments, and nothing here replaces care from a qualified provider. In an emergency, call your local emergency number.</p>
      </footer>
    </div>
  );
}
