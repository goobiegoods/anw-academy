// Turns an authored lesson (prose written in Michelle's voice) into the card
// structure the lesson viewer renders. Shared by the seed and the app, so the
// authored text shows even on a database seeded before it existed.

// Show each lesson's verification note (sources and [F] faculty checks) as an
// extra card. Keep false for students; set true for faculty review.
export const SHOW_FACULTY_NOTES = false;

export type AuthoredLesson = {
  title: string;
  paragraphs: string[];
  verification: string;
  reflection: string;
};

type Card = { type: string; [k: string]: unknown };

/**
 * Replace the composer's generated prose with the authored lesson.
 * Keeps the composer's objectives, inline quiz, vocabulary and final-quiz pool;
 * drops its generated quote, "deeper" and clinical cards.
 */
export function applyAuthoredLesson(composedJson: string, lesson: AuthoredLesson): string {
  let composed: { cards: Card[] } = { cards: [] };
  try {
    const parsed = JSON.parse(composedJson);
    if (parsed && Array.isArray(parsed.cards)) composed = parsed;
  } catch {
    // no composed cards; build from the authored lesson alone
  }
  const byType = (t: string) => composed.cards.find((c) => c.type === t);
  const paras = lesson.paragraphs;
  const n = paras.length;
  const a = Math.max(1, Math.round(n * 0.25));
  const b = Math.max(a + 1, Math.round(n * 0.62));
  const firstSentence = (paras[0]?.match(/^.*?[.!?](\s|$)/)?.[0] ?? paras[0] ?? "").trim();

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
