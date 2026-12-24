"use client";
// Small interactive pieces of the Practice OS. Each one talks to one API route.
import { useState } from "react";
import { useRouter } from "next/navigation";

async function call(endpoint: string, method: string, body: unknown) {
  const res = await fetch(endpoint, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out.error || "That didn't save. Please try again.");
  return out;
}

const btn = "inline-flex min-h-10 items-center gap-2 border px-4 text-[14px] transition-colors disabled:opacity-50";
export const btnGold = `${btn} border-gold-deep bg-gold/90 text-ink hover:bg-gold`;
export const btnGhost = `${btn} border-parchment-rule bg-parchment-paper text-ink hover:border-copper-deep`;
const field = "w-full border border-parchment-rule bg-parchment-paper px-3 py-2 text-[15px] text-ink focus:border-copper-deep";

/** POSTs, then goes to the returned path, shows a link, or refreshes. */
export function ActionButton({
  endpoint, body = {}, label, pending = "Working…", then = "refresh", variant = "ghost", confirm,
}: {
  endpoint: string; body?: unknown; label: string; pending?: string; then?: "refresh" | "go" | "link"; variant?: "gold" | "ghost"; confirm?: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [link, setLink] = useState("");
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        disabled={busy}
        className={variant === "gold" ? btnGold : btnGhost}
        onClick={async () => {
          if (confirm && !window.confirm(confirm)) return;
          setBusy(true); setMsg("");
          try {
            const out = await call(endpoint, "POST", body);
            if (then === "go" && out.path) router.push(out.path);
            else if (then === "link" && out.path) setLink(`${window.location.origin}${out.path}`);
            router.refresh();
          } catch (e) {
            setMsg(e instanceof Error ? e.message : "Something went wrong.");
          } finally { setBusy(false); }
        }}
      >
        {busy ? pending : label}
      </button>
      {link && <CopyLink url={link} />}
      {msg && <span role="alert" className="text-[13px] text-copper-deep">{msg}</span>}
    </span>
  );
}

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <span className="inline-flex max-w-full items-center gap-2 border border-dashed border-parchment-rule bg-parchment-paper px-3 py-1.5 font-mono text-[12px]">
      <span className="truncate">{url}</span>
      <button type="button" className="shrink-0 text-copper-deep underline" onClick={async () => { await navigator.clipboard.writeText(url); setCopied(true); }}>
        {copied ? "Copied" : "Copy"}
      </button>
    </span>
  );
}

export function StageSelect({ clientId, stage, stages }: { clientId: string; stage: string; stages: { key: string; label: string }[] }) {
  const router = useRouter();
  const [value, setValue] = useState(stage);
  return (
    <label className="inline-flex items-center gap-2 text-[14px]">
      <span className="text-sepia">Stage</span>
      <select
        className="border border-parchment-rule bg-parchment-paper px-2 py-1.5"
        value={value}
        onChange={async (e) => {
          const v = e.target.value; setValue(v);
          await call(`/api/practitioner/clients/${clientId}`, "PATCH", { stage: v }).catch(() => setValue(stage));
          router.refresh();
        }}
      >
        {stages.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
      </select>
    </label>
  );
}

/** Edit a few client fields in place. */
export function ClientDetailsForm({ client }: { client: { id: string; name: string; email: string | null; phone: string | null; medications: string | null; goals: string | null; tags: string[] } }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault(); setMsg("");
        const f = Object.fromEntries(new FormData(e.currentTarget));
        try { await call(`/api/practitioner/clients/${client.id}`, "PATCH", f); setMsg("Saved."); router.refresh(); }
        catch (err) { setMsg(err instanceof Error ? err.message : "Not saved."); }
      }}
    >
      <label className="text-[13px]">Name<input name="name" defaultValue={client.name} className={field} required /></label>
      <label className="text-[13px]">Email<input name="email" type="email" defaultValue={client.email ?? ""} className={field} /></label>
      <label className="text-[13px]">Phone<input name="phone" defaultValue={client.phone ?? ""} className={field} /></label>
      <label className="text-[13px]">Tags (comma separated)<input name="tags" defaultValue={client.tags.join(", ")} className={field} /></label>
      <label className="text-[13px] sm:col-span-2">Goals<textarea name="goals" defaultValue={client.goals ?? ""} rows={2} className={field} /></label>
      <label className="text-[13px] sm:col-span-2">Medicines, supplements and herbs they take<textarea name="medications" defaultValue={client.medications ?? ""} rows={2} className={field} /></label>
      <div className="flex items-center gap-3 sm:col-span-2"><button className={btnGhost}>Save details</button>{msg && <span className="text-[13px] text-sepia">{msg}</span>}</div>
    </form>
  );
}

/** Ask the Apprentice for a draft; the result lands in an editable box. */
export function ApprenticeButton({ clientId, kind, input, onDraft, label }: { clientId: string; kind: "summary" | "ideas" | "message"; input: () => string; onDraft: (text: string, usedAi: boolean) => void; label: string }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const key = kind === "summary" ? "notes" : kind === "ideas" ? "focus" : "purpose";
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={busy}
        className={`${btnGhost} border-moss/60`}
        onClick={async () => {
          const v = input().trim();
          if (!v) { setMsg(kind === "summary" ? "Write your notes first." : kind === "ideas" ? "Type a focus first, such as sleep or digestion." : "Say what the message is for first."); return; }
          setBusy(true); setMsg("");
          try { const out = await call("/api/practitioner/apprentice", "POST", { kind, clientId, [key]: v }); onDraft(out.text, out.usedAi); }
          catch (e) { setMsg(e instanceof Error ? e.message : "The Apprentice couldn't help just now."); }
          finally { setBusy(false); }
        }}
      >
        <span aria-hidden>✦</span> {busy ? "The Apprentice is drafting…" : label}
      </button>
      {msg && <span className="text-[13px] text-copper-deep">{msg}</span>}
    </span>
  );
}

export function SessionComposer({ clientId }: { clientId: string }) {
  const router = useRouter();
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [msg, setMsg] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault(); setMsg("");
        const f = Object.fromEntries(new FormData(e.currentTarget));
        try { await call(`/api/practitioner/clients/${clientId}/sessions`, "POST", { ...f, notes, summary }); setNotes(""); setSummary(""); setMsg("Session saved."); router.refresh(); }
        catch (err) { setMsg(err instanceof Error ? err.message : "Not saved."); }
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-[13px]">Session date<input type="date" name="sessionDate" defaultValue={today} required className={field} /></label>
        <label className="text-[13px]">Follow-up date<input type="date" name="followUpDate" className={field} /></label>
      </div>
      <label className="block text-[13px]">Notes (what they told you, what you observed, tongue and pulse, what you agreed)
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={7} required className={`${field} anw-ruled`} />
      </label>
      <ApprenticeButton clientId={clientId} kind="summary" input={() => notes} onDraft={(t) => setSummary(t)} label="Draft a summary from my notes" />
      {summary !== "" && (
        <label className="block text-[13px]">Summary for the chart (edit freely)
          <textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={6} className={field} />
        </label>
      )}
      <div className="flex items-center gap-3"><button className={btnGold}>Save session</button>{msg && <span className="text-[13px] text-sepia">{msg}</span>}</div>
    </form>
  );
}

export function MessageComposer({ clientId, firstName }: { clientId: string; firstName: string }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [purpose, setPurpose] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-2">
        <label className="min-w-[14rem] flex-1 text-[13px]">What should the message say? (for the Apprentice)
          <input value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="e.g. check how the new tea is going" className={field} />
        </label>
        <ApprenticeButton clientId={clientId} kind="message" input={() => purpose} onDraft={(t) => setText(t)} label="Draft it" />
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} placeholder={`Write to ${firstName}…`} className={field} />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={btnGold}
          disabled={!text.trim()}
          onClick={async () => {
            setMsg("");
            try { await call(`/api/practitioner/clients/${clientId}/messages`, "POST", { body: text }); setText(""); setMsg(`Posted to ${firstName}'s portal.`); router.refresh(); }
            catch (e) { setMsg(e instanceof Error ? e.message : "Not posted."); }
          }}
        >
          Post to {firstName}&rsquo;s portal
        </button>
        {msg && <span className="text-[13px] text-sepia">{msg}</span>}
      </div>
    </div>
  );
}

export function SendIntake({ clientId, forms }: { clientId: string; forms: { value: string; label: string }[] }) {
  const router = useRouter();
  const [form, setForm] = useState(forms[0]?.value ?? "");
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select value={form} onChange={(e) => setForm(e.target.value)} className="border border-parchment-rule bg-parchment-paper px-2 py-2 text-[14px]">
        {forms.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
      </select>
      <button
        type="button"
        className={btnGold}
        onClick={async () => {
          setMsg("");
          try { const out = await call(`/api/practitioner/clients/${clientId}/intakes`, "POST", { form }); setLink(`${window.location.origin}${out.path}`); router.refresh(); }
          catch (e) { setMsg(e instanceof Error ? e.message : "Not sent."); }
        }}
      >
        Add to their portal
      </button>
      {link && <CopyLink url={link} />}
      {msg && <span className="text-[13px] text-copper-deep">{msg}</span>}
    </div>
  );
}
