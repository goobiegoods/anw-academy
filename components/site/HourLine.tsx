"use client";
import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => { document.addEventListener("anw:tod", cb); return () => document.removeEventListener("anw:tod", cb); };
const read = () => document.documentElement.dataset.tod || "dusk";

/** One quiet line that follows the light (dawn, day, dusk, night). Not rendered on the server, where the hour is unknown. */
export default function HourLine({ lines, className, style }: { lines: Record<string, string>; className?: string; style?: React.CSSProperties }) {
  const tod = useSyncExternalStore(subscribe, read, () => null);
  if (!tod) return null;
  return <p className={className} style={style} aria-live="polite">{lines[tod] ?? lines.day}</p>;
}
