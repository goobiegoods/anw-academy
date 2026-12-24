"use client";
/**
 * The Café's living parts: today's pour by the hour, the café card of
 * stamps, the tasting journal and brewing mode. All state stays in the
 * student's browser (lib/cafe/journal.ts).
 */
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { snapshot, serverSnapshot, subscribe, addTasting, removeTasting } from "@/lib/cafe/journal";
import type { Taste, Hour } from "@/lib/cafe/types";

const todSub = (cb: () => void) => { document.addEventListener("anw:tod", cb); return () => document.removeEventListener("anw:tod", cb); };
const todRead = () => (document.documentElement.dataset.tod || "day") as Hour;
export const useTod = () => useSyncExternalStore(todSub, todRead, () => null);
export const useJournal = () => useSyncExternalStore(subscribe, snapshot, serverSnapshot);

export type PourOption = { slug: string; name: string; line: string; hours: Hour[]; seasons: string[]; rungTitle: string; numeral: string; safe: boolean };

function seasonNow() {
  const m = new Date().getMonth();
  return m <= 1 || m === 11 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn";
}
function pick(options: PourOption[], tod: Hour) {
  const season = seasonNow();
  const fits = options.filter((o) => o.safe && o.hours.includes(tod) && o.seasons.includes(season));
  const pool = fits.length ? fits : options.filter((o) => o.safe);
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  return pool[day % pool.length];
}

/** The chalkboard's few words. */
export function PourName({ options, fallback }: { options: PourOption[]; fallback: string }) {
  const tod = useTod();
  if (!tod) return <>{fallback}</>;
  return <>{pick(options, tod)?.name ?? fallback}</>;
}

const HOUR_LABEL: Record<Hour, string> = { dawn: "This morning", day: "This afternoon", dusk: "This evening", night: "Tonight" };

export function TodaysPour({ options, fallback }: { options: PourOption[]; fallback: PourOption }) {
  const tod = useTod();
  const o = tod ? pick(options, tod) ?? fallback : fallback;
  return (
    <div className="cafe-pour">
      <div className="typed eyebrow">{tod ? HOUR_LABEL[tod] : "Today"} at the counter</div>
      <h2 className="cafe-pour-name"><Link href={`/cafe/${o.slug}`}>{o.name}</Link></h2>
      <p className="cafe-pour-line">{o.line}</p>
      <p className="typed typed--plain faint" style={{ margin: "4px 0 16px" }}>Rung {o.numeral} · {o.rungTitle}</p>
      <Link className="btn btn--gold" href={`/cafe/${o.slug}`}>Make this cup</Link>
    </div>
  );
}

/** The café card: one stamp per rung, filled when a cup from it is in the journal. */
export function CafeCard({ rungs, rungOf, total }: { rungs: { key: string; numeral: string; title: string }[]; rungOf: Record<string, string>; total: number }) {
  const j = useJournal();
  const tasted = useMemo(() => new Set(j.tastings.map((t) => t.slug).filter((s) => rungOf[s])), [j, rungOf]);
  const stamped = useMemo(() => new Set([...tasted].map((s) => rungOf[s])), [tasted, rungOf]);
  const full = stamped.size === rungs.length;
  return (
    <div className="cafe-card" aria-label={`Your café card: ${stamped.size} of ${rungs.length} rungs stamped, ${tasted.size} of ${total} cups tasted`}>
      <div className="cafe-card-head">
        <div>
          <div className="typed" style={{ color: "var(--copper-deep)" }}>The Café card</div>
          <div className="cafe-card-title">{full ? "Every rung, tasted." : "A stamp for every rung"}</div>
        </div>
        <div className="cafe-card-count"><span>{tasted.size}</span>/{total} cups</div>
      </div>
      <ol className="cafe-stamps">
        {rungs.map((r) => (
          <li key={r.key} className={stamped.has(r.key) ? "on" : ""} title={r.title}>
            <span className="numeral">{r.numeral}</span>
            <span className="nm">{r.title}</span>
          </li>
        ))}
      </ol>
      <p className="cafe-card-foot">{tasted.size ? "Log a tasting on any cup's page to stamp its rung. Your card lives in this browser." : "Make any cup, then write a tasting note on its page. The first stamp is the hardest."}</p>
    </div>
  );
}

const TASTES: Taste[] = ["sweet", "bitter", "sour", "pungent", "salty", "astringent", "aromatic", "bland"];
const WARMTH = ["Cooled me", "Cooling", "Neither", "Warming", "Warmed me through"];

export function TastingJournal({ slug, question, numeral }: { slug: string; question: string; numeral: string }) {
  const j = useJournal();
  const mine = j.tastings.filter((t) => t.slug === slug).slice().reverse();
  const [tastes, setTastes] = useState<Taste[]>([]);
  const [warmth, setWarmth] = useState(2);
  const [note, setNote] = useState("");
  const [stamped, setStamped] = useState(false);
  const toggle = (t: Taste) => setTastes((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]));
  const save = () => {
    addTasting({ slug, tastes, warmth, note });
    setTastes([]); setNote(""); setWarmth(2); setStamped(true);
    setTimeout(() => setStamped(false), 2600);
  };
  return (
    <section className="cafe-journal" aria-labelledby="journal-h">
      <h2 id="journal-h" className="cafe-h2">Your tasting note</h2>
      <p className="cafe-q"><span className="hand">{question}</span></p>
      <fieldset className="cafe-chips">
        <legend className="typed">What did you taste?</legend>
        {TASTES.map((t) => <button key={t} type="button" aria-pressed={tastes.includes(t)} onClick={() => toggle(t)}>{t}</button>)}
      </fieldset>
      <label className="cafe-warmth">
        <span className="typed">How did it sit in your body?</span>
        <input type="range" min={0} max={4} step={1} value={warmth} onChange={(e) => setWarmth(Number(e.target.value))} aria-valuetext={WARMTH[warmth]} />
        <span className="cafe-warmth-word">{WARMTH[warmth]}</span>
      </label>
      <label className="cafe-note">
        <span className="typed">In your own words</span>
        <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Colour, scent, where you felt it, what you'd change next time." maxLength={2000} />
      </label>
      <div className="cafe-journal-actions">
        <button type="button" className="btn btn--gold" onClick={save} disabled={!tastes.length && !note.trim()}>Keep this note</button>
        <span className={`cafe-stamp-pop ${stamped ? "on" : ""}`} aria-live="polite">{stamped ? <><b>{numeral}</b> Stamped on your card</> : null}</span>
      </div>
      {mine.length ? (
        <ul className="cafe-past">
          {mine.slice(0, 6).map((t) => (
            <li key={t.at}>
              <span className="typed typed--plain faint">{new Date(t.at).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span>
              <span>{[t.tastes.join(", "), WARMTH[t.warmth]].filter(Boolean).join(" · ")}{t.note ? <> · <em>{t.note}</em></> : null}</span>
              <button type="button" className="cafe-x" onClick={() => removeTasting(t.at)} aria-label="Remove this note">×</button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/* ---------- brewing mode ---------- */
export type BrewStep = { html: string; minutes: number | null };

function Timer({ minutes }: { minutes: number }) {
  const total = Math.round(minutes * 60);
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  const ref = useRef<number | null>(null);
  useEffect(() => {
    if (!running) return;
    ref.current = window.setInterval(() => setLeft((l) => (l <= 1 ? (setRunning(false), 0) : l - 1)), 1000);
    return () => { if (ref.current) window.clearInterval(ref.current); };
  }, [running]);
  const pct = 1 - left / total;
  const mm = Math.floor(left / 60), ss = String(left % 60).padStart(2, "0");
  return (
    <div className="brew-timer">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(217,181,101,.18)" strokeWidth="6" />
        <circle cx="60" cy="60" r="52" fill="none" stroke="var(--gold)" strokeWidth="6" strokeDasharray={`${pct * 326.7} 326.7`} transform="rotate(-90 60 60)" strokeLinecap="round" />
      </svg>
      <div className="brew-timer-num" role="timer" aria-live="off">{left === 0 ? "Ready" : `${mm}:${ss}`}</div>
      <div className="brew-timer-btns">
        <button type="button" className="btn btn--ghost btn--small" onClick={() => setRunning((r) => !r)} disabled={left === 0}>{running ? "Pause" : left === total ? "Start the timer" : "Carry on"}</button>
        {left !== total ? <button type="button" className="btn btn--ghost btn--small" onClick={() => { setRunning(false); setLeft(total); }}>Reset</button> : null}
      </div>
    </div>
  );
}

export function BrewMode({ name, steps }: { name: string; steps: BrewStep[] }) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") setI((x) => Math.min(steps.length - 1, x + 1)); if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1)); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, steps.length]);
  const s = steps[i];
  return (
    <>
      <button type="button" className="btn btn--gold" onClick={() => { setI(0); setOpen(true); }}>Brew with me, step by step</button>
      <dialog ref={dialog} className="brew" onClose={() => setOpen(false)} aria-label={`Brewing ${name}`}>
        <div className="brew-steam" aria-hidden="true"><i /><i /><i /></div>
        <header className="brew-head">
          <span className="typed">{name}</span>
          <button type="button" className="brew-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </header>
        <div className="brew-body">
          <div className="brew-n">Step {i + 1} <span>of {steps.length}</span></div>
          <p className="brew-text" dangerouslySetInnerHTML={{ __html: s.html }} />
          {s.minutes ? <Timer key={i} minutes={s.minutes} /> : null}
        </div>
        <footer className="brew-foot">
          <div className="brew-dots" aria-hidden="true">{steps.map((_, k) => <i key={k} className={k <= i ? "on" : ""} />)}</div>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="button" className="btn btn--ghost btn--small" onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0}>Back</button>
            {i < steps.length - 1
              ? <button type="button" className="btn btn--gold btn--small" onClick={() => setI((x) => x + 1)}>Next step</button>
              : <a className="btn btn--gold btn--small" href="#journal-h" onClick={() => setOpen(false)}>Taste it, and write a note</a>}
          </div>
        </footer>
      </dialog>
    </>
  );
}

export function PrintButton() {
  return <button type="button" className="btn btn--ghost btn--small" onClick={() => window.print()}>Print this card</button>;
}
