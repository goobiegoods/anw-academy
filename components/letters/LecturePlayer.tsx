"use client";
import { useEffect, useRef, useState } from "react";

export type LectureSource =
  | { kind: "file"; src: string }
  | { kind: "embed"; src: string }
  | { kind: "live"; streamSrc: string | null; startsAt: string }
  | { kind: "none" };

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * One player for every lecture (hinge 7): a recorded file (position saved),
 * an embedded recording, a live lecture (shown from its start time), or the
 * honest "recording to follow".
 */
export default function LecturePlayer({ lectureId, title, meta, source, resumeAt = 0, durationSec }: { lectureId: string | null; title: string; meta: string; source: LectureSource; resumeAt?: number; durationSec?: number | null }) {
  const video = useRef<HTMLVideoElement>(null);
  const [pos, setPos] = useState(resumeAt);
  const [dur, setDur] = useState(durationSec ?? 0);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  const lastSaved = useRef(resumeAt);

  useEffect(() => {
    const v = video.current;
    if (!v || source.kind !== "file") return;
    const onMeta = () => { setDur(v.duration || 0); if (resumeAt && resumeAt < v.duration - 5) v.currentTime = resumeAt; };
    const onTime = () => {
      setPos(v.currentTime);
      if (lectureId && Math.abs(v.currentTime - lastSaved.current) >= 15) {
        lastSaved.current = v.currentTime;
        fetch("/api/lectures/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lectureId, positionSec: Math.floor(v.currentTime), durationSec: Math.floor(v.duration || 0) }) }).catch(() => {});
      }
    };
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("play", () => setPlaying(true));
    v.addEventListener("pause", () => setPlaying(false));
    return () => { v.removeEventListener("loadedmetadata", onMeta); v.removeEventListener("timeupdate", onTime); };
  }, [lectureId, resumeAt, source.kind]);

  const live = source.kind === "live";
  const startsAt = live ? new Date(source.startsAt) : null;
  const isOn = live && startsAt! <= new Date();
  const pct = dur ? Math.min(100, (pos / dur) * 100) : 0;

  return (
    <section aria-label="Lecture player">
      <div className="player">
        <button className="play" type="button" disabled={source.kind === "none" || (live && !isOn)} aria-label={playing ? "Pause the lecture" : "Play the lecture"}
          onClick={() => {
            if (source.kind === "file") { const v = video.current!; setOpen(true); if (v.paused) v.play(); else v.pause(); }
            else setOpen(!open);
          }}>{playing ? "❚❚" : "▶"}</button>
        <div>
          <div className="meta">{meta}</div>
          <div className="title">{title}</div>
          <div className="bar" role="progressbar" aria-label="Position in the lecture" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}><i style={{ width: `${pct}%` }} /><b style={{ left: `${pct}%` }} /></div>
        </div>
        <div className="row" style={{ gap: 14 }}>
          <span className="reels" aria-hidden="true"><span className="reel" /><span className="reel" /></span>
          <span className="time">
            {source.kind === "none" ? "Recording to follow" : live ? (isOn ? "Live now" : `Begins ${startsAt!.toLocaleString("en-GB", { weekday: "short", hour: "numeric", minute: "2-digit" })}`) : dur ? `${fmt(pos)} / ${fmt(dur)}` : pos ? fmt(pos) : "Ready"}
          </span>
        </div>
      </div>
      {source.kind === "file" ? (
        <video ref={video} src={source.src} preload="metadata" controls style={{ width: "100%", display: open ? "block" : "none", marginTop: -20, marginBottom: 30, background: "#000" }} />
      ) : null}
      {(source.kind === "embed" || (live && isOn && source.streamSrc)) && open ? (
        <div style={{ position: "relative", paddingTop: "56.25%", marginTop: -20, marginBottom: 30 }}>
          <iframe src={source.kind === "embed" ? source.src : (source as { streamSrc: string }).streamSrc} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />
        </div>
      ) : null}
    </section>
  );
}
