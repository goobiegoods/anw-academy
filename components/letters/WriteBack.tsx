"use client";
import { useState } from "react";
import Link from "next/link";

type Existing = { id: string; status: string; content: string; feedback: string | null } | null;

const STATUS: Record<string, string> = {
  draft: "A draft, kept for you",
  submitted: "With your mentor",
  under_review: "Your mentor is reading it",
  approved: "Returned with notes",
  rejected: "Returned: please revise and send again",
};

/** Write back to your mentor (hinge 5). Posts to the existing letters API. */
export default function WriteBack({ assignmentId, title, prompt, existing, replyDays, mentorName }: { assignmentId: string; title: string; prompt: string; existing: Existing; replyDays: string; mentorName: string | null }) {
  const [text, setText] = useState(existing && ["draft", "rejected"].includes(existing.status) ? existing.content : "");
  const [status, setStatus] = useState(existing?.status ?? null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const locked = status && ["submitted", "under_review", "approved"].includes(status);

  async function send(action: "draft" | "submit") {
    setBusy(true); setMsg("");
    const r = await fetch("/api/assignments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assignmentId, content: text, action }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) { setMsg(j.error || "That didn't go through. Please try again."); return; }
    setStatus(j.status);
    setMsg(action === "submit" ? `Sent. ${mentorName ?? "Your mentor"} will read it and write back, usually within ${replyDays}.` : "Kept as a draft.");
  }

  return (
    <section className="paper writeback" aria-labelledby="wb-h">
      <div className="lhead"><span>YOUR LETTER BACK</span><span>TO {mentorName ? mentorName.toUpperCase() : "YOUR MENTOR"}</span></div>
      <h2 id="wb-h" className="h3" style={{ margin: "14px 0 6px" }}>Write back</h2>
      <p className="muted" style={{ fontSize: "1.05rem" }}><strong>{title}.</strong> {prompt}</p>
      {status ? <p className="typed" style={{ color: "var(--copper-deep)", margin: "6px 0 12px" }}>{STATUS[status] ?? status}</p> : null}
      {locked ? (
        <div>
          <p style={{ whiteSpace: "pre-wrap", fontFamily: "var(--f-typed)", fontSize: 14.5, lineHeight: 1.85, color: "#2b3329" }}>{existing?.content ?? text}</p>
          {existing?.id ? <Link className="link-arrow" href={`/dashboard/letters/${existing.id}`}>Open this letter</Link> : null}
        </div>
      ) : (
        <>
          {status === "rejected" && existing?.feedback ? <p className="hand" style={{ fontSize: "1.15rem" }}>{existing.feedback}</p> : null}
          <div className="field"><label htmlFor="wb" className="sr">Your letter</label><textarea id="wb" className="textarea" placeholder="Dear …" value={text} onChange={(e) => setText(e.target.value)} /></div>
          <p className="faint" style={{ fontSize: ".95rem", margin: "8px 0 0" }}>{text.trim().length} characters · at least 50 to send</p>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn btn--ink" type="button" disabled={busy || text.trim().length < 50} onClick={() => send("submit")}>Send to my mentor</button>
            <button className="btn" type="button" disabled={busy || !text.trim()} onClick={() => send("draft")} style={{ color: "var(--copper-deep)" }}>Keep as a draft</button>
          </div>
        </>
      )}
      {msg ? <p role="status" style={{ marginTop: 12 }}>{msg}</p> : null}
    </section>
  );
}
