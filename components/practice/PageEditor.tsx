"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CopyLink, btnGhost, btnGold } from "./actions";

type Service = { name: string; length?: string; price?: string; blurb?: string };
const field = "w-full border border-parchment-rule bg-parchment-paper px-3 py-2 text-[15px] text-ink focus:border-copper-deep";

export default function PageEditor({ initial, themes }: {
  initial: { slug: string; theme: string; headline: string; about: string; services: Service[]; published: boolean; enquiries: boolean };
  themes: { key: string; label: string; bg: string; accent: string; band: string }[];
}) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [msg, setMsg] = useState("");
  const [link, setLink] = useState(initial.published ? `/with/${initial.slug}` : "");
  const set = (p: Partial<typeof v>) => setV((x) => ({ ...x, ...p }));
  const setS = (i: number, p: Partial<Service>) => set({ services: v.services.map((s, j) => (j === i ? { ...s, ...p } : s)) });
  async function save(published: boolean) {
    setMsg("");
    const res = await fetch("/api/practitioner/page", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, published }) });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) { setMsg(out.error || "Not saved."); return; }
    set({ published });
    setLink(published ? out.path : "");
    setMsg(published ? "Your page is open to visitors." : "Saved. Visitors can't see it yet.");
    router.refresh();
  }
  return (
    <div className="space-y-5">
      <section className="paper space-y-3 p-5">
        <label className="block text-[13px]">Web address
          <span className="mt-1 flex items-center gap-1 font-mono text-[14px]"><span className="text-sepia">/with/</span><input value={v.slug} onChange={(e) => set({ slug: e.target.value })} className={field} /></span>
        </label>
        <fieldset>
          <legend className="text-[13px]">Look</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {themes.map((t) => (
              <button key={t.key} type="button" onClick={() => set({ theme: t.key })} className={`border p-3 text-left text-[13.5px] ${v.theme === t.key ? "border-copper-deep outline outline-2 outline-copper-deep/30" : "border-parchment-rule"}`}>
                <span className="mb-2 flex h-10 overflow-hidden"><span className="flex-1" style={{ background: t.band }} /><span className="flex-1" style={{ background: t.bg }} /><span className="w-4" style={{ background: t.accent }} /></span>
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block text-[13px]">Headline<input value={v.headline} onChange={(e) => set({ headline: e.target.value })} placeholder="Herbal care for tired, busy people in Bath" className={field} /></label>
        <label className="block text-[13px]">About you (your training, how you work, who you help)<textarea value={v.about} onChange={(e) => set({ about: e.target.value })} rows={6} className={field} /></label>
      </section>
      <section className="paper space-y-3 p-5">
        <h2 className="font-display text-[20px]">What you offer</h2>
        {v.services.map((s, i) => (
          <div key={i} className="grid gap-2 border-l-2 border-parchment-rule pl-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
            <input value={s.name} onChange={(e) => setS(i, { name: e.target.value })} placeholder="First consultation" className={field} aria-label="Name" />
            <input value={s.length ?? ""} onChange={(e) => setS(i, { length: e.target.value })} placeholder="75 minutes" className={field} aria-label="Length" />
            <input value={s.price ?? ""} onChange={(e) => setS(i, { price: e.target.value })} placeholder="Your price" className={field} aria-label="Price" />
            <button type="button" onClick={() => set({ services: v.services.filter((_, j) => j !== i) })} className="text-[13px] text-copper-deep">Remove</button>
            <input value={s.blurb ?? ""} onChange={(e) => setS(i, { blurb: e.target.value })} placeholder="One line on what happens" className={`${field} sm:col-span-4`} aria-label="Description" />
          </div>
        ))}
        <button type="button" className={btnGhost} onClick={() => set({ services: [...v.services, { name: "" }] })}>+ Add an offer</button>
        <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" checked={v.enquiries} onChange={(e) => set({ enquiries: e.target.checked })} /> Show an enquiry form. Enquiries land on your client board as new enquiries.</label>
      </section>
      <div className="paper flex flex-wrap items-center gap-3 p-4">
        <button type="button" className={btnGhost} onClick={() => save(false)}>{v.published ? "Close to visitors" : "Save without opening"}</button>
        <button type="button" className={btnGold} onClick={() => save(true)}>{v.published ? "Save changes" : "Open my page"}</button>
        {link && <CopyLink url={typeof window === "undefined" ? link : `${window.location.origin}${link}`} />}
        {msg && <span role="status" className="text-[13.5px] text-copper-deep">{msg}</span>}
      </div>
    </div>
  );
}
