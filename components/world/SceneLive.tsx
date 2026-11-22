"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The only client code a scene needs (~2 KB): pause offscreen, centre a panning
 * scene, announce place selection (window event "anw:place"), and open the
 * Reading Room discovery. The SVG itself is server-rendered markup.
 */
export default function SceneLive({
  svg,
  className,
  style,
  pan,
  discovery,
}: {
  svg: string;
  className?: string;
  style?: React.CSSProperties;
  pan?: number;
  discovery?: { note: string; signed: string; where: string };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [, force] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-paused", !e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a.place, a.seat-yours, a.discovery") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.classList.contains("discovery")) { e.preventDefault(); dialog.current?.showModal(); return; }
      if (a.classList.contains("place")) {
        e.preventDefault();
        const key = a.dataset.place!;
        el.querySelectorAll(".place").forEach((p) => p.classList.toggle("is-active", (p as HTMLElement).dataset.place === key));
        window.dispatchEvent(new CustomEvent("anw:place", { detail: key }));
      }
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === " " && (e.target as Element).closest?.("a.place")) { e.preventDefault(); (e.target as HTMLElement).click(); } };
    const onSelect = (e: Event) => {
      const key = (e as CustomEvent<string>).detail;
      el.querySelectorAll(".place").forEach((p) => p.classList.toggle("is-active", (p as HTMLElement).dataset.place === key));
    };
    el.addEventListener("click", onClick);
    el.addEventListener("keydown", onKey);
    window.addEventListener("anw:select-place", onSelect);
    if (pan && wrap.current) { const w = wrap.current; requestAnimationFrame(() => { w.scrollLeft = (w.scrollWidth - w.clientWidth) / 2; }); }
    force(1);
    return () => { io.disconnect(); el.removeEventListener("click", onClick); el.removeEventListener("keydown", onKey); window.removeEventListener("anw:select-place", onSelect); };
  }, [pan]);

  const inner = <div ref={ref} className={className} style={{ ...(pan ? ({ "--pan-min": `${pan}px` } as React.CSSProperties) : null), ...style }} dangerouslySetInnerHTML={{ __html: svg }} />;
  return (
    <>
      {pan ? <div ref={wrap} className="scene-pan" style={{ overflowX: "auto", scrollbarWidth: "none" }}>{inner}</div> : inner}
      {discovery ? (
        <dialog ref={dialog} className="paper" aria-label="A note in a book" style={{ maxWidth: 420, border: 0, padding: "34px 34px 26px", transform: "rotate(-1deg)" }}>
          <div className="typed faint">{discovery.where}</div>
          <p style={{ fontSize: "1.6rem", lineHeight: 1.35, margin: "18px 0 8px", fontStyle: "italic", color: "#5b4a36" }}>{discovery.note}</p>
          <p style={{ textAlign: "right", fontStyle: "italic", color: "#5b4a36", margin: 0 }}>{discovery.signed}</p>
          <form method="dialog" style={{ marginTop: 22 }}><button className="btn btn--ink btn--small" type="submit">Put it back</button></form>
        </dialog>
      ) : null}
    </>
  );
}
