"use client";

import { useState } from "react";
import { teachingVideo } from "@/lib/teaching-video";
import { cn } from "@/lib/utils";

function Reels({ spinning }: { spinning: boolean }) {
  return (
    <svg width="84" height="40" viewBox="0 0 84 40" aria-hidden="true" className="flex-none">
      <rect x="1" y="1" width="82" height="38" rx="19" fill="none" stroke="#D9B565" strokeOpacity="0.6" />
      {[22, 62].map((cx) => (
        <g key={cx} className={cn("anw-reel", !spinning && "anw-reel-paused")}>
          <circle cx={cx} cy="20" r="11" fill="#F7F2E4" />
          <circle cx={cx} cy="20" r="4" fill="#122018" />
          <path
            d={`M${cx} 11v4M${cx} 25v4M${cx - 9} 20h4M${cx + 5} 20h4`}
            stroke="#122018"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * The lecture player, drawn as a cassette deck: a gold play button, two
 * reels that turn while the lecture plays, and a typed label. The recording
 * itself (MP4/WebM file, or a YouTube/Vimeo embed vetted by teachingVideo)
 * opens beneath the deck. With no recording yet, the deck says so plainly.
 */
export default function CassettePlayer({
  url,
  label,
  title,
  note,
  tone = "ink",
  className,
}: {
  url?: string | null;
  /** Typed label, e.g. "LECTURE 04 · SIDE A". */
  label: string;
  /** Garamond title, e.g. "Full lecture, recorded unedited". */
  title: string;
  /** Small line beneath the deck. */
  note?: React.ReactNode;
  tone?: "ink" | "night";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const source = url ? teachingVideo(url) : null;
  const available = Boolean(source);

  return (
    <section
      aria-label={`Lecture recording: ${title}`}
      className={cn(
        "text-parchment",
        tone === "ink" ? "bg-ink" : "border border-gold/35 bg-night-raised",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-5 px-5 py-[18px]">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          disabled={!available}
          aria-expanded={available ? open : undefined}
          aria-label={
            available ? (open ? "Close the lecture" : `Play the lecture: ${title}`) : "Recording not yet available"
          }
          className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:bg-parchment/20 disabled:text-parchment/60"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" />
              <rect x="14" y="5" width="4" height="14" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <Reels spinning={open} />
        <div className="min-w-0 flex-[1_1_200px]">
          <p className="m-0 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">{label}</p>
          <p className="m-0 mt-1 font-display text-[20px] leading-snug">{title}</p>
        </div>
        <span className="font-mono text-[12px] tracking-[0.08em] text-parchment/75">
          {available ? (open ? "Playing" : "Ready") : "Recording to follow"}
        </span>
      </div>
      {open && source && (
        <div className="aspect-video bg-night-deep">
          {source.kind === "file" ? (
            <video
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full"
              src={source.src}
              aria-label={title}
            >
              Your browser does not support this recording.
            </video>
          ) : (
            <iframe
              className="h-full w-full"
              src={source.src}
              title={`Lecture: ${title}`}
              allow="fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
      )}
      {note && <p className="m-0 border-t border-parchment/10 px-5 py-3 text-[12px] text-parchment/70">{note}</p>}
    </section>
  );
}
