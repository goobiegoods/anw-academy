"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export type ExplorerPlace = {
  key: string; numeral: string; name: string; sub: string; line: string;
  href?: string | null; go?: string | null; lamps?: [number, number] | null; reserved?: boolean;
};

/** The card and list beside the garden. Works with the scene (anw:place) or alone. */
export default function CampusExplorer({ places, initial }: { places: ExplorerPlace[]; initial: string }) {
  const [active, setActive] = useState(initial);
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<string>).detail);
    window.addEventListener("anw:place", on);
    window.dispatchEvent(new CustomEvent("anw:select-place", { detail: initial }));
    return () => window.removeEventListener("anw:place", on);
  }, [initial]);
  const choose = (key: string) => { setActive(key); window.dispatchEvent(new CustomEvent("anw:select-place", { detail: key })); };
  const p = places.find((x) => x.key === active) ?? places[0];
  return (
    <>
      <article className="place-card" aria-live="polite">
        {p.numeral ? <div className="numeral" aria-hidden="true">{p.numeral}</div> : null}
        <div className="typed where">{p.sub}</div>
        <h2>{p.name}</h2>
        {p.lamps ? (
          <>
            <div className="typed faint" style={{ marginTop: 16 }}>Lamps lit · {p.lamps[0]} of {p.lamps[1]}</div>
            <div className="lamps" role="img" aria-label={`${p.lamps[0]} of ${p.lamps[1]} lessons finished`}>{Array.from({ length: p.lamps[1] }, (_, i) => <i key={i} className={i < p.lamps![0] ? "on" : ""} />)}</div>
          </>
        ) : null}
        <p>{p.line}</p>
        {p.href && p.go ? <Link className="btn btn--gold" style={{ width: "100%" }} href={p.href}>{p.go}</Link> : <span className="btn btn--ghost" aria-disabled="true" style={{ width: "100%", opacity: 0.6 }}>Opening later</span>}
      </article>
      <section aria-labelledby="places-h">
        <h2 id="places-h" className="typed eyebrow" style={{ margin: "0 0 4px" }}>Everywhere in the garden</h2>
        <ul className="places">
          {places.map((x) => (
            <li key={x.key}>
              <button type="button" aria-pressed={x.key === active} onClick={() => choose(x.key)}>
                <span className="n">{x.numeral || "·"}</span>
                <span><span className="nm">{x.name}</span><span className="wh">{x.sub.toLowerCase()}</span></span>
                {x.reserved ? <span className="later">LATER</span> : null}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
