"use client";
import { useState } from "react";

/**
 * How to join a course you're not enrolled in. If online checkout is ready,
 * pay; otherwise ask the Registrar, who enrols you from Admin › Students.
 */
export default function EnrolPanel({ courseId, courseTitle, tuition, checkout, notOpen, name, email, requestedAt = null, freeHref = null }: { courseId: string; courseTitle: string; tuition: string; checkout: boolean; notOpen: string; name: string; email: string; requestedAt?: string | null; freeHref?: string | null }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState(!!requestedAt);

  async function pay() {
    setBusy(true); setMsg("");
    const r = await fetch("/api/billing/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ courseId }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { setBusy(false); setMsg(j.error || "Checkout isn't available right now."); return; }
    const url = new URL(j.url);
    if (url.protocol !== "https:" || url.hostname !== "checkout.stripe.com") { setBusy(false); setMsg("Invalid checkout destination."); return; }
    window.location.assign(url.href);
  }
  async function ask() {
    setBusy(true); setMsg("");
    const r = await fetch("/api/support", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, subject: `Enrolment request: ${courseTitle}`, message: `Please enrol me in ${courseTitle} (course ${courseId}).` }) });
    setBusy(false);
    if (!r.ok) { setMsg("That didn't go through. Please try again."); return; }
    setAsked(true);
  }

  return (
    <section className="paper paper-pad" aria-labelledby="enrol-h" style={{ marginBottom: 28 }}>
      <div className="typed" style={{ color: "var(--copper-deep)" }}>{asked ? "Requested" : "You're not enrolled in this course yet"}</div>
      <h2 id="enrol-h" className="h3" style={{ margin: "10px 0 8px" }}>Join {courseTitle}</h2>
      {freeHref ? <p style={{ fontSize: "1.08rem" }}>Letter 1 is open to you, free. <a href={freeHref}>Read it now</a>.</p> : null}
      <p className="muted" style={{ fontSize: "1.08rem" }}>Tuition: {tuition}</p>
      {checkout ? (
        <button className="btn btn--ink" type="button" disabled={busy} onClick={pay}>{busy ? "Opening checkout…" : "Pay tuition and enrol"}</button>
      ) : asked ? (
        <p role="status">Your request is with the Registrar{requestedAt ? ` (sent ${new Date(requestedAt).toLocaleDateString("en-US", { month: "long", day: "numeric" })})` : ""}. You&apos;ll find the course on your desk in the Study as soon as you&apos;re enrolled, usually within one business day.</p>
      ) : (
        <>
          <p style={{ fontSize: "1.05rem" }}>{notOpen}</p>
          <button className="btn btn--ink" type="button" disabled={busy} onClick={ask}>Ask the Registrar to enrol me</button>
        </>
      )}
      {msg ? <p role="alert" style={{ marginTop: 10 }}>{msg}</p> : null}
    </section>
  );
}
