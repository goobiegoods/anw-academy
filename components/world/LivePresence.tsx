"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Person = { key: string; name: string; doing: string };

/**
 * Live presence (hinge 2), switched on with "presence.live". One Supabase
 * Realtime Presence channel per room; only a first name and what the student
 * is reading are shared, nothing is written to the database. If Realtime is
 * unreachable, the roster says so plainly.
 */
export default function LivePresence({ room, me }: { room: string; me: { name: string; doing: string } }) {
  const [people, setPeople] = useState<Person[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let channel: ReturnType<ReturnType<typeof createClient>["channel"]> | null = null;
    const sb = createClient();
    const timer = setTimeout(() => setFailed((f) => f || people === null), 8000);
    try {
      channel = sb.channel(`room:${room}`, { config: { presence: { key: crypto.randomUUID() } } });
      channel
        .on("presence", { event: "sync" }, () => {
          const state = channel!.presenceState<{ name: string; doing: string }>();
          setPeople(Object.entries(state).map(([key, v]) => ({ key, name: v[0]?.name ?? "A student", doing: v[0]?.doing ?? "" })));
        })
        .subscribe(async (status) => {
          if (status === "SUBSCRIBED") await channel!.track(me);
          if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") setFailed(true);
        });
    } catch {
      /* The timer below reports the failure. */
    }
    return () => { clearTimeout(timer); if (channel) sb.removeChannel(channel); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room]);

  if (failed && !people) return <p className="muted" style={{ fontSize: "1rem" }}>Live presence couldn&apos;t connect just now. The room is still open.</p>;
  if (!people) return <p className="faint" style={{ fontSize: "1rem" }}>Looking around the room…</p>;
  return (
    <ul className="roster">
      {people.map((p) => (
        <li key={p.key}><span className="av" style={{ background: "#3d5a4a" }} aria-hidden="true" /><span className="who">{p.name}<span className="doing">{p.doing}</span></span></li>
      ))}
      {people.length <= 1 ? <li><span className="who faint">Nobody else is here right now.</span></li> : null}
    </ul>
  );
}
