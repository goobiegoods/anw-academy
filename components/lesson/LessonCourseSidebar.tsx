"use client";

import Link from "next/link";
import { pad2 } from "@/components/anw/schools";

type LessonItem = {
  id: string;
  title: string;
  order: number;
  isCompleted: boolean;
  isCurrent: boolean;
  isLocked: boolean;
};

type ModuleGroup = {
  id: string;
  title: string;
  order: number;
  lessons: LessonItem[];
};

type Props = {
  courseSlug: string;
  courseTitle: string;
  /** Kept for API compatibility; the folder uses the paper palette. */
  color?: string;
  modules: ModuleGroup[];
  totalLessons: number;
  completedCount: number;
};

/**
 * The course folder: one tab per lesson letter. Returned letters carry a
 * tick, the open letter stands out of the folder, and later letters stay
 * sealed until the one before is complete.
 */
export default function LessonCourseSidebar({ courseSlug, courseTitle, modules, totalLessons, completedCount }: Props) {
  const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const numberOf = new Map<string, number>();
  modules.flatMap((m) => m.lessons).forEach((l, i) => numberOf.set(l.id, i + 1));

  return (
    <nav aria-label="Lessons in this course" className="flex h-full max-h-[inherit] flex-col">
      <div className="mb-4">
        <Link
          href={`/dashboard/courses/${courseSlug}`}
          className="inline-flex min-h-9 items-center font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep no-underline hover:text-ink"
        >
          ← Course folder
        </Link>
        <p className="m-0 mt-1 font-display text-[20px] leading-snug text-ink">{courseTitle}</p>
        <div className="mt-3 h-[3px] bg-parchment-rule/60" role="progressbar" aria-label="Course progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-copper" style={{ width: `${pct}%` }} />
        </div>
        <p className="m-0 mt-1.5 font-mono text-[11px] tracking-[0.08em] text-sepia">
          {completedCount} of {totalLessons} letters complete
        </p>
      </div>

      <div className="flex-1 overflow-y-auto pr-3">
        {modules.map((mod) => (
          <div key={mod.id} className="mb-4">
            <p className="m-0 mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-sepia">{mod.title}</p>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {mod.lessons.map((lesson) => {
                const label = `${pad2(numberOf.get(lesson.id) ?? 0)} · ${lesson.title}`;
                if (lesson.isLocked) {
                  return (
                    <li key={lesson.id}>
                      <span
                        className="flex min-h-11 items-center justify-between gap-2 border-l-4 border-parchment-rule bg-parchment-fold/70 px-3 py-2 font-mono text-[12px] text-sepia"
                        aria-label={`${lesson.title}, sealed`}
                      >
                        <span className="line-clamp-2">{label}</span>
                        <span className="flex-shrink-0 text-[10px] tracking-[0.1em]">SEALED</span>
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={lesson.id}>
                    <Link
                      href={`/dashboard/courses/${courseSlug}/lessons/${lesson.id}`}
                      aria-current={lesson.isCurrent ? "page" : undefined}
                      className={
                        lesson.isCurrent
                          ? "-mr-3 flex min-h-12 items-center justify-between gap-2 border-l-4 border-copper bg-parchment-paper px-3 py-2 font-mono text-[12px] font-medium text-ink no-underline shadow-[0_6px_16px_rgba(18,32,24,0.12)]"
                          : "flex min-h-11 items-center justify-between gap-2 border-l-4 border-moss bg-parchment-tab px-3 py-2 font-mono text-[12px] text-ink no-underline hover:bg-parchment-aged"
                      }
                    >
                      <span className="line-clamp-2">{label}</span>
                      <span className="flex-shrink-0 text-[10px] tracking-[0.1em] text-copper-deep">
                        {lesson.isCurrent ? "OPEN" : lesson.isCompleted ? <span aria-label="complete">✓</span> : ""}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="m-0 mt-2 font-mono text-[11.5px] leading-[1.7] text-sepia">
          The next letter is unsealed when you complete the one before it.
        </p>
      </div>
    </nav>
  );
}
