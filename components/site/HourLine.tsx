"use client";
import { useEffect, useState } from "react";

/** One quiet line that follows the light (dawn, day, dusk, night). */
export default function HourLine({ lines, className, style }: { lines: Record<string, string>; className?: string; style?: React.CSSProperties }) {
  const [tod, setTod] = useState<string | null>(null);
  useEffect(() => {
    setTod(document.documentElement.dataset.tod || "dusk");
    const on = (e: Event) => setTod((e as CustomEvent<string>).detail);
    document.addEventListener("anw:tod", on);
    return () => document.removeEventListener("anw:tod", on);
  }, []);
  if (!tod) return null;
  return <p className={className} style={style} aria-live="polite">{lines[tod] ?? lines.day}</p>;
}
