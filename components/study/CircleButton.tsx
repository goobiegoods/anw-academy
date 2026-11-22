"use client";
import { useState } from "react";

export default function CircleButton({ circleId, member, full }: { circleId: string; member: boolean; full: boolean }) {
  const [m, setM] = useState(member);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true);
    setMsg("");
    const r = await fetch("/api/circles", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ circleId, action: m ? "leave" : "join" }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setMsg(j.error || "That didn't work.");
    setM(j.member);
    setMsg(j.member ? "You're in. The meetings are on your calendar." : "You've left the circle.");
  }
  return (
    <div>
      <button type="button" className={`btn ${m ? "btn--ghost" : "btn--gold"} btn--small`} disabled={busy || (!m && full)} onClick={go}>
        {m ? "Leave the circle" : full ? "Full" : "Join"}
      </button>
      {msg ? <p role="status" className="faint" style={{ fontSize: ".95rem", marginTop: 8 }}>{msg}</p> : null}
    </div>
  );
}
