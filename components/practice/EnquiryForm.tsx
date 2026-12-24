"use client";
import { useState } from "react";

export default function EnquiryForm({ slug, first, ink, paper }: { slug: string; first: string; ink: string; paper: string }) {
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [msg, setMsg] = useState("");
  const field = "mt-1 w-full border-0 px-3 py-3 text-[16px]";
  if (state === "sent") return <p className="mt-6 font-display text-[22px]">Thank you. {first} has your message and will reply by email.</p>;
  return (
    <form
      className="mt-6 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault(); setState("busy"); setMsg("");
        const f = Object.fromEntries(new FormData(e.currentTarget));
        const res = await fetch(`/api/with/${slug}/enquire`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, consent: f.consent === "on" }) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok) { setMsg(out.error || "That didn't send. Please try again."); setState("idle"); return; }
        setState("sent");
      }}
    >
      <label className="block text-[14px]">Your name<input name="name" required autoComplete="name" className={field} style={{ background: paper, color: ink }} /></label>
      <label className="block text-[14px]">Email<input name="email" type="email" required autoComplete="email" className={field} style={{ background: paper, color: ink }} /></label>
      <label className="block text-[14px]">What would you like help with?<textarea name="message" required rows={4} className={field} style={{ background: paper, color: ink }} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-[14px]"><input type="checkbox" name="consent" required className="mt-1" /> {first} may keep these details and reply to me by email.</label>
      <button disabled={state === "busy"} className="px-6 py-3 text-[16px]" style={{ background: paper, color: ink }}>{state === "busy" ? "Sending…" : `Send to ${first}`}</button>
      {msg && <p role="alert" className="text-[14px]">{msg}</p>}
    </form>
  );
}
