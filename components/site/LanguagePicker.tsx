"use client";
import { useEffect, useState } from "react";

/** Language choice (hinge 8). Stores the choice in a cookie read by the server. */
export default function LanguagePicker({ spanish }: { spanish: boolean }) {
  const [value, setValue] = useState("en");
  useEffect(() => { const m = document.cookie.match(/(?:^|; )anw-locale=([^;]+)/); if (m) setValue(m[1]); }, []);
  return (
    <label className="lang">
      <span className="sr">Language</span>
      <select aria-label="Language" value={value} onChange={(e) => { setValue(e.target.value); document.cookie = `anw-locale=${e.target.value}; path=/; max-age=31536000; samesite=lax`; location.reload(); }}>
        <option value="en">English</option>
        <option value="es" disabled={!spanish}>Español{spanish ? "" : " (later)"}</option>
      </select>
    </label>
  );
}
