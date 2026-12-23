// Authored lesson prose (written in Michelle's voice) that replaces the
// composer's generated teaching cards. One markdown file per course lives in
// ./authored, named <school-key>-<course number>-<slug>.md. The composer still
// supplies objectives, vocabulary and quiz questions; the authored file
// supplies module titles, lesson titles, the teaching prose and the reflection.

import * as fs from "fs";
import * as path from "path";

// Show each lesson's verification note (sources and [F] faculty checks) as an
// extra card. Keep false for students; set true for faculty review.
export const SHOW_FACULTY_NOTES = false;

const SCHOOL_KEYS: Record<string, string> = {
  "herbal-medicine": "herbal",
  "traditional-chinese-medicine": "tcm",
  "homeopathic-studies": "homeopathy",
  "functional-wellness": "functional",
  "practice-building": "practice",
  "wellness-entrepreneurship": "entrepreneurship",
};

// Herbal 101 is the approved pilot, written without module headings.
const DEFAULT_MODULE_TITLES: Record<string, string[]> = {
  "herbal-101": ["Foundations of Plant Medicine", "First Preparations"],
};

export type AuthoredLesson = {
  title: string;
  paragraphs: string[];
  verification: string;
  reflection: string;
};

export type AuthoredCourse = {
  file: string;
  moduleTitles: string[]; // two titles
  lessons: AuthoredLesson[]; // six lessons, in order
};

/** Strip markdown emphasis so text renders cleanly as plain paragraphs. */
export function plain(text: string): string {
  return text
    .replace(/\*\*\[ORELE:/g, "[ORELE:")
    .replace(/\*\*/g, "")
    .replace(/(^|\s)\*([^*\n]+)\*(?=[\s.,;:!?)]|$)/g, "$1$2")
    .replace(/`/g, "")
    .trim();
}

export function parseAuthoredMarkdown(md: string, file = ""): AuthoredCourse {
  const lines = md.split(/\r?\n/);
  const moduleTitles: string[] = [];
  const lessons: AuthoredLesson[] = [];
  let current: { title: string; body: string[]; verification: string[]; reflection: string } | null = null;
  let mode: "body" | "verification" | "none" = "none";

  const flush = () => {
    if (!current) return;
    const paragraphs = current.body
      .join("\n")
      .split(/\n\s*\n/)
      .map((p) => plain(p.replace(/\n/g, " ")))
      .filter((p) => p.length > 0 && p !== "---");
    lessons.push({
      title: plain(current.title),
      paragraphs,
      verification: plain(current.verification.join(" ")),
      reflection: plain(current.reflection),
    });
    current = null;
  };

  for (const line of lines) {
    if (/^## Faculty review checklist/.test(line) || /^## Changes from the draft/.test(line) || /^\*End of Course/.test(line)) {
      flush();
      break;
    }
    const mod = line.match(/^## Module \d+ · (.+)$/);
    if (mod) {
      flush();
      moduleTitles.push(plain(mod[1]));
      mode = "none";
      continue;
    }
    const les = line.match(/^## Lesson \d+ · (.+)$/);
    if (les) {
      flush();
      current = { title: les[1], body: [], verification: [], reflection: "" };
      mode = "body";
      continue;
    }
    if (!current) continue;
    if (/^\*\*Verification note/.test(line)) {
      mode = "verification";
      current.verification.push(line);
      continue;
    }
    const refl = line.match(/^\*\*Reflection:\*\*\s*(.*)$/);
    if (refl) {
      current.reflection = refl[1];
      mode = "none";
      continue;
    }
    if (line.trim() === "---") continue;
    if (mode === "body") current.body.push(line);
    else if (mode === "verification" && line.trim()) current.verification.push(line);
  }
  flush();
  return { file, moduleTitles, lessons };
}

/** Load the authored course for a school's course index (0-based), if any. */
export function loadAuthoredCourse(
  schoolSlug: string,
  courseIndex: number,
  dir: string = path.join(__dirname, "authored")
): AuthoredCourse | null {
  const key = SCHOOL_KEYS[schoolSlug];
  if (!key || !fs.existsSync(dir)) return null;
  const num = String(101 + courseIndex);
  const file = fs.readdirSync(dir).find((f) => f.startsWith(`${key}-${num}-`) && f.endsWith(".md"));
  if (!file) return null;
  const course = parseAuthoredMarkdown(fs.readFileSync(path.join(dir, file), "utf8"), file);
  if (course.lessons.length !== 6) {
    throw new Error(`${file}: expected 6 lessons, found ${course.lessons.length}`);
  }
  if (course.moduleTitles.length < 2) {
    course.moduleTitles = DEFAULT_MODULE_TITLES[`${key}-${num}`] ?? course.moduleTitles;
  }
  return course;
}

type Card = { type: string; [k: string]: unknown };

/**
 * Replace the composer's generated prose with the authored lesson.
 * Keeps the composer's objectives, inline quiz, vocabulary and final-quiz pool;
 * drops its generated quote, "deeper" and clinical cards.
 */
export function applyAuthoredLesson(composedJson: string, lesson: AuthoredLesson): string {
  const composed = JSON.parse(composedJson) as { cards: Card[] };
  const byType = (t: string) => composed.cards.find((c) => c.type === t);
  const paras = lesson.paragraphs;
  const n = paras.length;
  const a = Math.max(1, Math.round(n * 0.25));
  const b = Math.max(a + 1, Math.round(n * 0.62));
  const firstSentence = (paras[0].match(/^.*?[.!?](\s|$)/)?.[0] ?? paras[0]).trim();

  const cards: Card[] = [];
  const objectives = byType("objectives");
  if (objectives) cards.push(objectives);
  cards.push({ type: "hook", title: lesson.title, subtitle: firstSentence, body: paras.slice(0, a).join("\n\n") });
  cards.push({ type: "teaching", title: lesson.title, part: 1, body: paras.slice(a, b).join("\n\n") });
  const quiz = byType("quiz");
  if (quiz) cards.push(quiz);
  if (b < n) cards.push({ type: "teaching", title: `${lesson.title}, continued`, part: 2, body: paras.slice(b).join("\n\n") });
  const vocab = byType("vocabulary");
  if (vocab) cards.push(vocab);
  if (SHOW_FACULTY_NOTES && lesson.verification) {
    cards.push({ type: "deeper", title: "Sources and faculty checks (draft)", body: lesson.verification });
  }
  const reflection = byType("reflection");
  cards.push({
    type: "reflection",
    prompt: lesson.reflection || (reflection?.prompt as string) || "",
    quizQuestions: (reflection?.quizQuestions as unknown[]) ?? [],
  });
  return JSON.stringify({ cards });
}
