/**
 * The ANW lesson standard, as shared logic (server and browser).
 * Format "anw-lesson/1": see design/benchmark/ANW-LESSON-ARCHITECTURE.md.
 */

export const ANW_FORMAT = "anw-lesson/1";
export const PART_IDS = ["letter", "objectives", "lecture", "archives", "laboratory", "seminar", "notebook", "examination"] as const;
export type PartId = (typeof PART_IDS)[number];
export const PROGRESS_PARTS: PartId[] = ["letter", "objectives", "lecture", "archives", "laboratory", "seminar", "examination"];

export type PoolQuestion = { id: string; kind: string; q: string; src?: string; type?: "order"; o: string[]; w: string };
export type ExamSpec = { pool: PoolQuestion[]; slots: string[][]; objectives: Record<string, number[]> };
export type Exercise = { n: number; title: string; lede: string; cats: string[]; items: { s: string; a: number; w: string }[] };

/** The whole lesson document as stored in Lesson.content. */
export type AnwLessonDoc = {
  format: typeof ANW_FORMAT;
  meta: { courseLabel: string; lessonNo: string; school: string; title: string; subtitle: string; plateCaption?: string; plate?: { title: string; latinName: string; artKey: string } };
  assets: Record<string, string>;
  sections: Record<Exclude<PartId, never>, string>;
  data: {
    SECTIONS: { id: PartId; title: string; noProgress?: boolean }[];
    EXERCISES: Record<string, Exercise>;
    MINW: number; PASS: number; NQ: number;
    [k: string]: unknown;
  };
  exam: ExamSpec;
};
/** What the browser receives: no exam pool. */
export type AnwClientDoc = Omit<AnwLessonDoc, "exam">;

/** The student's working state (LessonStudy.state). */
export type StudyState = {
  reached?: Record<string, boolean>;
  seen?: Record<string, boolean>;
  docs?: string[];
  plate?: number[];
  lab?: Record<string, { deck?: number[]; i?: number; ans?: Record<string, number>; best?: number; rounds?: number; counted?: boolean }>;
  sem?: { picks: number[][]; checked: boolean };
  case2?: number | null;
  reflect?: Record<string, string>;
  notes?: { id: string; sec: string; quote?: string; text: string; at: number }[];
  bookmarks?: { sec: string; at: number }[];
  ui?: Record<string, unknown>;
  [k: string]: unknown;
};

export const words = (t?: string | null) => ((t || "").trim() ? t!.trim().split(/\s+/).length : 0);

export type Standing = { examPassed: boolean; writtenSent: boolean };

/** Per-lesson completion settings (data.REQUIRE); the defaults are Lesson II's. */
export type RequireSettings = { keyDoc: { id: string; label: string }; minDocs: number; plateNotes: number; reflectionMin: number };
export function requirementSettings(doc: Pick<AnwLessonDoc, "data">): RequireSettings {
  const r = (doc.data as { REQUIRE?: Partial<RequireSettings> }).REQUIRE ?? {};
  return {
    keyDoc: r.keyDoc ?? { id: "footnote", label: "Open Hahnemann's 1790 footnote" },
    minDocs: r.minDocs ?? 3,
    plateNotes: r.plateNotes ?? 5,
    reflectionMin: r.reflectionMin ?? 25,
  };
}

/** Requirements per part: [label, met]. Same rules in the browser and on the server. */
export function requirements(doc: Pick<AnwLessonDoc, "data">, s: StudyState, st: Standing): Record<string, [string, boolean][]> {
  const ex = doc.data.EXERCISES;
  const deckDone = (k: string) => !!s.lab?.[k]?.rounds;
  const docs = s.docs ?? [];
  const plate = s.plate ?? [];
  const refl = words(s.reflect?.lecture);
  const R = requirementSettings(doc);
  return {
    letter: [["Read to the end", !!s.reached?.letter]],
    objectives: [["Read to the end", !!s.reached?.objectives]],
    lecture: [["Read to the end", !!s.reached?.lecture], [`Write your reflection, ${R.reflectionMin} words or more (${Math.min(refl, R.reflectionMin)} so far)`, refl >= R.reflectionMin]],
    archives: [[R.keyDoc.label, docs.includes(R.keyDoc.id)], [`Open at least ${R.minDocs} documents (${Math.min(docs.length, R.minDocs)} of ${R.minDocs})`, docs.length >= R.minDocs]],
    laboratory: [...(R.plateNotes ? [[`Read all ${R.plateNotes} plate annotations (${plate.length} of ${R.plateNotes})`, plate.length >= R.plateNotes] as [string, boolean]] : []), ...Object.keys(ex).map((k) => [`Finish a round of “${ex[k].title}”`, deckDone(k)] as [string, boolean])],
    seminar: [["Case 1: check your matches", !!s.sem?.checked], ["Case 2: answer the question", s.case2 !== null && s.case2 !== undefined]],
    examination: [[`Pass the paper (${doc.data.PASS} of ${doc.data.NQ})`, st.examPassed], [`Send your written answer to your mentor (${doc.data.MINW}+ words)`, st.writtenSent]],
  };
}
export function studied(doc: Pick<AnwLessonDoc, "data">, s: StudyState, st: Standing, id: string) {
  const r = requirements(doc, s, st)[id];
  return !!r && r.every((x) => x[1]);
}
export function allStudied(doc: Pick<AnwLessonDoc, "data">, s: StudyState, st: Standing) {
  return PROGRESS_PARTS.every((id) => studied(doc, s, st, id));
}

/* ---------- examination (server use) ---------- */
function shuffle<T>(a: T[], rnd: () => number = Math.random): T[] {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export type Draw = { id: string; perm: number[] }[];

/** One question per slot; every paper covers every objective; correct answers balanced across A–D. */
export function drawPaper(exam: ExamSpec, rnd: () => number = Math.random): Draw {
  const allObjectives = [...new Set(Object.values(exam.objectives).flat())];
  let picked: string[] = [];
  for (let t = 0; t < 200; t++) {
    picked = exam.slots.map((g) => g[Math.floor(rnd() * g.length)]);
    const cov = new Set(picked.flatMap((id) => exam.objectives[id] ?? []));
    if (allObjectives.every((o) => cov.has(o))) break;
  }
  const ids = shuffle(picked, rnd);
  const isOrder = (id: string) => exam.pool.find((p) => p.id === id)?.type === "order";
  const nmc = ids.filter((id) => !isOrder(id)).length;
  const slots = shuffle(Array.from({ length: nmc }, (_, i) => i % 4), rnd);
  let k = 0;
  return ids.map((id) => {
    const p = exam.pool.find((x) => x.id === id)!;
    if (p.type === "order") {
      let perm: number[];
      do { perm = shuffle(p.o.map((_, i) => i), rnd); } while (perm.every((v, i) => v === i));
      return { id, perm };
    }
    const pos = slots[k++], wrong = shuffle([1, 2, 3], rnd), perm: number[] = [];
    let w = 0;
    for (let i = 0; i < 4; i++) perm.push(i === pos ? 0 : wrong[w++]);
    return { id, perm };
  });
}

/** The paper as shown to the student: options in display order, no key. */
export function paperForStudent(exam: ExamSpec, draw: Draw) {
  return draw.map(({ id, perm }) => {
    const p = exam.pool.find((x) => x.id === id)!;
    return { id, kind: p.kind, q: p.q, src: p.src ?? null, type: p.type === "order" ? "order" : "mc", options: perm.map((i) => p.o[i]) };
  });
}

/**
 * Mark a paper. answers: question id -> index in display order.
 * order: question id -> display indices in the student's chosen order.
 */
export function markPaper(exam: ExamSpec, draw: Draw, answers: Record<string, number>, order: Record<string, number[]>) {
  const results = draw.map(({ id, perm }) => {
    const p = exam.pool.find((x) => x.id === id)!;
    if (p.type === "order") {
      const disp = Array.isArray(order[id]) && order[id].length === perm.length ? order[id] : perm.map((_, i) => i);
      const chosen = disp.map((d) => perm[d]);
      const ok = chosen.every((v, i) => v === i);
      return { id, kind: p.kind, q: p.q, src: p.src ?? null, ok, your: chosen.map((i) => p.o[i]).join(" → "), correct: p.o.join(" → "), why: p.w };
    }
    const a = answers[id];
    const orig = typeof a === "number" && a >= 0 && a < perm.length ? perm[a] : undefined;
    return { id, kind: p.kind, q: p.q, src: p.src ?? null, ok: orig === 0, your: orig === undefined ? "Not answered" : p.o[orig], correct: p.o[0], why: p.w };
  });
  return { results, score: results.filter((r) => r.ok).length, total: results.length };
}
export type MarkedResult = ReturnType<typeof markPaper>["results"][number];
