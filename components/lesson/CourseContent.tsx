"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type LessonSummary = {
  id: string;
  title: string;
  order: number;
  wuValue: number;
};

type CourseContentProps = {
  course: {
    id: string;
    slug: string;
    title: string;
    description: string;
    level: number;
    estimatedHours: number;
    wuValue: number;
    school: { name: string; color: string; slug: string };
    modules: {
      id: string;
      title: string;
      order: number;
      lessons: LessonSummary[];
    }[];
    discussions: { id: string; title: string; moduleId: string | null }[];
    exams: { id: string; title: string; type: string; wuValue: number }[];
  };
  completedLessonIds: string[];
  /** Not enrolled: show the course of study, but no lesson links (they would only bounce back). */
  enrolled?: boolean;
  /** Letter 1, open free before enrolment (switch arrival.freeFirstLetter). */
  freeLessonId?: string | null;
  taughtBy?: {
    name: string;
    title: string;
    slug: string;
    photoUrl: string | null;
  } | null;
};

export default function CourseContent({ course, completedLessonIds, taughtBy, enrolled = true, freeLessonId = null }: CourseContentProps) {
  const [completed] = useState(new Set(completedLessonIds));

  const orderedLessons = useMemo(
    () => course.modules.flatMap((m) => m.lessons),
    [course.modules]
  );

  const isUnlocked = (lessonId: string) => {
    if (!enrolled) return lessonId === freeLessonId;
    const idx = orderedLessons.findIndex((l) => l.id === lessonId);
    return orderedLessons.slice(0, idx).every((l) => completed.has(l.id));
  };

  const completedCount = orderedLessons.filter((l) => completed.has(l.id)).length;
  const pct = orderedLessons.length
    ? Math.round((completedCount / orderedLessons.length) * 100)
    : 0;

  return (
    <div className="space-y-8">
      {/* Course header */}
      <div
        className="px-8 py-10 text-white"
        style={{ background: `radial-gradient(ellipse 60% 90% at 85% 0%, rgba(217,181,101,0.16), transparent 70%), linear-gradient(160deg, #1A2C21, #0F1B14)`, border: "1px solid rgba(217,181,101,0.3)" }}
      >
        <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-white/60 mb-2">
          {course.school.name} · Academic Level {course.level}
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-medium leading-tight">
          {course.title}
        </h1>
        <p className="text-[13px] text-white/75 max-w-2xl mt-3" style={{ lineHeight: 1.8 }}>
          {course.description}
        </p>
        <div className="flex flex-wrap items-center gap-6 mt-6">
          <div>
            <p className="font-display text-2xl font-medium">{pct}%</p>
            <p className="text-[9px] uppercase tracking-[0.18em] text-white/60">Academic Progress</p>
          </div>
          <div>
            <p className="font-display text-2xl font-medium">
              {completedCount}/{orderedLessons.length}
            </p>
            <p className="text-[9px] uppercase tracking-[0.18em] text-white/60">Lessons</p>
          </div>
          <div>
            <p className="font-display text-2xl font-medium">{course.wuValue}</p>
            <p className="text-[9px] uppercase tracking-[0.18em] text-white/60">WU Available</p>
          </div>
          <div>
            <p className="font-display text-2xl font-medium">{course.estimatedHours}h</p>
            <p className="text-[9px] uppercase tracking-[0.18em] text-white/60">Academic Hours</p>
          </div>
        </div>
        <div className="mt-5 h-1.5 rounded-full bg-parchment/10 overflow-hidden max-w-md">
          <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Taught By */}
      {taughtBy && (
        <Link href={`/faculty/${taughtBy.slug}`}>
          <div className="bg-night-raised border border-gold/20 px-6 py-4 flex items-center gap-4 transition-all">
            {taughtBy.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={taughtBy.photoUrl}
                alt={taughtBy.name}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                style={{ border: "2px solid #D4A94A" }}
              />
            ) : (
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "#1C3327", border: "2px solid #D4A94A" }}
              >
                <span className="font-display font-medium text-[14px]" style={{ color: "#D4A94A" }}>
                  {taughtBy.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2)}
                </span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-gold mb-0.5">
                Taught By
              </p>
              <p className="font-display font-medium text-[15px] text-parchment leading-snug">
                {taughtBy.name}
              </p>
              <p className="text-[12px] text-parchment/75 italic">{taughtBy.title}</p>
            </div>
            <span className="text-[12px] font-semibold text-gold flex-shrink-0">
              View Profile →
            </span>
          </div>
        </Link>
      )}

      {/* Modules */}
      {course.modules.map((module, mi) => {
        const moduleDiscussion = course.discussions.find((d) => d.moduleId === module.id);
        return (
          <div key={module.id} className="bg-night-raised border border-gold/20 overflow-hidden">
            <div className="px-7 py-5 border-b border-gold/20 bg-night-raised">
              <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-gold mb-1">
                Module {mi + 1}
              </p>
              <h2 className="font-display text-lg font-medium text-parchment">{module.title}</h2>
            </div>
            <ul>
              {module.lessons.map((lesson, li) => {
                const done = completed.has(lesson.id);
                const unlocked = isUnlocked(lesson.id);
                const isCurrent =
                  !done &&
                  unlocked &&
                  orderedLessons.find((l) => !completed.has(l.id))?.id === lesson.id;

                const inner = (
                  <>
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[12px] font-bold"
                      style={{
                        backgroundColor: done ? "#D9B565" : unlocked ? "rgba(217,181,101,0.12)" : "rgba(247,242,228,0.05)",
                        color: done ? "#0B1510" : unlocked ? "#D9B565" : "rgba(247,242,228,0.5)",
                      }}
                    >
                      {done ? "✓" : li + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span
                        className={`block text-[14px] font-medium leading-snug ${
                          unlocked ? "text-parchment" : "text-parchment/60"
                        }`}
                      >
                        {lesson.title}
                      </span>
                      <span className="block text-[11px] text-parchment/60 mt-0.5">
                        {done
                          ? "Completed — review anytime"
                          : unlocked
                          ? `10 cards · ${lesson.wuValue} WU on completion`
                          : !enrolled
                          ? li === 0 && mi === 0 ? "Opens the moment you're enrolled" : "Opens in order, one letter at a time"
                          : "Prerequisite Required — complete the previous lesson"}
                      </span>
                    </span>
                    {!unlocked && <span className="font-mono text-[10px] tracking-[0.14em] text-parchment/50">{enrolled ? "SEALED" : "ON ENROLMENT"}</span>}
                    {unlocked && !done && (
                      <span
                        className="text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap"
                        style={{ color: "#D9B565" }}
                      >
                        {!enrolled ? "Read free →" : isCurrent ? "Continue →" : "Open →"}
                      </span>
                    )}
                  </>
                );

                return (
                  <li key={lesson.id} className="border-b border-gold/20 last:border-b-0">
                    {unlocked ? (
                      <Link
                        href={`/dashboard/courses/${course.slug}/lessons/${lesson.id}`}
                        className="w-full flex items-center gap-4 px-7 py-4 min-h-[56px] text-left hover:bg-night-raised transition-colors"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className="w-full flex items-center gap-4 px-7 py-4 min-h-[56px] cursor-not-allowed">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
              {moduleDiscussion && (
                <li className="border-t border-gold/20">
                  <Link
                    href={`/dashboard/discussions/${moduleDiscussion.id}`}
                    className="flex items-center gap-4 px-7 py-4 min-h-[56px] hover:bg-night-raised transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-gold/15 text-gold flex items-center justify-center flex-shrink-0 text-sm">
                      💬
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[14px] font-medium text-parchment leading-snug">
                        Module Discussion
                      </span>
                      <span className="block text-[11px] text-parchment/60 mt-0.5">
                        Original post (2 WU) + peer reply (1 WU) — required before the next module
                      </span>
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold">
                      Join →
                    </span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        );
      })}

      {/* Exams */}
      {course.exams.length > 0 && (
        <div className="bg-night-raised border border-gold/20 overflow-hidden">
          <div className="px-7 py-5 border-b border-gold/20 bg-night-raised">
            <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-gold mb-1">
              Assessments
            </p>
            <h2 className="font-display text-lg font-medium text-parchment">Course Examinations</h2>
          </div>
          <ul>
            {course.exams.map((exam) => (
              <li key={exam.id} className="border-b border-gold/20 last:border-b-0">
                <Link
                  href={`/dashboard/exams/${exam.id}`}
                  className="flex items-center gap-4 px-7 py-4 min-h-[56px] hover:bg-night-raised transition-colors"
                >
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ backgroundColor: "rgba(217,181,101,0.12)" }}
                  >
                    ✦
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[14px] font-medium text-parchment leading-snug">
                      {exam.title}
                    </span>
                    <span className="block text-[11px] text-parchment/60 mt-0.5">
                      {exam.type === "midterm"
                        ? "20 questions · 60 minutes · 75% to pass"
                        : "40 questions · 90 minutes · 80% to pass"}{" "}
                      · {exam.wuValue} WU
                    </span>
                  </span>
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.1em]"
                    style={{ color: "#D9B565" }}
                  >
                    Begin →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
