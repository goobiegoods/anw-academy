"use client";

import React, { useState, useMemo, useCallback } from "react";
import { ChevronLeft, ChevronRight, Check, X, ArrowLeft } from "lucide-react";
import Link from "next/link";
import LessonCourseSidebar from "./LessonCourseSidebar";
import LessonJumpNav from "./LessonJumpNav";
import type {
  QuizQuestion,
  ObjectivesCard,
  HookCard,
  TeachingCard,
  QuizCard,
  QuoteCard,
  DeeperCard,
  VocabularyCard,
  ClinicalCard,
  ReflectionCard,
} from "@/lib/lesson-types";
import { useRouter } from "next/navigation";
import { correctIndex, selectFinalQuizQuestions } from "@/lib/lesson-types";
import CassettePlayer from "@/components/anw/CassettePlayer";
import { pad2, schoolPresentation, toRoman } from "@/components/anw/schools";

// ─── Types ───────────────────────────────────────────────────────────────────

type LessonModule = {
  id: string;
  title: string;
  order: number;
  lessons: {
    id: string;
    title: string;
    order: number;
    isCompleted: boolean;
    isCurrent: boolean;
    isLocked: boolean;
  }[];
};

type Props = {
  course: {
    id: string;
    title: string;
    slug: string;
    level: number;
    estimatedHours: number;
    wuValue: number;
    school: { name: string; slug: string; color: string; icon: string };
    modules: LessonModule[];
  };
  lesson: {
    id: string;
    title: string;
    wuValue: number;
    heroImageUrl: string | null;
    videoUrl?: string | null;
    content: import("@/lib/lesson-types").LessonContent;
  };
  userId: string | null;
  lessonIndex: number;
  totalLessons: number;
};

// ─── Section definitions ──────────────────────────────────────────────────────

const SECTION_DEFS = [
  { id: "overview", label: "The Letter", types: [] as string[], inNav: false },
  { id: "objectives", label: "Learning Objectives", types: ["objectives"], inNav: true },
  { id: "key-terms", label: "Key Terms", types: ["vocabulary"], inNav: true },
  { id: "core-concepts", label: "Core Concepts", types: ["hook", "teaching"], inNav: true },
  { id: "historical", label: "Historical Perspective", types: ["deeper"], inNav: true },
  { id: "insight", label: "Practitioner Insight", types: ["quote"], inNav: true },
  { id: "application", label: "Real-World Application", types: ["clinical"], inNav: true },
  { id: "takeaways", label: "Key Takeaways", types: ["quiz"], inNav: true },
  { id: "reflection", label: "Reflection & Examination", types: ["reflection"], inNav: true },
];

// Body copy for the letter: Garamond, set for long reading.
const BODY = "font-display text-[19px] leading-[1.7] text-ink mb-5 last:mb-0";

// ─── Pressed plate (lesson illustration) ─────────────────────────────────────

function LessonPlate({ heroImageUrl, title }: { heroImageUrl: string | null; title: string }) {
  if (!heroImageUrl) return null;
  return (
    <figure className="m-0 my-8 border border-parchment-rule bg-parchment-aged p-3 shadow-[0_10px_24px_rgba(18,32,24,0.08)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={heroImageUrl} alt={`Plate for ${title}`} className="h-[260px] w-full object-cover" />
      <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-sepia">Plate · {title}</figcaption>
    </figure>
  );
}

// ─── Section eyebrow ─────────────────────────────────────────────────────────

function SectionEyebrow({ number, label }: { number: number; label: string }) {
  return (
    <p className="m-0 mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-copper-deep">
      {toRoman(number)} · {label}
    </p>
  );
}

// ─── Inline quiz question ─────────────────────────────────────────────────────

function InlineQuestion({
  q,
  qIdx,
  answers,
  onAnswer,
}: {
  q: QuizQuestion;
  qIdx: number;
  answers: Map<number, number>;
  onAnswer: (qIdx: number, optIdx: number) => void;
}) {
  const selected = answers.get(qIdx);
  const revealed = selected !== undefined;
  const correct = correctIndex(q);

  return (
    <div className="mb-5 border border-parchment-rule bg-parchment-aged/60 p-5">
      <p className="m-0 mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sepia">Check your understanding</p>
      <p className="m-0 mb-4 font-display text-[20px] leading-snug text-ink">{q.q}</p>
      <div className="flex flex-col gap-2">
        {q.opts.map((opt, i) => {
          let cls =
            "w-full flex items-start gap-3 min-h-11 p-3 border text-left font-mono text-[14px] leading-snug transition-colors ";
          if (!revealed) cls += "border-parchment-rule bg-parchment-paper text-ink hover:border-ink cursor-pointer";
          else if (i === correct) cls += "border-moss-deep bg-moss/10 text-ink";
          else if (i === selected) cls += "border-copper bg-copper/10 text-ink";
          else cls += "border-parchment-rule text-sepia opacity-60";
          return (
            <button key={i} className={cls} disabled={revealed} onClick={() => onAnswer(qIdx, i)}>
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center border border-current text-[11px]">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{opt}</span>
              {revealed && i === correct && <Check size={15} className="mt-0.5 flex-shrink-0 text-moss-deep" />}
              {revealed && i === selected && i !== correct && <X size={15} className="mt-0.5 flex-shrink-0 text-copper-deep" />}
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className="mt-3 border-l-2 border-copper/60 bg-parchment-paper px-4 py-3">
          <p className="m-0 font-mono text-[13px] leading-[1.7] text-ink">
            <span className="text-copper-deep">{selected === correct ? "Correct. " : "Not quite. "}</span>
            {q.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Final quiz (the examination at the foot of the letter) ─────────────────

function FinalQuiz({
  questions,
  answers,
  onAnswer,
  onRetry,
  onComplete,
  passedNow,
}: {
  questions: QuizQuestion[];
  answers: Map<number, number>;
  onAnswer: (qIdx: number, optIdx: number) => void;
  onRetry: () => void;
  onComplete: () => void;
  passedNow: boolean;
}) {
  const allAnswered = questions.every((_, i) => answers.has(i));
  const allCorrect = questions.every((q, i) => answers.get(i) === correctIndex(q));

  return (
    <div>
      {questions.map((q, i) => (
        <InlineQuestion key={i} q={q} qIdx={i} answers={answers} onAnswer={onAnswer} />
      ))}
      {allAnswered && !passedNow && (
        <div className={`border p-6 text-center ${allCorrect ? "border-moss-deep/40 bg-moss/10" : "border-copper/40 bg-copper/10"}`}>
          {allCorrect ? (
            <>
              <p className="m-0 mb-1 font-display text-[24px] text-ink">Well done.</p>
              <p className="m-0 mb-5 font-mono text-[13px] text-sepia-deep">Every answer is correct. Record this lesson as complete.</p>
              <button
                onClick={onComplete}
                className="min-h-12 bg-ink px-7 font-mono text-[13px] uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-ink-lift"
              >
                Complete the lesson
              </button>
            </>
          ) : (
            <>
              <p className="m-0 mb-1 font-display text-[22px] text-ink">Not yet.</p>
              <p className="m-0 mb-5 font-mono text-[13px] text-sepia-deep">Read the letter again where you were unsure, then try once more.</p>
              <button
                onClick={onRetry}
                className="min-h-12 bg-copper-deep px-7 font-mono text-[13px] uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-copper"
              >
                Try again
              </button>
            </>
          )}
        </div>
      )}
      {passedNow && (
        <div className="bg-ink p-7 text-center text-parchment">
          <p className="m-0 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">Recorded</p>
          <p className="m-0 mt-2 font-display text-[28px]">This lesson is complete.</p>
          <p className="m-0 mt-2 text-[14px] text-parchment/75">Your Wellness Units have been entered in your record.</p>
        </div>
      )}
    </div>
  );
}

// ─── Section renderers ────────────────────────────────────────────────────────

function renderObjectives(card: ObjectivesCard) {
  return (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {card.items.map((item, i) => (
        <li key={i} className="flex items-baseline gap-4">
          <span className="w-6 flex-shrink-0 font-mono text-[12px] text-copper-deep">{pad2(i + 1)}</span>
          <span className="font-display text-[19px] leading-snug text-ink">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function renderVocabulary(card: VocabularyCard) {
  return (
    <dl className="m-0 border-y-[3px] border-double border-ink">
      {card.terms.map((term, i) => (
        <div key={i} className="grid gap-1 border-b border-dashed border-parchment-rule py-4 last:border-0 sm:grid-cols-[200px_1fr] sm:gap-6">
          <dt className="font-display text-[20px] italic text-ink">{term.name}</dt>
          <dd className="m-0 font-mono text-[13.5px] leading-[1.75] text-sepia-deep">{term.definition}</dd>
        </div>
      ))}
    </dl>
  );
}

function renderCoreConcepts(cards: (HookCard | TeachingCard)[]) {
  return (
    <div className="flex flex-col gap-10">
      {cards.map((card, i) => {
        if (card.type === "hook") {
          return (
            <div key={i}>
              <h3 className="m-0 mb-1 font-display text-[26px] font-normal text-ink">{card.title}</h3>
              {card.subtitle && (
                <p className="m-0 mb-5 font-display text-[19px] italic text-sepia">{card.subtitle}</p>
              )}
              <div>
                {card.body.split("\n\n").map((para, j) => (
                  <p key={j} className={BODY}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          );
        }
        if (card.type === "teaching") {
          return (
            <div key={i}>
              <h3 className="m-0 mb-5 font-display text-[26px] font-normal text-ink">{card.title}</h3>
              <div>
                {card.body.split("\n\n").map((para, j) => (
                  <p key={j} className={BODY}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

function renderDeeper(card: DeeperCard) {
  return (
    <div className="border border-parchment-rule bg-parchment-aged/60 p-6 sm:p-8">
      <h3 className="m-0 mb-5 font-display text-[24px] font-normal text-ink">{card.title}</h3>
      <div>
        {card.body.split("\n\n").map((para, i) => (
          <p key={i} className={BODY}>
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}

function renderPractitionerInsight(card: QuoteCard) {
  return (
    <div className="flex flex-col gap-6">
      <figure className="m-0 border-l-2 border-copper pl-6">
        <p className="m-0 mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-copper-deep">In their own words</p>
        <blockquote className="m-0 font-display text-[24px] italic leading-[1.45] text-ink">&ldquo;{card.quote}&rdquo;</blockquote>
        <figcaption className="mt-3 font-mono text-[13px] text-sepia">— {card.source}</figcaption>
      </figure>
      {card.context && (
        <div>
          {card.context.split("\n\n").map((para, i) => (
            <p key={i} className={BODY}>
              {para}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function renderClinical(card: ClinicalCard) {
  return (
    <div className="flex flex-col gap-6">
      <div className="border border-dashed border-ink/50 p-5">
        <p className="m-0 mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-copper-deep">Case on the desk</p>
        <p className="m-0 font-mono text-[14.5px] leading-[1.8] text-ink">{card.scenario}</p>
      </div>
      <div>
        {card.body.split("\n\n").map((para, i) => (
          <p key={i} className={BODY}>
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}

function renderTakeaways(
  card: QuizCard,
  inlineAnswers: Map<number, number>,
  handleInlineAnswer: (qIdx: number, optIdx: number) => void,
) {
  return (
    <div className="flex flex-col gap-5">
      {card.title && (
        <div className="border-l-2 border-moss-deep pl-5">
          <p className="m-0 mb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-moss-deep">Key takeaway</p>
          <p className="m-0 font-display text-[20px] leading-snug text-ink">{card.title}</p>
        </div>
      )}
      {card.questions.map((q, i) => (
        <InlineQuestion key={i} q={q} qIdx={i} answers={inlineAnswers} onAnswer={handleInlineAnswer} />
      ))}
    </div>
  );
}

// ─── Write-back card (right column) ──────────────────────────────────────────

function WriteBack({ prompt, lessonNo }: { prompt?: string; lessonNo: string }) {
  return (
    <div className="flex flex-col gap-4 border border-parchment-fold bg-parchment-paper p-6 shadow-[0_10px_24px_rgba(18,32,24,0.08)]">
      <p className="m-0 font-mono text-[11px] uppercase tracking-[0.2em] text-copper-deep">Lesson {lessonNo} · Write back</p>
      {prompt ? (
        <p className="m-0 font-display text-[17px] leading-[1.45] text-ink">{prompt}</p>
      ) : (
        <p className="m-0 font-display text-[19px] leading-[1.4] text-ink">
          When you have read the letter, put what you learned into your own words.
        </p>
      )}
      <p className="m-0 font-mono text-[12px] leading-[1.7] text-sepia-deep">
        Written work for this course is posted to your mentor from Letters &amp; Coursework.
      </p>
      <Link
        href="/dashboard/assignments"
        className="flex min-h-12 items-center justify-center bg-ink font-mono text-[12px] uppercase tracking-[0.16em] text-parchment no-underline transition-colors hover:bg-ink-lift hover:text-parchment"
      >
        Write to my mentor
      </Link>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function LessonPageLayout({ course, lesson, userId, lessonIndex, totalLessons }: Props) {
  const [mode, setMode] = useState<"read" | "swipe">("read");
  const [swipeIdx, setSwipeIdx] = useState(0);
  const [mobileScreen, setMobileScreen] = useState<"entry" | "content">("entry");
  const [inlineAnswers, setInlineAnswers] = useState<Map<number, number>>(new Map());
  const [attempt, setAttempt] = useState(0);
  const [completionError, setCompletionError] = useState("");
  const [completionPending, setCompletionPending] = useState(false);
  const router = useRouter();
  const [finalAnswers, setFinalAnswers] = useState<Map<number, number>>(new Map());
  const [passedNow, setPassedNow] = useState(false);

  const cards = lesson.content.cards;

  const sections = useMemo(() => {
    return SECTION_DEFS.filter((def) => {
      if (def.id === "overview") return true;
      return cards.some((c) => def.types.includes(c.type));
    });
  }, [cards]);

  // Nav sections exclude overview
  const navSections = useMemo(() => sections.filter((s) => s.inNav), [sections]);

  const reflection = cards.find((c): c is ReflectionCard => c.type === "reflection");
  const finalPool = selectFinalQuizQuestions(reflection?.quizQuestions || [], attempt);
  const retryFinal = useCallback(() => {
    setAttempt((value) => value + 1);
    setFinalAnswers(new Map());
    setCompletionError("");
  }, []);
  const handleComplete = useCallback(async () => {
    if (!userId || completionPending) return;
    setCompletionPending(true);
    setCompletionError("");
    try {
      const response = await fetch("/api/lessons/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId: lesson.id,
          attempt,
          answers: Object.fromEntries(finalAnswers),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.completed) throw new Error(result.error || "Review your answers and try again.");
      setPassedNow(true);
      router.refresh();
    } catch (error) {
      setCompletionError(error instanceof Error ? error.message : "Could not record this lesson.");
    } finally {
      setCompletionPending(false);
    }
  }, [lesson.id, userId, attempt, finalAnswers, completionPending, router]);

  const handleInlineAnswer = useCallback((qIdx: number, optIdx: number) => {
    setInlineAnswers((prev) => {
      const m = new Map(prev);
      m.set(qIdx, optIdx);
      return m;
    });
  }, []);

  const handleFinalAnswer = useCallback((qIdx: number, optIdx: number) => {
    setFinalAnswers((prev) => {
      const m = new Map(prev);
      m.set(qIdx, optIdx);
      return m;
    });
  }, []);

  const allLessons = course.modules.flatMap((m) => m.lessons);
  const completedCount = allLessons.filter((l) => l.isCompleted).length;
  const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const objCard = cards.find((c) => c.type === "objectives") as ObjectivesCard | undefined;
  const hookCard = cards.find((c) => c.type === "hook") as HookCard | undefined;
  const lessonNo = pad2(lessonIndex + 1);
  const school = schoolPresentation(course.school.slug);
  const schoolShort = school.shortName || course.school.name.replace(/^School of /, "");

  function getSectionNum(section: (typeof SECTION_DEFS)[number]) {
    return navSections.findIndex((s) => s.id === section.id) + 1;
  }

  // ── Section content renderer ───────────────────────────────────────────────

  function renderSectionContent(section: (typeof SECTION_DEFS)[number]) {
    if (section.id === "overview") {
      return (
        <div>
          <div className="flex flex-wrap justify-between gap-3 border-b-[3px] border-double border-ink pb-[18px] font-mono text-[12px] uppercase tracking-[0.14em] text-sepia">
            <span>Lesson Letter No. {lessonNo}</span>
            <span>
              {school.catalogue !== "—" ? `Course ${school.catalogue} · ` : ""}
              {schoolShort}
            </span>
            <span>
              {lessonIndex + 1} of {totalLessons}
            </span>
          </div>
          <h1 className="m-0 mt-7 font-display text-[clamp(34px,3.4vw,48px)] font-normal leading-[1.04] text-ink">
            {lesson.title}
          </h1>
          <p className="m-0 mt-2 font-display text-[20px] italic text-sepia">
            {hookCard?.subtitle || course.title}
          </p>
          <p className="m-0 mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-sepia">
            {course.title} · Level {toRoman(course.level)} · {lesson.wuValue} WU
          </p>

          <CassettePlayer
            key={lesson.videoUrl ?? "none"}
            className="my-8"
            url={lesson.videoUrl}
            label={`Lecture ${lessonNo} · Full recording`}
            title={lesson.videoUrl ? "The lecture, in full" : "The lecture for this lesson"}
            note="Listening supports your study. The lesson is recorded as complete when you pass the short examination at the end of this letter."
          />

          <LessonPlate heroImageUrl={lesson.heroImageUrl} title={lesson.title} />

          <div className="flex flex-wrap gap-8">
            <div className="min-w-0 flex-[3_1_380px]">
              <p className="m-0 font-mono text-[15px] leading-[1.95] text-ink">Dear Student,</p>
              <p className="m-0 mt-4 font-mono text-[15px] leading-[1.95] text-ink">
                Read this letter slowly, and listen to the lecture when you can give it your full attention. At the end
                you will find a few questions. Answer them when you are ready; there is no hurry.
              </p>
            </div>
            <aside
              aria-label="Notes in the margin"
              className="flex min-w-0 flex-[1_1_200px] flex-col gap-4 border-l border-copper/50 pl-5"
            >
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">Your mentor&rsquo;s notes</p>
              <p className="m-0 font-mono text-[12.5px] leading-[1.7] text-sepia">
                Notes in this margin appear when your mentor returns your written work.
              </p>
            </aside>
          </div>
        </div>
      );
    }

    const sectionCards = cards.filter((c) => section.types.includes(c.type));
    const num = getSectionNum(section);

    return (
      <div>
        <SectionEyebrow number={num} label={section.label} />
        <h2 className="m-0 mb-7 border-b border-parchment-rule pb-3 font-display text-[32px] font-normal leading-tight text-ink">
          {section.label}
        </h2>
        {section.id === "objectives" && renderObjectives(sectionCards[0] as ObjectivesCard)}
        {section.id === "key-terms" && renderVocabulary(sectionCards[0] as VocabularyCard)}
        {section.id === "core-concepts" && renderCoreConcepts(sectionCards as (HookCard | TeachingCard)[])}
        {section.id === "historical" && renderDeeper(sectionCards[0] as DeeperCard)}
        {section.id === "insight" && renderPractitionerInsight(sectionCards[0] as QuoteCard)}
        {section.id === "application" && renderClinical(sectionCards[0] as ClinicalCard)}
        {section.id === "takeaways" && renderTakeaways(sectionCards[0] as QuizCard, inlineAnswers, handleInlineAnswer)}
        {section.id === "reflection" && (
          <div className="flex flex-col gap-6">
            <div className="border border-parchment-rule bg-parchment-aged/60 p-5">
              <p className="m-0 mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-copper-deep">To reflect on</p>
              <p className="m-0 font-display text-[19px] italic leading-relaxed text-ink">
                {(sectionCards[0] as ReflectionCard).prompt}
              </p>
            </div>
            <p role="status" className="m-0 font-mono text-[13px] text-copper-deep">
              {completionError}
            </p>
            {completionPending && (
              <p role="status" className="m-0 font-mono text-[13px] text-sepia">
                Recording your examination…
              </p>
            )}
            {finalPool.length > 0 && (
              <FinalQuiz
                questions={finalPool}
                answers={finalAnswers}
                onAnswer={handleFinalAnswer}
                onRetry={retryFinal}
                onComplete={handleComplete}
                passedNow={passedNow}
              />
            )}
          </div>
        )}
      </div>
    );
  }

  // ── Desktop read mode ──────────────────────────────────────────────────────

  const readContent = (
    <div className="flex flex-col gap-16">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-8">
          {renderSectionContent(section)}
        </section>
      ))}
      <div className="border-t border-dashed border-parchment-rule pt-6 text-right">
        <p className="m-0 font-script text-[34px] leading-none text-ink">The Faculty</p>
        <p className="m-0 mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-sepia">
          Academy of Natural Wellness · {course.school.name}
        </p>
      </div>
    </div>
  );

  // ── Desktop page-by-page mode ──────────────────────────────────────────────

  const swipeContent = (
    <div>
      <div className="mb-6">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-sepia">
          <span>{sections[swipeIdx]?.label}</span>
          <span>
            Page {swipeIdx + 1} of {sections.length}
          </span>
        </div>
        <div className="h-[3px] bg-parchment-rule/50">
          <div className="h-full bg-copper transition-all duration-300" style={{ width: `${((swipeIdx + 1) / sections.length) * 100}%` }} />
        </div>
      </div>
      <div className="min-h-[400px]">{sections[swipeIdx] && renderSectionContent(sections[swipeIdx])}</div>
      <div className="mt-8 flex items-center justify-between border-t border-parchment-rule pt-6">
        <button
          onClick={() => setSwipeIdx((i) => Math.max(0, i - 1))}
          disabled={swipeIdx === 0}
          className="flex min-h-11 items-center gap-2 border border-ink px-4 font-mono text-[12px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft size={16} /> Previous page
        </button>
        {swipeIdx < sections.length - 1 ? (
          <button
            onClick={() => setSwipeIdx((i) => Math.min(sections.length - 1, i + 1))}
            className="flex min-h-11 items-center gap-2 bg-ink px-5 font-mono text-[12px] uppercase tracking-[0.14em] text-parchment transition-colors hover:bg-ink-lift"
          >
            Next page <ChevronRight size={16} />
          </button>
        ) : (
          <button
            disabled={passedNow}
            className="min-h-11 bg-ink px-5 font-mono text-[12px] uppercase tracking-[0.14em] text-parchment disabled:cursor-not-allowed disabled:opacity-60"
          >
            {passedNow ? "Completed ✓" : "Finish the letter"}
          </button>
        )}
      </div>
    </div>
  );

  // ── Mobile entry screen ────────────────────────────────────────────────────

  const mobileEntry = (
    <div className="flex-1 overflow-y-auto">
      <div className="flex items-center gap-3 border-b border-parchment-rule px-5 py-3">
        <Link href={`/dashboard/courses/${course.slug}`} aria-label="Back to the course" className="flex h-11 w-11 items-center justify-center text-ink">
          <ArrowLeft size={20} />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="m-0 truncate font-mono text-[11px] uppercase tracking-[0.14em] text-sepia">
            {schoolShort} · Level {toRoman(course.level)}
          </p>
          <div className="mt-1.5 h-[3px] bg-parchment-rule/50">
            <div className="h-full bg-copper" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
      <div className="px-5 pb-4 pt-6">
        <p className="m-0 border-b-[3px] border-double border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-sepia">
          Lesson Letter No. {lessonNo}
        </p>
        <h1 className="m-0 mt-5 font-display text-[34px] font-normal leading-[1.05] text-ink">{lesson.title}</h1>
        <p className="m-0 mt-2 font-display text-[18px] italic text-sepia">{hookCard?.subtitle || course.title}</p>
      </div>
      <div className="px-5">
        <CassettePlayer
          key={`m-${lesson.videoUrl ?? "none"}`}
          url={lesson.videoUrl}
          label={`Lecture ${lessonNo}`}
          title={lesson.videoUrl ? "The lecture, in full" : "The lecture for this lesson"}
        />
      </div>
      {objCard && (
        <div className="mx-5 my-6 border border-parchment-rule bg-parchment-aged/60 p-4">
          <p className="m-0 mb-3 font-mono text-[12px] uppercase tracking-[0.14em] text-ink">In this letter ·</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {objCard.items.map((item, i) => (
              <li key={i} className="flex items-baseline gap-2.5 font-mono text-[13px] leading-snug text-sepia-deep">
                <span className="text-copper-deep">{pad2(i + 1)}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="px-5 pb-8">
        <button
          onClick={() => {
            setSwipeIdx(0);
            setMobileScreen("content");
          }}
          className="min-h-[52px] w-full bg-ink font-mono text-[13px] uppercase tracking-[0.16em] text-parchment"
        >
          Open the letter
        </button>
      </div>
    </div>
  );

  // ── Mobile content screen ──────────────────────────────────────────────────

  const mobileContent = (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex flex-shrink-0 items-center gap-3 border-b border-parchment-rule px-3 py-2">
        <button onClick={() => setMobileScreen("entry")} aria-label="Back to the lesson cover" className="flex h-11 w-11 flex-shrink-0 items-center justify-center text-ink">
          <ArrowLeft size={20} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="m-0 truncate font-mono text-[11px] uppercase tracking-[0.12em] text-sepia">{sections[swipeIdx]?.label}</p>
          <div className="mt-1 h-[3px] bg-parchment-rule/50">
            <div className="h-full bg-copper transition-all" style={{ width: `${((swipeIdx + 1) / sections.length) * 100}%` }} />
          </div>
        </div>
        <span className="flex-shrink-0 font-mono text-[11px] text-sepia">
          {swipeIdx + 1}/{sections.length}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-6">{sections[swipeIdx] && renderSectionContent(sections[swipeIdx])}</div>
      <div
        className="flex flex-shrink-0 items-center justify-between border-t border-parchment-rule px-5 py-3"
        style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
      >
        <button
          onClick={() => setSwipeIdx((i) => Math.max(0, i - 1))}
          disabled={swipeIdx === 0}
          className="flex min-h-11 items-center gap-2 border border-ink px-4 font-mono text-[12px] uppercase tracking-[0.12em] text-ink disabled:opacity-30"
        >
          <ChevronLeft size={16} /> Back
        </button>
        {swipeIdx < sections.length - 1 ? (
          <button
            onClick={() => setSwipeIdx((i) => i + 1)}
            className="flex min-h-11 items-center gap-2 bg-ink px-5 font-mono text-[12px] uppercase tracking-[0.12em] text-parchment"
          >
            Next <ChevronRight size={16} />
          </button>
        ) : (
          <button disabled={passedNow} className="min-h-11 bg-ink px-5 font-mono text-[12px] uppercase tracking-[0.12em] text-parchment disabled:opacity-60">
            {passedNow ? "Completed ✓" : "Finish"}
          </button>
        )}
      </div>
    </div>
  );

  const navSwipeIdx = swipeIdx > 0 ? swipeIdx - 1 : -1;

  return (
    <>
      {/* ── MOBILE: full-screen letter (covers the study rail) ── */}
      <div className="anw-paper fixed inset-0 z-40 flex flex-col lg:hidden">
        {mobileScreen === "entry" ? mobileEntry : mobileContent}
      </div>

      {/* ── DESKTOP: folder tabs · the letter · write back ── */}
      <div className="anw-desk hidden min-h-screen gap-7 px-7 py-10 lg:flex">
        <aside className="sticky top-10 w-60 flex-shrink-0 self-start" style={{ maxHeight: "calc(100vh - 80px)" }}>
          <LessonCourseSidebar
            courseSlug={course.slug}
            courseTitle={course.title}
            color={course.school.color}
            modules={course.modules}
            totalLessons={allLessons.length}
            completedCount={completedCount}
          />
        </aside>

        <article
          id="letter"
          className="anw-paper relative min-w-0 flex-1 border border-parchment-fold px-[clamp(28px,4vw,64px)] py-[clamp(28px,4vw,56px)] shadow-letter"
        >
          {mode === "read" ? readContent : swipeContent}
        </article>

        <aside className="sticky top-10 flex w-72 flex-shrink-0 flex-col gap-5 self-start overflow-y-auto" style={{ maxHeight: "calc(100vh - 80px)" }}>
          <WriteBack prompt={reflection?.prompt} lessonNo={lessonNo} />
          <div className="bg-ink p-1 text-parchment">
            <LessonJumpNav
              sections={navSections.map((s) => ({ id: s.id, label: s.label }))}
              mode={mode}
              swipeSectionIdx={navSwipeIdx}
              onModeChange={(m) => {
                setMode(m);
                if (m === "swipe") setSwipeIdx(0);
              }}
              onSectionClick={(idx) => {
                if (mode === "swipe") setSwipeIdx(idx + 1);
              }}
            />
          </div>
        </aside>
      </div>
    </>
  );
}
