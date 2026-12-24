"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { IntakeQuestion } from "@/lib/practice/intake-templates";

const field = "mt-1.5 w-full border border-parchment-rule bg-parchment-paper px-3 py-2.5 text-[16px] text-ink focus:border-copper-deep";

export default function IntakeFill({ token, questions, consentText, practitioner }: { token: string; questions: IntakeQuestion[]; consentText: string; practitioner: string }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [ai, setAi] = useState(false);
  const [sms, setSms] = useState(false);
  const [email, setEmail] = useState(false);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (id: string, v: string) => setAnswers((a) => ({ ...a, [id]: v }));
  const done = questions.filter((q) => answers[q.id]?.trim()).length;
  return (
    <form
      className="space-y-6"
      onSubmit={async (e) => {
        e.preventDefault(); setMsg(""); setBusy(true);
        const res = await fetch(`/api/care/intake/${token}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers, consent, consentAi: ai, consentSms: sms, consentEmail: email, signedName: name }) });
        const out = await res.json().catch(() => ({}));
        setBusy(false);
        if (!res.ok) { setMsg(out.error || "That didn't send. Please try again."); return; }
        router.refresh();
      }}
    >
      <div className="sticky top-0 z-10 bg-parchment-aged/95 py-2 backdrop-blur">
        <div className="h-1.5 bg-parchment-rule/50"><div className="h-full bg-gold-deep transition-all" style={{ width: `${Math.round((done / Math.max(questions.length, 1)) * 100)}%` }} /></div>
        <p className="mt-1 font-mono text-[11px] text-sepia">{done} of {questions.length} answered</p>
      </div>
      {questions.map((q) => (
        <div key={q.id} className="paper p-5">
          <label className="block text-[16.5px] leading-snug" htmlFor={q.id}>{q.label}{q.required && <span className="text-copper-deep"> *</span>}</label>
          {q.help && <p className="mt-1 text-[13.5px] text-sepia">{q.help}</p>}
          {q.kind === "long" && <textarea id={q.id} rows={4} value={answers[q.id] ?? ""} onChange={(e) => set(q.id, e.target.value)} className={field} />}
          {q.kind === "text" && <input id={q.id} value={answers[q.id] ?? ""} onChange={(e) => set(q.id, e.target.value)} className={field} />}
          {q.kind === "yesno" && (
            <div className="mt-2 flex gap-2">{["Yes", "No"].map((o) => <button key={o} type="button" onClick={() => set(q.id, o)} className={`border px-5 py-2 ${answers[q.id] === o ? "border-copper-deep bg-copper/10" : "border-parchment-rule"}`}>{o}</button>)}</div>
          )}
          {q.kind === "choice" && (
            <div className="mt-2 flex flex-wrap gap-2">{(q.options ?? []).map((o) => <button key={o} type="button" onClick={() => set(q.id, o)} className={`border px-3 py-2 text-[15px] ${answers[q.id] === o ? "border-copper-deep bg-copper/10" : "border-parchment-rule"}`}>{o}</button>)}</div>
          )}
          {q.kind === "scale" && (
            <div className="mt-3 flex flex-wrap gap-1.5">{Array.from({ length: 10 }, (_, i) => String(i + 1)).map((n) => <button key={n} type="button" onClick={() => set(q.id, n)} aria-label={n} className={`h-10 w-10 border font-mono ${answers[q.id] === n ? "border-copper-deep bg-copper/15" : "border-parchment-rule"}`}>{n}</button>)}</div>
          )}
        </div>
      ))}

      <section className="paper space-y-4 p-5">
        <h2 className="font-display text-[22px]">Your consent</h2>
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed">{consentText}</p>
        <label className="flex items-start gap-3 text-[15px]"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" required /> I have read this and I agree.</label>
        <div className="space-y-2 border-t border-parchment-rule pt-4 text-[14.5px]">
          <p className="text-sepia">Optional. You can change these any time by telling {practitioner}.</p>
          <label className="flex items-start gap-3"><input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} className="mt-1" /> {practitioner} may email me when something new is on my care page.</label>
          <label className="flex items-start gap-3"><input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} className="mt-1" /> {practitioner} may text me reminders. Texts never include health details. Reply STOP to end them.</label>
          <label className="flex items-start gap-3"><input type="checkbox" checked={ai} onChange={(e) => setAi(e.target.checked)} className="mt-1" /> {practitioner} may use the Academy&rsquo;s assistant to help draft notes and plans from my record. {practitioner} reviews everything, and my information is never used to train it.</label>
        </div>
        <label className="block text-[14.5px]">Type your full name to sign<input value={name} onChange={(e) => setName(e.target.value)} required className={field} autoComplete="name" /></label>
        <button disabled={busy} className="w-full border border-gold-deep bg-gold py-3 text-[17px] text-ink disabled:opacity-60">{busy ? "Sending…" : `Send to ${practitioner}`}</button>
        {msg && <p role="alert" className="text-[14px] text-copper-deep">{msg}</p>}
      </section>
    </form>
  );
}
