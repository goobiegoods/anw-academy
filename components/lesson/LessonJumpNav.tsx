"use client";

import { BookOpen, Files } from "lucide-react";
import { toRoman } from "@/components/anw/schools";

type Section = {
  id: string;
  label: string;
};

type Props = {
  sections: Section[];
  activeSection?: string;
  mode: "read" | "swipe";
  swipeSectionIdx: number;
  onModeChange: (m: "read" | "swipe") => void;
  onSectionClick: (idx: number, id: string) => void;
};

/** Contents of the letter, and a choice between one long read and page by page. */
export default function LessonJumpNav({ sections, activeSection, mode, swipeSectionIdx, onModeChange, onSectionClick }: Props) {
  const tab = (active: boolean) =>
    `flex min-h-11 flex-1 items-center justify-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
      active ? "bg-gold text-ink" : "text-parchment/75 hover:bg-parchment/5 hover:text-parchment"
    }`;
  const row = (active: boolean) =>
    `flex min-h-10 w-full items-center gap-3 px-2 text-left text-[13.5px] no-underline transition-colors ${
      active ? "bg-gold/15 text-parchment" : "text-parchment/75 hover:bg-parchment/5 hover:text-parchment"
    }`;

  return (
    <div className="flex flex-col gap-5 px-4 py-5">
      <div>
        <p className="m-0 mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">Reading</p>
        <div className="flex border border-gold/30" role="group" aria-label="Reading mode">
          <button onClick={() => onModeChange("read")} aria-pressed={mode === "read"} className={tab(mode === "read")}>
            <BookOpen size={13} aria-hidden="true" />
            Whole
          </button>
          <button onClick={() => onModeChange("swipe")} aria-pressed={mode === "swipe"} className={tab(mode === "swipe")}>
            <Files size={13} aria-hidden="true" />
            Pages
          </button>
        </div>
      </div>

      <div>
        <p className="m-0 mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">Contents</p>
        <ol className="m-0 flex list-none flex-col gap-0.5 p-0">
          {sections.map((section, i) => {
            const isActive = mode === "swipe" ? swipeSectionIdx === i : activeSection === section.id;
            const inner = (
              <>
                <span className="w-7 flex-shrink-0 font-display text-[15px] text-gold">{toRoman(i + 1)}</span>
                <span className="leading-tight">{section.label}</span>
              </>
            );
            return (
              <li key={section.id}>
                {mode === "read" ? (
                  <a href={`#${section.id}`} onClick={() => onSectionClick(i, section.id)} className={row(isActive)}>
                    {inner}
                  </a>
                ) : (
                  <button onClick={() => onSectionClick(i, section.id)} className={row(isActive)}>
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
