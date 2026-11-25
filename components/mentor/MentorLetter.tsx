"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { segments, type Note } from "@/components/letters/AnnotatedLetter";

/**
 * The mentor reads the letter, selects a passage to write beside it, then
 * writes the reply and sends the letter back (or asks for a revision).
 */
export default function MentorLetter({ id, text, initialNotes, canNote, canReturn, studentFirst, replyDraft }: { id: string; text: string; initialNotes: Note[]; canNote: boolean; canReturn: boolean; studentFirst: string; replyDraft: string }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const [notes, setNotes] = useState(initialNotes);
  const [sel, setSel] = useState<{ start: number; end: number; quote: string } | null>(null);
  const [noteText, setNoteText] = useState("");
  const [reply, setReply] = useState(replyDraft);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  /* Opening a waiting letter claims it for half an hour, so two mentors don't answer it at once. */
  useEffect(() => { if (canReturn) fetch(`/api/mentor/letters/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "claim" }) }).catch(() => {}); }, [id, canReturn]);
  const { parts } = segments(text, notes);
  const marked = parts.filter((p) => p.note);

  function onSelect() {
    if (!canNote) return;
    const s = window.getSelection();
    if (!s || s.isCollapsed || !box.current || !box.current.contains(s.anchorNode) || !box.current.contains(s.focusNode)) return;
    const r = s.getRangeAt(0);
    const pre = document.createRange();
    pre.selectNodeContents(box.current);
    pre.setEnd(r.startContainer, r.startOffset);
    const start = pre.toString().length;
    const quote = r.toString();
    const end = start + quote.length;
    if (quote.trim().length < 2 || text.slice(start, end) !== quote) return;
    if (notes.some((n) => start < n.end && end > n.start)) { setMsg("That passage overlaps a note already in the margin."); return; }
    setMsg("");
    setSel({ start, end, quote });
  }

  async function addNote() {
    if (!sel || !noteText.trim()) return;
    setBusy(true);
    const r = await fetch("/api/mentor/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ submissionId: id, start: sel.start, end: sel.end, body: noteText }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setMsg(j.error || "The note couldn't be added.");
    setNotes([...notes, { id: j.id, start: j.start, end: j.end, quote: j.quote, body: j.body, author: j.author }]);
    setSel(null); setNoteText(""); window.getSelection()?.removeAllRanges();
  }

  async function removeNote(nid: string) {
    const r = await fetch(`/api/mentor/notes?id=${nid}`, { method: "DELETE" });
    if (r.ok) setNotes(notes.filter((n) => n.id !== nid)); else setMsg((await r.json().catch(() => ({}))).error || "Couldn't remove it.");
  }

  async function send(action: "return" | "revise") {
    setBusy(true); setMsg("");
    const r = await fetch(`/api/mentor/letters/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, feedback: reply }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setMsg(j.error || "That didn't go through.");
    router.push("/mentor?sent=1");
    router.refresh();
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="annotated" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 260px", gap: 36 }}>
        <div>
          {canNote ? <p className="typed" style={{ color: "var(--on-paper-faint)", marginTop: 0 }}>Select a passage to write beside it.</p> : null}
          <div ref={box} onMouseUp={onSelect} onKeyUp={onSelect} style={{ whiteSpace: "pre-wrap", fontFamily: "var(--f-typed)", fontSize: 15, lineHeight: 1.95, color: "#2b3329" }}>
            {parts.map((p, i) => p.note
              ? <mark key={i} style={{ background: "rgba(168,88,46,.08)", color: "inherit", borderBottom: "2px solid rgba(168,88,46,.6)" }}>{p.text}<sup style={{ fontFamily: "var(--f-print)", color: "var(--copper-deep)", fontStyle: "italic" }}>{marked.indexOf(p) + 1}</sup></mark>
              : <span key={i}>{p.text}</span>)}
          </div>
        </div>
        <aside aria-label="Notes in the margin">
          {sel ? (
            <div style={{ border: "1px solid rgba(168,88,46,.5)", padding: 12, marginBottom: 16, background: "rgba(168,88,46,.04)" }}>
              <div className="typed" style={{ color: "var(--copper-deep)", fontSize: 10 }}>Beside “{sel.quote.slice(0, 50)}{sel.quote.length > 50 ? "…" : ""}”</div>
              <label htmlFor="note" className="sr">Your note</label>
              <textarea id="note" className="input" rows={4} value={noteText} onChange={(e) => setNoteText(e.target.value)} autoFocus style={{ marginTop: 8, fontStyle: "italic", color: "var(--copper-deep)" }} />
              <div className="row" style={{ gap: 8, marginTop: 8 }}>
                <button type="button" className="btn btn--ink btn--small" disabled={busy || !noteText.trim()} onClick={addNote}>Write it in the margin</button>
                <button type="button" className="btn btn--small" style={{ color: "var(--copper-deep)" }} onClick={() => setSel(null)}>Cancel</button>
              </div>
            </div>
          ) : null}
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 16 }}>
            {marked.map((p, i) => (
              <li key={p.note!.id} className="hand" style={{ fontSize: "1.12rem", lineHeight: 1.32 }}>
                <span className="typed" style={{ display: "block", fontStyle: "normal", fontSize: 9.5, color: "var(--on-paper-faint)" }}>{i + 1} · {p.note!.author}</span>
                {p.note!.body}
                {canReturn ? <button type="button" onClick={() => removeNote(p.note!.id)} style={{ display: "block", background: "none", border: 0, padding: "4px 0", color: "var(--on-paper-faint)", fontFamily: "var(--f-typed)", fontSize: 10, cursor: "pointer", minHeight: 28 }}>REMOVE</button> : null}
              </li>
            ))}
          </ol>
          {!marked.length && !sel ? <p className="faint" style={{ fontSize: ".95rem" }}>No notes yet.</p> : null}
        </aside>
      </div>
      {canReturn ? (
        <div style={{ borderTop: "1px solid var(--paper-rule)", paddingTop: 20 }}>
          <label htmlFor="reply" className="typed" style={{ color: "var(--copper-deep)" }}>Your reply to {studentFirst}</label>
          <textarea id="reply" className="textarea" value={reply} onChange={(e) => setReply(e.target.value)} placeholder={`Dear ${studentFirst}, …`} style={{ marginTop: 8, fontStyle: "italic" }} />
          <div className="row" style={{ marginTop: 14 }}>
            <button type="button" className="btn btn--ink" disabled={busy || !reply.trim()} onClick={() => send("return")}>Send it back with my notes</button>
            <button type="button" className="btn" disabled={busy || !reply.trim()} onClick={() => send("revise")} style={{ color: "var(--copper-deep)" }}>Ask {studentFirst} to revise</button>
          </div>
        </div>
      ) : null}
      {msg ? <p role="alert">{msg}</p> : null}
      <style>{`@media (max-width:800px){.annotated{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
