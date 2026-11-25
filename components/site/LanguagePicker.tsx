"use client";
import { useSyncExternalStore } from "react";

const readLocale = () => document.cookie.match(/(?:^|; )anw-locale=([^;]+)/)?.[1] ?? "en";
const noSubscribe = () => () => {};

/** Language choice (hinge 8). Stores the choice in a cookie read by the server. */
export default function LanguagePicker({ spanish }: { spanish: boolean }) {
  const value = useSyncExternalStore(noSubscribe, readLocale, () => "en");
  return (
    <label className="lang">
      <span className="sr">Language</span>
      <select aria-label="Language" value={value} onChange={(e) => { document.cookie = `anw-locale=${e.target.value}; path=/; max-age=31536000; samesite=lax`; location.reload(); }}>
        <option value="en">English</option>
        <option value="es" disabled={!spanish}>Español{spanish ? "" : " (later)"}</option>
      </select>
    </label>
  );
}
