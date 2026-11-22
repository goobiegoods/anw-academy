"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { selectFinalQuizQuestions, correctIndex, type QuizQuestion } from "@/lib/lesson-types";

type Earned = { key: string; kind: string; title: string; latinName: string | null; artKey: string; svg?: string };
const L = ["A", "B", "C", "D"];

/**
 * The examination at the foot of each letter. Grading happens on the server
 * (/api/lessons/complete); passing records the lesson, awards WU and presses
 * the plate. The plate is revealed here.
 */
export default function LessonExam({ lessonId, pool, done, nextHref, plateSvgs }: { lessonId: string; pool: QuizQuestion[]; done: boolean; nextHref: string | null; plateSvgs: Record<string, string> }) {
  const [attempt, setAttempt] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [earned, setEarned] = useState<Earned[] | null>(null);
  const [passed, setPassed] = useState(done);
  const qs = useMemo(() => selectFinalQuizQuestions(pool, attempt), [pool, attempt]);

  async function submit() {
    setBusy(true); setErr("");
    const r = await fetch("/api/lessons/complete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lessonId, attempt, answers }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) { setErr(j.error || "The Academy couldn't record this. Please try again."); return; }
    setResult({ score: j.score, passed: j.passed });
    if (j.passed) { setPassed(true); setEarned(j.earned ?? []); }
  }

  if (passed && !result) {
    return (
      <div>
        <p style={{ margin: 0 }}>You passed this letter&apos;s examination.</p>
        {nextHref ? <Link className="btn btn--ghost btn--small" style={{ marginTop: 14 }} href={nextHref}>Open the next letter</Link> : null}
      </div>
    );
  }
  return (
    <div>
      {qs.map((q, qi) => {
        const answer = correctIndex(q);
        return (
          <fieldset key={`${attempt}-${qi}`} style={{ border: 0, padding: 0, margin: "0 0 22px" }}>
            <legend style={{ fontSize: "1.12rem", marginBottom: 10 }}>{qi + 1}. {q.q}</legend>
            <div style={{ display: "grid", gap: 8 }}>
              {q.opts.map((opt, oi) => {
                const sel = answers[qi] === oi;
                const show = result !== null;
                const good = show && oi === answer, bad = show && sel && oi !== answer;
                return (
                  <button key={oi} type="button" disabled={show} onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))} aria-pressed={sel}
                    style={{ textAlign: "left", minHeight: 48, padding: "10px 14px", font: "inherit", fontSize: "1.02rem", cursor: show ? "default" : "pointer", background: good ? "rgba(94,122,90,.25)" : bad ? "rgba(168,88,46,.2)" : sel ? "rgba(217,181,101,.14)" : "rgba(255,255,255,.03)", color: "var(--on-night)", border: `1px solid ${good ? "#8fb88a" : bad ? "#c97a52" : sel ? "var(--gold)" : "rgba(217,181,101,.25)"}` }}>
                    <span className="typed" style={{ marginRight: 10, color: "var(--gold)" }}>{L[oi]}</span>{opt.replace(/^[A-D][.):]\s*/, "")}
                  </button>
                );
              })}
            </div>
            {result ? <p className="faint" style={{ fontSize: ".98rem", marginTop: 8 }}>{q.explanation}</p> : null}
          </fieldset>
        );
      })}
      {err ? <p role="alert" style={{ color: "#e7a77c" }}>{err}</p> : null}
      {!result ? (
        <button className="btn btn--gold" type="button" disabled={busy || !qs.every((_, i) => answers[i] !== undefined)} onClick={submit}>{busy ? "Marking…" : "Hand in"}</button>
      ) : result.passed ? (
        <div role="status">
          <p style={{ fontSize: "1.15rem" }}>Passed, with {result.score}%. This letter is finished.</p>
          {earned?.length ? (
            <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap", margin: "8px 0 16px" }}>
              {earned.map((e) => (
                <div key={e.key} style={{ display: "flex", gap: 14, alignItems: "center" }} className="reveal">
                  {e.kind === "plate" ? (
                    <figure className="plate" style={{ width: 96, margin: 0 }}><span dangerouslySetInnerHTML={{ __html: plateSvgs[e.artKey] ?? "" }} /><figcaption className="plate-name">{e.latinName || e.title}</figcaption></figure>
                  ) : <span className="wax" style={{ fontStyle: "italic" }}>{e.title.match(/Module (\w+)/)?.[1] ?? "I"}</span>}
                  <span>{e.kind === "plate" ? <>A plate is pressed: <em>{e.latinName || e.title}</em>.</> : <>The seal for {e.title.split(" · ")[1] ?? e.title} is struck.</>}</span>
                </div>
              ))}
            </div>
          ) : null}
          <div className="row">
            {nextHref ? <Link className="btn btn--gold" href={nextHref}>Open the next letter</Link> : null}
            <Link className="btn btn--ghost" href="/dashboard/collection">See your collection</Link>
          </div>
        </div>
      ) : (
        <div role="status">
          <p>{result.score}%. You need 70% to pass. Read the letter again; the questions will change.</p>
          <button className="btn btn--ghost" type="button" onClick={() => { setAttempt((a) => a + 1); setAnswers({}); setResult(null); }}>Try again</button>
        </div>
      )}
    </div>
  );
}
