import { ANW_FORMAT, PART_IDS, type AnwLessonDoc } from "./logic";

/** Checks an ANW lesson document before it is saved. Returns a list of problems (empty when valid). */
export function validateAnwLesson(doc: unknown): string[] {
  const p: string[] = [];
  const d = doc as AnwLessonDoc;
  if (!d || typeof d !== "object") return ["The lesson is not a JSON object."];
  if (d.format !== ANW_FORMAT) p.push(`"format" must be "${ANW_FORMAT}".`);
  if (!d.meta?.title || !d.meta?.subtitle) p.push("The lesson needs a title and a subtitle.");
  for (const id of PART_IDS) if (typeof d.sections?.[id] !== "string" || !d.sections[id].trim()) p.push(`The part "${id}" is empty.`);
  const data = d.data;
  if (!data || !Array.isArray(data.SECTIONS)) p.push("data.SECTIONS is missing.");
  if (!(data?.MINW > 0)) p.push("data.MINW (minimum words for the written answer) must be a positive number.");
  const pool = d.exam?.pool;
  if (!Array.isArray(pool) || pool.length < 9) p.push("The examination pool needs at least nine questions.");
  const ids = new Set((pool ?? []).map((q) => q.id));
  for (const q of pool ?? []) {
    if (!q.id || !q.q || !q.w) p.push(`Question ${q.id || "(no id)"} needs an id, a question and an explanation.`);
    if (q.type === "order" ? !(Array.isArray(q.o) && q.o.length >= 3) : !(Array.isArray(q.o) && q.o.length === 4)) {
      p.push(`Question ${q.id}: ${q.type === "order" ? "an ordering question needs at least three items" : "needs exactly four options, the correct one first"}.`);
    }
  }
  const slots = d.exam?.slots;
  if (!Array.isArray(slots) || !slots.length) p.push("The blueprint (exam.slots) is missing.");
  for (const g of slots ?? []) for (const id of g) if (!ids.has(id)) p.push(`The blueprint names a question that is not in the pool: ${id}.`);
  if (slots && data && slots.length !== data.NQ) p.push(`The blueprint has ${slots.length} slots, but data.NQ is ${data.NQ}.`);
  if (data && !(data.PASS > 0 && data.PASS <= data.NQ)) p.push("data.PASS must be between 1 and data.NQ.");
  const obj = d.exam?.objectives ?? {};
  for (const id of ids) if (!Array.isArray(obj[id])) p.push(`Question ${id} has no objectives listed in exam.objectives.`);
  return p;
}
