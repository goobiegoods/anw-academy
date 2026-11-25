"use client";
import { useState } from "react";

export default function PortableDiploma({ id }: { id: string }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true); setMsg("");
    const r = await fetch("/api/credentials/portable", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentCertificationId: id }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setMsg(j.error || "That didn't work.");
    window.location.assign(j.url);
  }
  return (
    <div>
      <button type="button" className="btn btn--ghost btn--small" disabled={busy} onClick={go}>{busy ? "Preparing…" : "Download the portable diploma"}</button>
      <p className="faint" style={{ fontSize: ".92rem", marginTop: 6 }}>A signed copy other systems can check against the Academy&apos;s public key.</p>
      {msg ? <p role="alert" style={{ fontSize: ".95rem" }}>{msg}</p> : null}
    </div>
  );
}
