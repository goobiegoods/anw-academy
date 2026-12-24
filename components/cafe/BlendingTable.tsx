"use client";
/**
 * The blending table: choose up to four herbs and read the blend as an
 * herbalist would. How it tastes, whether it warms or cools, how to brew it
 * given the parts you chose, every caution it carries, and the Café cups it
 * is close to. Saved blends live in the student's browser.
 */
import Link from "next/link";
import { useMemo, useState } from "react";
import { saveBlend, removeBlend } from "@/lib/cafe/journal";
import { useJournal } from "./CafeClient";

export type BlendHerb = {
  key: string; common: string; latin: string; part: string; svg: string;
  taste: string[]; temp: number; moisture: number; caution: string;
  hard: boolean; cold: boolean; preg: boolean; kids: boolean; meds: boolean;
};
export type BlendCup = { slug: string; name: string; herbs: string[] };

const MAX = 4;
const tempWord = (t: number) => (t <= -1.25 ? "cold" : t <= -0.4 ? "cooling" : t < 0.4 ? "neutral" : t < 1.25 ? "warming" : "hot");
const moistWord = (m: number) => (m <= -0.34 ? "drying" : m >= 0.34 ? "moistening" : "balanced");
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

export default function BlendingTable({ herbs, cups }: { herbs: BlendHerb[]; cups: BlendCup[] }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [q, setQ] = useState("");
  const [saved, setSaved] = useState(false);
  const j = useJournal();
  const by = useMemo(() => new Map(herbs.map((h) => [h.key, h])), [herbs]);
  const sel = picked.map((k) => by.get(k)!).filter(Boolean);
  const toggle = (k: string) => { setSaved(false); setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : p.length >= MAX ? p : [...p, k])); };
  const shown = herbs.filter((h) => !q || `${h.common} ${h.latin}`.toLowerCase().includes(q.toLowerCase()));

  const reading = useMemo(() => {
    if (!sel.length) return null;
    const tastes = new Map<string, number>();
    sel.forEach((h) => h.taste.forEach((t) => tastes.set(t, (tastes.get(t) ?? 0) + 1)));
    const t = sel.reduce((a, h) => a + h.temp, 0) / sel.length;
    const m = sel.reduce((a, h) => a + h.moisture, 0) / sel.length;
    const hard = sel.filter((h) => h.hard).map((h) => h.common);
    const soft = sel.filter((h) => !h.hard && !h.cold).map((h) => h.common);
    const cold = sel.filter((h) => h.cold).map((h) => h.common);
    let brew: string;
    if (cold.length && (hard.length || soft.length)) brew = `${list(cold)} give their soothing gel to cold water, and heat would break it down. Make ${cold.length > 1 ? "them" : "it"} as a cold pot on its own overnight, brew the rest hot, and pour the two together when the hot part has cooled.`;
    else if (cold.length) brew = `A cold pot: steep ${list(cold)} in cold water overnight and strain in the morning.`;
    else if (hard.length && soft.length) brew = `Simmer ${list(hard)} first, with the lid on. Then take the pot off the heat, add ${list(soft)}, cover, and let them steep. That way the dense parts get their simmer and the delicate ones keep their scent.`;
    else if (hard.length) brew = `A decoction: simmer ${list(hard)} under a lid at a gentle simmer, not a boil.`;
    else brew = `An infusion: pour freshly boiled water over ${list(soft)}, cover straight away, and steep.`;
    const notes: string[] = [];
    const ranked = [...tastes.entries()].sort((a, b) => b[1] - a[1]);
    if (ranked[0]?.[0] === "bitter" && !tastes.has("sweet")) notes.push("This blend leans bitter with nothing sweet to round it. Herbalists often add a sweet herb, such as cinnamon, fennel or rose, to bring a bitter blend together.");
    if (t >= 1.25) notes.push("A hot blend. Good on a cold day; for someone who already runs warm, a cooling herb would balance it.");
    if (t <= -1) notes.push("A cooling blend. Lovely in summer; for someone who feels the cold, a slice of ginger would bring it back toward the middle.");
    if (m <= -0.6 && sel.length > 1) notes.push("Every herb here is drying. For someone with dry skin or a dry cough, a moistening herb like marshmallow root changes the picture.");
    if (sel.length === 1) notes.push("One herb on its own is the best way to learn it. Add a second when you know the first by taste.");
    const near = cups
      .map((c) => ({ c, n: c.herbs.filter((h) => picked.includes(h)).length }))
      .filter((x) => x.n >= Math.min(2, picked.length))
      .sort((a, b) => b.n - a.n)
      .slice(0, 4)
      .map((x) => x.c);
    return { ranked, t, m, brew, notes, near };
  }, [sel, cups, picked]);

  const preg = sel.filter((h) => h.preg).map((h) => h.common);
  const kids = sel.filter((h) => h.kids).map((h) => h.common);
  const meds = sel.filter((h) => h.meds).map((h) => h.common);

  return (
    <div className="blend">
      <section className="blend-shelf" aria-labelledby="shelf-h">
        <div className="blend-shelf-head">
          <h2 id="shelf-h" className="cafe-h2">Take down up to {MAX} jars</h2>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find an herb" aria-label="Find an herb" />
        </div>
        <ul className="blend-jars">
          {shown.map((h) => {
            const on = picked.includes(h.key);
            return (
              <li key={h.key}>
                <button type="button" aria-pressed={on} disabled={!on && picked.length >= MAX} onClick={() => toggle(h.key)}>
                  <span className="blend-jar-art" dangerouslySetInnerHTML={{ __html: h.svg }} />
                  <span className="blend-jar-nm">{h.common}</span>
                  <span className="blend-jar-part">{h.part.split(",")[0]}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="blend-table" aria-live="polite" aria-labelledby="table-h">
        <h2 id="table-h" className="cafe-h2">On the table</h2>
        {!sel.length ? (
          <p className="blend-empty">Choose an herb from the shelf. The table reads your blend as you build it.</p>
        ) : (
          <>
            <ul className="blend-picked">
              {sel.map((h) => <li key={h.key}><span dangerouslySetInnerHTML={{ __html: h.svg }} /><span>{h.common}</span><button type="button" onClick={() => toggle(h.key)} aria-label={`Put ${h.common} back`}>×</button></li>)}
            </ul>
            <div className="blend-read">
              <div>
                <div className="typed">How it tastes</div>
                <div className="cafe-tastes">{reading!.ranked.map(([t, n]) => <span key={t} className={`taste taste-${t}`}>{t}{n > 1 ? ` ×${n}` : ""}</span>)}</div>
              </div>
              <div>
                <div className="typed">Its nature</div>
                <div className="cafe-temp"><div className="cafe-temp-bar"><i style={{ left: `${((reading!.t + 2) / 4) * 100}%` }} /></div><div className="cafe-temp-ends"><span>Cooling</span><span>{tempWord(reading!.t)} · {moistWord(reading!.m)}</span><span>Warming</span></div></div>
              </div>
            </div>
            <div className="blend-brew"><div className="typed">How to brew it</div><p>{reading!.brew}</p><p className="typed typed--plain faint" style={{ margin: 0 }}>Amounts, ratios and times are taught in the Home Apothecary course.</p></div>
            {reading!.notes.length ? <ul className="blend-notes">{reading!.notes.map((n, i) => <li key={i}><span className="hand">{n}</span></li>)}</ul> : null}

            <div className="blend-safety">
              <div className="typed">The safety check</div>
              {preg.length ? <p className="lvl-avoid"><b>Pregnancy:</b> avoid {list(preg)}.</p> : null}
              {kids.length ? <p className="lvl-avoid"><b>Children:</b> not {list(kids)}.</p> : null}
              {meds.length ? <p className="lvl-ask"><b>Medicines:</b> {list(meds)} {meds.length > 1 ? "have" : "has"} well-known interactions. Ask your naturopath, herbalist, or whoever you consider your medical provider.</p> : null}
              <ul>{sel.map((h) => <li key={h.key}><b>{h.common}.</b> {h.caution}</li>)}</ul>
              <p className="faint">Every herb in a blend brings its cautions with it. A blend is only as safe as its strongest herb for the person drinking it.</p>
            </div>

            {reading!.near.length ? (
              <div className="blend-near"><div className="typed">Close to these Café cups</div><ul>{reading!.near.map((c) => <li key={c.slug}><Link href={`/cafe/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
            ) : null}

            <div className="blend-label-wrap">
              <div className="blend-label" aria-label="Your blend's label">
                <div className="blend-label-top">Academy of Natural Wellness · The Café</div>
                <div className="blend-label-name">{name.trim() || "Your blend"}</div>
                <div className="blend-label-herbs">{sel.map((h) => h.latin).join(" · ")}</div>
                <div className="blend-label-foot"><span>Blended {new Date().toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}</span><span>For study</span></div>
              </div>
              <div className="blend-save">
                <label><span className="typed">Name your blend</span><input value={name} onChange={(e) => { setName(e.target.value); setSaved(false); }} maxLength={60} placeholder="Something you'll remember" /></label>
                <button type="button" className="btn btn--gold" onClick={() => { saveBlend(name.trim(), picked); setSaved(true); }}>{saved ? "Kept in your journal" : "Keep this blend"}</button>
              </div>
            </div>
          </>
        )}
        {j.blends.length ? (
          <div className="blend-mine">
            <div className="typed">Your blends</div>
            <ul>{j.blends.slice().reverse().map((b) => (
              <li key={b.id}>
                <button type="button" className="blend-load" onClick={() => { setPicked(b.herbs.filter((k) => by.has(k))); setName(b.name); setSaved(true); }}>{b.name}</button>
                <span className="faint">{b.herbs.map((k) => by.get(k)?.common).filter(Boolean).join(", ")}</span>
                <button type="button" className="cafe-x" onClick={() => removeBlend(b.id)} aria-label={`Remove ${b.name}`}>×</button>
              </li>
            ))}</ul>
          </div>
        ) : null}
      </section>
    </div>
  );
}
