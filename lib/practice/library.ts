// The Academy library inside the Practice OS: search across the authored ANW
// courses (lib/authored-content.json) and pull cautions for an herb or remedy
// straight from the lessons that teach it. Nothing here is invented: every
// result is a paragraph from a lesson, with the course and lesson it came from.
import authoredData from "@/lib/authored-content.json";
import courseTitles from "./course-titles.json";

type Lesson = { title: string; paragraphs: string[] };
type Course = { moduleTitles: string[]; lessons: Lesson[] };
const DATA = authoredData as unknown as Record<string, Course>;
const TITLES = courseTitles as Record<string, { title: string; school: string }>;

export type LibrarySource = {
  courseSlug: string;
  courseTitle: string;
  school: string;
  lessonIndex: number;
  lessonTitle: string;
};
export type LibraryHit = LibrarySource & { paragraph: string; score: number };

type Para = LibrarySource & { text: string; lower: string };

let INDEX: Para[] | null = null;
function index(): Para[] {
  if (INDEX) return INDEX;
  const out: Para[] = [];
  for (const [slug, course] of Object.entries(DATA)) {
    const meta = TITLES[slug] ?? { title: slug, school: "" };
    course.lessons.forEach((lesson, i) => {
      for (const p of lesson.paragraphs) {
        // Authoring placeholders and verification notes are for faculty, not practitioners.
        if (!p || p.includes("[ORELE") || p.startsWith("**Verification")) continue;
        out.push({
          courseSlug: slug,
          courseTitle: meta.title,
          school: meta.school,
          lessonIndex: i,
          lessonTitle: lesson.title,
          text: p,
          lower: p.toLowerCase(),
        });
      }
    });
  }
  INDEX = out;
  return out;
}

const STOP = new Set(
  "the and for with that this what how are can you your from into about when which their there them they have has was were will would should could does did not but all any its our out who why over more most such than then also just very each".split(
    " ",
  ),
);

function terms(q: string) {
  return [...new Set(q.toLowerCase().match(/[a-z][a-z'-]{2,}/g) || [])].filter((t) => !STOP.has(t));
}

/** Paragraph-level search across every authored lesson. */
export function searchLibrary(query: string, limit = 12): LibraryHit[] {
  const ts = terms(query);
  if (!ts.length) return [];
  const phrase = query.toLowerCase().trim();
  const hits: LibraryHit[] = [];
  for (const p of index()) {
    let score = 0;
    for (const t of ts) {
      if (!p.lower.includes(t)) continue;
      score += 2;
      if (p.lessonTitle.toLowerCase().includes(t)) score += 4;
    }
    if (!score) continue;
    if (phrase.length > 3 && p.lower.includes(phrase)) score += 6;
    const { text, ...rest } = p;
    const src = { courseSlug: rest.courseSlug, courseTitle: rest.courseTitle, school: rest.school, lessonIndex: rest.lessonIndex, lessonTitle: rest.lessonTitle };
    hits.push({ ...src, paragraph: text, score });
  }
  hits.sort((a, b) => b.score - a.score);
  // One paragraph per lesson, so a single long lesson can't fill the page.
  const seen = new Set<string>();
  return hits.filter((h) => {
    const k = `${h.courseSlug}:${h.lessonIndex}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).slice(0, limit);
}

const CAUTION = /(caution|pregnan|nursing|breastfeed|medication|medicine[s]? |interact|avoid|do not|never |warfarin|blood thinn|blood pressure|children|infant|liver|kidney|allerg|surgery|speak with)/i;

/** Library paragraphs that both name the item and talk about safety. */
export function cautionsFor(name: string, limit = 4): LibraryHit[] {
  const n = name.toLowerCase().trim();
  if (n.length < 3) return [];
  const words = n.split(/\s+/).filter((w) => w.length > 2);
  const out: LibraryHit[] = [];
  for (const p of index()) {
    if (!words.every((w) => p.lower.includes(w))) continue;
    if (!CAUTION.test(p.text)) continue;
    const titleHit = p.lessonTitle.toLowerCase().includes(words[0]);
    const startsCaution = /^here are the cautions/i.test(p.text);
    const { text, ...rest } = p;
    const src = { courseSlug: rest.courseSlug, courseTitle: rest.courseTitle, school: rest.school, lessonIndex: rest.lessonIndex, lessonTitle: rest.lessonTitle };
    out.push({ ...src, paragraph: text, score: (titleHit ? 5 : 0) + (startsCaution ? 10 : 0) + 1 });
  }
  out.sort((a, b) => b.score - a.score);
  return out.slice(0, limit);
}

/** Lessons whose title names the item: the monograph to read. */
export function monographsFor(name: string): LibrarySource[] {
  const n = name.toLowerCase().trim();
  if (n.length < 3) return [];
  const out: LibrarySource[] = [];
  for (const [slug, course] of Object.entries(DATA)) {
    const meta = TITLES[slug] ?? { title: slug, school: "" };
    course.lessons.forEach((l, i) => {
      if (l.title.toLowerCase().includes(n))
        out.push({ courseSlug: slug, courseTitle: meta.title, school: meta.school, lessonIndex: i, lessonTitle: l.title });
    });
  }
  return out;
}

// Herbs, remedies and foods a practitioner can pick from. Only names the
// authored courses actually teach are offered (checked when first used).
const CANDIDATES: { name: string; kind: "herb" | "remedy" | "food" }[] = [
  ...[
    "Peppermint", "Calendula", "Yarrow", "Dandelion", "Garlic", "Ginger", "Chamomile", "Elder", "Nettle",
    "Ashwagandha", "Rhodiola", "Eleuthero", "Holy basil", "Tulsi", "Licorice", "Raspberry leaf", "Vitex",
    "Lemon balm", "Skullcap", "Passionflower", "Valerian", "Oat", "Hawthorn", "Echinacea", "Elderberry",
    "St John's wort", "Turmeric", "Cinnamon", "Fennel", "Marshmallow", "Slippery elm", "Burdock",
    "Milk thistle", "Rose", "Lavender", "Cacao", "Hibiscus", "Rosemary", "Thyme", "Sage", "Red clover",
    "Black cohosh", "Motherwort", "Schisandra", "Reishi", "Astragalus", "Cramp bark", "Willow",
  ].map((name) => ({ name, kind: "herb" as const })),
  ...[
    "Arnica", "Nux vomica", "Pulsatilla", "Sulphur", "Lycopodium", "Sepia", "Calcarea carbonica",
    "Natrum muriaticum", "Phosphorus", "Ignatia", "Belladonna", "Bryonia", "Rhus toxicodendron",
    "Chamomilla", "Aconite", "Arsenicum album", "Lachesis", "Gelsemium", "Apis",
  ].map((name) => ({ name, kind: "remedy" as const })),
  ...["Congee", "Bone broth", "Miso", "Bitter greens", "Fermented foods", "Oats", "Seaweed"].map((name) => ({
    name,
    kind: "food" as const,
  })),
];

let PICKS: { name: string; kind: string; lessons: number }[] | null = null;
export function libraryPicks() {
  if (PICKS) return PICKS;
  const paras = index();
  PICKS = CANDIDATES.map((c) => {
    const n = c.name.toLowerCase();
    const lessons = new Set(paras.filter((p) => p.lower.includes(n)).map((p) => `${p.courseSlug}:${p.lessonIndex}`));
    return { ...c, lessons: lessons.size };
  })
    .filter((c) => c.lessons > 0)
    .sort((a, b) => a.name.localeCompare(b.name));
  return PICKS;
}

export function libraryStats() {
  const p = index();
  return { courses: Object.keys(DATA).length, lessons: new Set(p.map((x) => `${x.courseSlug}:${x.lessonIndex}`)).size };
}
