"use client";
// The protocol builder. Items come from the Academy library or are typed in.
// The practitioner sets every dose; sharing is refused until each herb and remedy has one.
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ApprenticeButton, btnGhost, btnGold } from "./actions";

type Item = { kind: "herb" | "remedy" | "food" | "lifestyle"; name: string; preparation?: string; dose?: string; timing?: string; duration?: string; notes?: string; sources?: string[] };
type Pick = { name: string; kind: string; lessons: number };
type Caution = { name: string; text: string; source: string };

const field = "w-full border border-parchment-rule bg-parchment-paper px-2.5 py-1.5 text-[14.5px] text-ink focus:border-copper-deep";
const KIND_LABEL: Record<Item["kind"], string> = { herb: "Herb", remedy: "Homeopathic remedy", food: "Food", lifestyle: "Lifestyle step" };

export default function ProtocolBuilder({
  protocol, clientId, clientName, picks, aiConsent,
}: {
  protocol: { id: string; title: string; intro: string | null; items: Item[]; status: string; reviewDate: string | null };
  clientId: string; clientName: string; picks: Pick[]; aiConsent: boolean;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(protocol.title);
  const [intro, setIntro] = useState(protocol.intro ?? "");
  const [items, setItems] = useState<Item[]>(protocol.items);
  const [review, setReview] = useState(protocol.reviewDate ?? "");
  const [status, setStatus] = useState(protocol.status);
  const [msg, setMsg] = useState("");
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState("");
  const [ideas, setIdeas] = useState("");
  const [safety, setSafety] = useState<{ flags: string[]; cautions: Caution[] } | null>(null);
  const [checking, setChecking] = useState(false);
  const first = clientName.split(" ")[0];

  const matches = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return picks.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 8);
  }, [query, picks]);

  const add = (item: Item) => { setItems((xs) => [...xs, item]); setQuery(""); setSafety(null); };
  const set = (i: number, patch: Partial<Item>) => setItems((xs) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const remove = (i: number) => { setItems((xs) => xs.filter((_, j) => j !== i)); setSafety(null); };
  const move = (i: number, d: -1 | 1) => setItems((xs) => { const ys = [...xs]; const j = i + d; if (j < 0 || j >= ys.length) return xs; [ys[i], ys[j]] = [ys[j], ys[i]]; return ys; });

  async function save(extra: Record<string, unknown> = {}) {
    setMsg("");
    const res = await fetch(`/api/practitioner/protocols/${protocol.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, intro, items, reviewDate: review, ...extra }) });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) { setMsg(out.error || "Not saved."); return false; }
    if (out.status) setStatus(out.status);
    setMsg(extra.share ? `Shared in ${first}'s portal.` : "Saved.");
    router.refresh();
    return true;
  }

  async function check() {
    setChecking(true);
    const res = await fetch("/api/practitioner/apprentice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "safety", clientId, names: items.filter((i) => i.kind !== "lifestyle").map((i) => i.name) }) });
    setSafety(res.ok ? await res.json() : { flags: ["The safety check couldn't run just now."], cautions: [] });
    setChecking(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="space-y-5">
        <div className="paper space-y-3 p-5">
          <label className="block text-[13px]">Title<input value={title} onChange={(e) => setTitle(e.target.value)} className={`${field} font-display text-[20px]`} /></label>
          <label className="block text-[13px]">A few words to {first} (shown at the top of their protocol)
            <textarea value={intro} onChange={(e) => setIntro(e.target.value)} rows={3} className={field} placeholder={`${first}, here is what we agreed today…`} />
          </label>
        </div>

        <ol className="space-y-3">
          {items.map((it, i) => (
            <li key={i} className="paper p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[.18em] text-copper-deep">{KIND_LABEL[it.kind]}</span>
                  <input value={it.name} onChange={(e) => set(i, { name: e.target.value })} className="border-b border-parchment-rule bg-transparent font-display text-[19px] focus:border-copper-deep" aria-label="Name" />
                </div>
                <div className="flex gap-1 text-[13px]">
                  <button type="button" onClick={() => move(i, -1)} className="px-2 text-sepia hover:text-ink" aria-label="Move up">↑</button>
                  <button type="button" onClick={() => move(i, 1)} className="px-2 text-sepia hover:text-ink" aria-label="Move down">↓</button>
                  <button type="button" onClick={() => remove(i)} className="px-2 text-copper-deep">Remove</button>
                </div>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {it.kind !== "lifestyle" && <label className="text-[12.5px]">Preparation<input value={it.preparation ?? ""} onChange={(e) => set(i, { preparation: e.target.value })} placeholder={it.kind === "remedy" ? "e.g. pillules" : "e.g. tea, tincture, in food"} className={field} /></label>}
                {(it.kind === "herb" || it.kind === "remedy") && (
                  <label className="text-[12.5px]">Dose <span className="text-copper-deep">(you set this)</span>
                    <input value={it.dose ?? ""} onChange={(e) => set(i, { dose: e.target.value })} placeholder={it.kind === "remedy" ? "potency and how often" : "amount and how often"} className={`${field} ${!it.dose ? "border-copper/60" : ""}`} />
                  </label>
                )}
                <label className="text-[12.5px]">When<input value={it.timing ?? ""} onChange={(e) => set(i, { timing: e.target.value })} placeholder="e.g. after supper" className={field} /></label>
                <label className="text-[12.5px]">For how long<input value={it.duration ?? ""} onChange={(e) => set(i, { duration: e.target.value })} placeholder="e.g. until we review" className={field} /></label>
                <label className="text-[12.5px] sm:col-span-2">Note to {first}<textarea value={it.notes ?? ""} onChange={(e) => set(i, { notes: e.target.value })} rows={2} className={field} /></label>
              </div>
              {!!it.sources?.length && <p className="mt-2 text-[12px] text-sepia">From the Academy library: {it.sources.join(" · ")}</p>}
            </li>
          ))}
        </ol>
        {!items.length && <p className="paper p-5 text-[15px] text-sepia">Nothing here yet. Add an herb, remedy, food or lifestyle step on the right.</p>}

        <div className="paper flex flex-wrap items-end gap-3 p-4">
          <label className="text-[13px]">Review with {first} on<input type="date" value={review} onChange={(e) => setReview(e.target.value)} className={field} /></label>
          <button type="button" className={btnGhost} onClick={() => save()}>Save draft</button>
          <button type="button" className={btnGold} onClick={() => save({ share: true })}>{status === "shared" ? "Update in their portal" : `Share in ${first}'s portal`}</button>
          <span className="font-mono text-[11px] uppercase tracking-[.18em] text-sepia">{status}</span>
          {msg && <span role="status" className="text-[13.5px] text-copper-deep">{msg}</span>}
        </div>
      </div>

      <aside className="space-y-5">
        <section className="paper p-4">
          <h2 className="font-display text-[19px]">Add from the library</h2>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search herbs, remedies, foods" className={`${field} mt-2`} />
          <ul className="mt-2 divide-y divide-parchment-rule">
            {matches.map((p) => (
              <li key={p.name}>
                <button type="button" onClick={() => add({ kind: p.kind as Item["kind"], name: p.name })} className="flex w-full items-center justify-between py-2 text-left text-[14.5px] hover:text-copper-deep">
                  <span>{p.name}</span><span className="text-[11.5px] text-sepia">{p.kind}, {p.lessons} lesson{p.lessons === 1 ? "" : "s"}</span>
                </button>
              </li>
            ))}
            {query && !matches.length && (
              <li className="py-2 text-[13.5px]">
                Not in the library list. <button type="button" className="text-copper-deep underline" onClick={() => add({ kind: "herb", name: query.trim() })}>Add &ldquo;{query.trim()}&rdquo; anyway</button>
              </li>
            )}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2 text-[13px]">
            <button type="button" className="underline" onClick={() => add({ kind: "food", name: "Food change" })}>+ Food</button>
            <button type="button" className="underline" onClick={() => add({ kind: "lifestyle", name: "Lifestyle step" })}>+ Lifestyle step</button>
          </div>
        </section>

        <section className="paper p-4">
          <h2 className="font-display text-[19px]">Safety check</h2>
          <p className="mt-1 text-[13px] text-sepia">Reads the Academy lessons for each item and {first}&rsquo;s intake: pregnancy, medicines, allergies.</p>
          <button type="button" className={`${btnGhost} mt-3`} onClick={check} disabled={checking || !items.length}>{checking ? "Checking…" : "Run safety check"}</button>
          {safety && (
            <div className="mt-3 space-y-3 text-[13.5px]">
              {safety.flags.map((f, i) => <p key={i} className="border-l-2 border-copper pl-3">{f}</p>)}
              {safety.cautions.map((c, i) => (
                <details key={i} className="border-l-2 border-gold-deep pl-3">
                  <summary className="cursor-pointer"><strong>{c.name}</strong>: caution in {c.source}</summary>
                  <p className="mt-1 leading-relaxed">{c.text}</p>
                </details>
              ))}
              {!safety.flags.length && !safety.cautions.length && <p>No cautions found in the library for these items. That isn&rsquo;t the same as safe: use your training.</p>}
            </div>
          )}
        </section>

        <section className="paper p-4">
          <h2 className="font-display text-[19px]"><span aria-hidden>✦</span> Ask the Apprentice</h2>
          <p className="mt-1 text-[13px] text-sepia">Ideas from the Academy library, with sources. It never sets doses and never sends anything.</p>
          {aiConsent ? (
            <>
              <input value={focus} onChange={(e) => setFocus(e.target.value)} placeholder="Focus, e.g. restless sleep" className={`${field} mt-2`} />
              <div className="mt-2"><ApprenticeButton clientId={clientId} kind="ideas" input={() => focus} onDraft={(t) => setIdeas(t)} label="Suggest ideas" /></div>
              {ideas && <pre className="mt-3 whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed">{ideas}</pre>}
            </>
          ) : (
            <p className="mt-2 text-[13.5px]">{first} hasn&rsquo;t agreed to assistant help on their intake, so the Apprentice won&rsquo;t read their chart.</p>
          )}
        </section>
      </aside>
    </div>
  );
}
