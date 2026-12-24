"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type School = { slug: string; name: string; courses: { slug: string; title: string; level: number; lessons: string[] }[] };
type Item = { href: string; label: string; kind: string; hint?: string };

const PAGES: Item[] = [
  { href: "/", label: "Home", kind: "Page" },
  { href: "/schools", label: "The Schools", kind: "Page", hint: "The prospectus" },
  { href: "/first-letter", label: "Read the first lesson", kind: "Page" },
  { href: "/garden", label: "The Garden", kind: "Page", hint: "Walk the physic garden" },
  { href: "/garden/herbarium", label: "The Herbarium", kind: "Page", hint: "Every herb in the garden, as a list" },
  { href: "/garden/grounds", label: "The Grounds", kind: "Page", hint: "Map of the schools and the Reading Room" },
  { href: "/cafe", label: "The Café", kind: "Page", hint: "Herbs learned as drinks" },
  { href: "/cafe/blend", label: "The blending table", kind: "Page", hint: "Make a blend and read its cautions" },
  { href: "/admissions", label: "Apply for admission", kind: "Page" },
  { href: "/faculty", label: "Faculty", kind: "Page" },
  { href: "/academic-calendar", label: "Academic calendar", kind: "Page" },
  { href: "/verify", label: "The Register", kind: "Page", hint: "Look up a diploma" },
  { href: "/practitioner-network", label: "Practitioners", kind: "Page" },
  { href: "/about", label: "About the Academy", kind: "Page" },
  { href: "/login", label: "Sign in", kind: "Page" },
];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** A quiet search for the whole Academy: press ⌘K, Ctrl K or / anywhere. */
export default function CommandPalette({ schools }: { schools: School[] }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const all = useMemo<Item[]>(() => [
    ...PAGES,
    ...schools.map((s) => ({ href: `/schools/${s.slug}`, label: s.name, kind: "School", hint: `${s.courses.length} courses` })),
    ...schools.flatMap((s) => s.courses.map((c) => ({ href: `/schools/${s.slug}#${c.slug}`, label: c.title, kind: "Course", hint: `${s.name.replace(/^School of /, "")} · Level ${c.level}` }))),
    ...schools.flatMap((s) => s.courses.flatMap((c) => c.lessons.map((l) => ({ href: `/schools/${s.slug}#${c.slug}`, label: l, kind: "Lesson", hint: c.title })))),
  ], [schools]);

  const results = useMemo(() => {
    const t = norm(q.trim());
    if (!t) return all.filter((i) => i.kind === "Page" || i.kind === "School").slice(0, 9);
    const words = t.split(/\s+/);
    return all
      .map((i) => { const hay = norm(`${i.label} ${i.hint ?? ""}`); const lab = norm(i.label);
        if (!words.every((w) => hay.includes(w))) return null;
        return { i, score: (lab.startsWith(t) ? 0 : lab.includes(t) ? 1 : 2) + (i.kind === "Course" ? 0.5 : i.kind === "Lesson" ? 0.8 : 0) }; })
      .filter((x): x is { i: Item; score: number } => !!x)
      .sort((a, b) => a.score - b.score)
      .slice(0, 12)
      .map((x) => x.i);
  }, [q, all]);

  useEffect(() => {
    const open = () => { const d = ref.current; if (!d || d.open) return; setQ(""); setSel(0); d.showModal(); requestAnimationFrame(() => input.current?.focus()); };
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); ref.current?.open ? ref.current.close() : open(); }
      else if (e.key === "/" && !typing) { e.preventDefault(); open(); }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("anw:search", open);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("anw:search", open); };
  }, []);

  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => { ref.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" }); }, [sel]);

  const go = (it?: Item) => { if (!it) return; ref.current?.close(); router.push(it.href); };

  return (
    <dialog ref={ref} className="cmdk" aria-label="Search the Academy" onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
      <div className="cmdk-box">
        <div className="cmdk-field">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search schools, courses, lessons and pages" aria-label="Search" role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-activedescendant={results[sel] ? `cmdk-${sel}` : undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              else if (e.key === "Enter") { e.preventDefault(); go(results[sel]); }
            }} />
          <kbd>esc</kbd>
        </div>
        <ul id="cmdk-list" role="listbox" className="cmdk-list">
          {results.length ? results.map((it, i) => (
            <li key={it.href + i} id={`cmdk-${i}`} data-i={i} role="option" aria-selected={i === sel} onMouseMove={() => setSel(i)} onClick={() => go(it)}>
              <span className="k">{it.kind}</span><span className="l">{it.label}</span>{it.hint ? <span className="h">{it.hint}</span> : null}<span className="ret" aria-hidden="true">↵</span>
            </li>
          )) : <li className="cmdk-empty">Nothing by that name yet.</li>}
        </ul>
        <div className="cmdk-foot"><span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span><kbd>/</kbd> or <KeyHint /> from anywhere</span></div>
      </div>
    </dialog>
  );
}

/** ⌘K on a Mac, Ctrl K everywhere else. */
export function KeyHint() {
  const [mac, setMac] = useState(true);
  useEffect(() => { setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)); }, []);
  return <kbd>{mac ? "⌘K" : "Ctrl K"}</kbd>;
}
