/**
 * Where each garden herb is taught. Read from the authored courses
 * (lib/authored-content.json) so it needs no database: a lesson whose title
 * names the herb is where it is studied; a lesson whose prose keeps coming
 * back to it is where it is met again. Computed once per server process.
 */
import authoredData from "@/lib/authored-content.json";
import { catalogSchools } from "@/lib/catalog";
import { HERBS, type Herb } from "./herbs";

type AuthoredLesson = { title: string; paragraphs?: string[] | string };
type AuthoredCourse = { moduleTitles: string[]; lessons: AuthoredLesson[] };
const DATA = authoredData as unknown as Record<string, AuthoredCourse>;

export type HerbLesson = {
  courseSlug: string;
  courseTitle: string;
  schoolName: string;
  /** Position of the lesson across the course, 0-based. */
  index: number;
  title: string;
  /** "studied" when the lesson is about the herb; "met" when it keeps coming up. */
  kind: "studied" | "met";
  /** A sentence from the lesson: its opening, or the first line that names the herb. */
  quote: string;
  /** Opens the lesson (signs in and enrols as needed): app/(public)/garden/lesson. */
  href: string;
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function patterns(h: Herb): { title: RegExp; body: RegExp } {
  const names = [...new Set([...(h.aka ?? []), h.latin])];
  if (!h.strict) names.push(h.common);
  const alt = names.filter(Boolean).map(esc).join("|");
  return {
    title: new RegExp(`(^|[^A-Za-z])(${alt})(?![A-Za-z])`, h.strict ? "" : "i"),
    body: new RegExp(`(^|[^A-Za-z])(${alt})(?![A-Za-z])`, h.strict ? "g" : "gi"),
  };
}

const paras = (l: AuthoredLesson): string[] =>
  Array.isArray(l.paragraphs) ? l.paragraphs : typeof l.paragraphs === "string" ? [l.paragraphs] : [];

/** Plain text: authored prose can carry light markdown. */
const plain = (s: string) => s.replace(/\*\*?|__|`|\[(.*?)\]\([^)]*\)/g, (m, t) => t ?? "").replace(/\s+/g, " ").trim();

function sentences(text: string): string[] {
  return plain(text).match(/[^.!?]+[.!?]+(["'’”)]*)/g)?.map((s) => s.trim()) ?? [plain(text)];
}

function clip(s: string, n = 220): string {
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

let index: Map<string, HerbLesson[]> | null = null;

function build(): Map<string, HerbLesson[]> {
  const courses = new Map<string, { title: string; school: string; order: number }>();
  catalogSchools.forEach((s) => s.courses.forEach((c) => courses.set(c.slug, { title: c.title, school: s.name, order: s.order * 100 + c.order })));
  const out = new Map<string, HerbLesson[]>();
  for (const h of HERBS) {
    const re = patterns(h);
    const found: (HerbLesson & { score: number; order: number })[] = [];
    for (const [slug, course] of Object.entries(DATA)) {
      const meta = courses.get(slug);
      if (!meta) continue;
      course.lessons.forEach((l, i) => {
        const body = paras(l).join("\n");
        const hits = body.match(re.body)?.length ?? 0;
        const titled = re.title.test(l.title);
        /* Studied by title; met if it comes up twice, or once in the herbal school itself. */
        if (!titled && hits < 2 && !(hits === 1 && /Herbal/.test(meta.school))) return;
        const ss = paras(l).flatMap(sentences);
        const line = titled ? ss.slice(0, 2).join(" ") : ss.find((s) => new RegExp(re.body.source, re.body.flags.replace("g", "")).test(s)) ?? ss[0] ?? "";
        found.push({
          courseSlug: slug, courseTitle: meta.title, schoolName: meta.school, index: i, title: plain(l.title),
          kind: titled ? "studied" : "met", quote: clip(line), href: `/garden/lesson/${slug}/${i}`,
          score: (titled ? 1000 : 0) + hits, order: meta.order * 10 + i,
        });
      });
    }
    found.sort((a, b) => b.score - a.score || a.order - b.order);
    out.set(h.key, found.slice(0, 3).sort((a, b) => (a.kind === b.kind ? a.order - b.order : a.kind === "studied" ? -1 : 1)).map(({ score: _s, order: _o, ...rest }) => rest));
  }
  return out;
}

/** Up to three lessons for a herb: where it is studied first, then where it comes up. */
export function lessonsFor(key: string): HerbLesson[] {
  index ??= build();
  return index.get(key) ?? [];
}

export function allHerbLessons(): Record<string, HerbLesson[]> {
  index ??= build();
  return Object.fromEntries(index);
}
