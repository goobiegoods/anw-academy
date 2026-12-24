"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PortalComposer({ token, name }: { token: string; name: string }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <form
      className="mt-4 space-y-2"
      onSubmit={async (e) => {
        e.preventDefault(); setMsg("");
        const res = await fetch(`/api/care/${token}/messages`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ body: text }) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok) { setMsg(out.error || "Not sent."); return; }
        setText(""); setMsg(`Sent to ${name}.`); router.refresh();
      }}
    >
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} required placeholder={`Write to ${name}…`} className="w-full border border-parchment-rule bg-parchment-paper px-3 py-2 text-[15px]" />
      <div className="flex items-center gap-3">
        <button className="border border-gold-deep bg-gold px-4 py-2 text-[15px] text-ink">Send</button>
        {msg && <span className="text-[13px] text-sepia">{msg}</span>}
      </div>
    </form>
  );
}
