"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { IntakeQuestion } from "@/lib/practice/intake-templates";
import { btnGhost, btnGold } from "./actions";

const field = "w-full border border-parchment-rule bg-parchment-paper px-2.5 py-1.5 text-[14.5px] text-ink";
const KINDS: [IntakeQuestion["kind"], string][] = [["long", "Long answer"], ["text", "Short answer"], ["yesno", "Yes or no"], ["scale", "1 to 10"], ["choice", "Choice"]];

export default function IntakeFormEditor({ form }: { form: { id: string; title: string; consentText: string; questions: IntakeQuestion[] } }) {
  const router = useRouter();
  const [title, setTitle] = useState(form.title);
  const [consent, setConsent] = useState(form.consentText);
  const [qs, setQs] = useState(form.questions);
  const [msg, setMsg] = useState("");
  const set = (i: number, p: Partial<IntakeQuestion>) => setQs((xs) => xs.map((x, j) => (j === i ? { ...x, ...p } : x)));
  return (
    <div className="space-y-3">
      <label className="block text-[13px]">Title<input value={title} onChange={(e) => setTitle(e.target.value)} className={field} /></label>
      <ol className="space-y-2">
        {qs.map((q, i) => (
          <li key={i} className="grid gap-2 border-l-2 border-parchment-rule pl-3 sm:grid-cols-[minmax(0,1fr)_9rem_auto]">
            <input value={q.label} onChange={(e) => set(i, { label: e.target.value })} className={field} aria-label={`Question ${i + 1}`} />
            <select value={q.kind} onChange={(e) => set(i, { kind: e.target.value as IntakeQuestion["kind"] })} className={field}>
              {KINDS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
            <span className="flex items-center gap-2 text-[12.5px]">
              <label className="flex items-center gap-1"><input type="checkbox" checked={!!q.required} onChange={(e) => set(i, { required: e.target.checked })} />Required</label>
              <button type="button" onClick={() => setQs((xs) => xs.filter((_, j) => j !== i))} className="text-copper-deep">Remove</button>
            </span>
            {q.kind === "choice" && <input value={(q.options ?? []).join(", ")} onChange={(e) => set(i, { options: e.target.value.split(",").map((o) => o.trim()) })} placeholder="Options, comma separated" className={`${field} sm:col-span-3`} />}
          </li>
        ))}
      </ol>
      <button type="button" className={btnGhost} onClick={() => setQs((xs) => [...xs, { id: `q${Date.now().toString(36)}`, label: "New question", kind: "long" }])}>+ Add a question</button>
      <label className="block text-[13px]">Consent the client signs<textarea value={consent} onChange={(e) => setConsent(e.target.value)} rows={5} className={field} /></label>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className={btnGold}
          onClick={async () => {
            setMsg("");
            const res = await fetch("/api/practitioner/intake-forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id, title, consentText: consent, questions: qs.map((q) => ({ ...q, options: q.options?.filter(Boolean) })) }) });
            const out = await res.json().catch(() => ({}));
            setMsg(res.ok ? "Saved." : out.error || "Not saved.");
            if (res.ok) router.refresh();
          }}
        >
          Save form
        </button>
        {msg && <span className="text-[13px] text-sepia">{msg}</span>}
      </div>
    </div>
  );
}
