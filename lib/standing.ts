/**
 * The Academy's standing: every trust mark the site shows, in one place.
 *
 * Rule for this file: a mark goes here only if the site itself proves it.
 * Each entry names the page that does. No accreditation, award, membership,
 * press logo, rating or review count may be added unless it is real and
 * checkable; outside memberships and student words come only from
 * Admin › Words on the site (standing.memberships / standing.reviews), so
 * they show nothing until the Academy actually has them.
 */
import { prisma } from "@/lib/prisma";
import { catalogSchools } from "@/lib/catalog";
import { lines } from "@/lib/copy";
import { checkoutReady } from "@/lib/billing";

export type MarkGlyph = "ledger" | "qr" | "letter" | "syllabus" | "book" | "scales" | "quill" | "lock" | "leaf" | "nib";

export type Mark = {
  key: string;
  title: string;
  line: string;
  href: string;
  glyph: MarkGlyph;
  /** Where the site proves it (kept for whoever edits this list). */
  proof: string;
  /** Shown only while this is true. */
  when?: () => boolean;
};

export const MARKS: Mark[] = [
  { key: "register", title: "On the public register", line: "Every diploma is entered under its own number. Anyone can look it up.", href: "/verify", glyph: "ledger", proof: "app/(public)/verify" },
  { key: "scan", title: "Checkable in one scan", line: "Each diploma carries a code that opens its register entry.", href: "/verify", glyph: "qr", proof: "components/dashboard/DiplomaQR on the diploma page" },
  { key: "sample", title: "Read it before you pay", line: "The first lesson letter of each school is open to everyone.", href: "/first-letter", glyph: "letter", proof: "app/(public)/first-letter" },
  { key: "syllabus", title: "Every syllabus published", line: "Courses, modules, lessons and hours, in full, before you apply.", href: "/standing#standards", glyph: "syllabus", proof: "app/(public)/schools/[slug] lists every module and lesson" },
  { key: "sources", title: "Taught from the sources", line: "The Organon, the Nei Jing, Culpeper and Grieve, in their own words.", href: "/about/methodology", glyph: "book", proof: "app/(public)/about/methodology" },
  { key: "evidence", title: "Evidence beside tradition", line: "What the research says is taught next to what the masters wrote.", href: "/about/methodology", glyph: "scales", proof: "lib/academy-2.0/evidence-standard" },
  { key: "reader", title: "A person reads it", line: "Every application is read by a person, who writes back.", href: "/admissions", glyph: "quill", proof: "Admin › Applications; admissions copy" },
  { key: "stripe", title: "Card payments by Stripe", line: "You pay on Stripe's own checkout. The Academy never sees your card.", href: "/standing#payments", glyph: "lock", proof: "app/api/billing/checkout uses a hosted Stripe Checkout session", when: checkoutReady },
  { key: "scope", title: "Plain about scope", line: "Our diplomas are education, not a licence to practice. We say so up front.", href: "/standing#what-we-are", glyph: "leaf", proof: "footer disclaimer; lesson scope note" },
  { key: "founder", title: "Signed by its founder", line: "Why the school exists, in a letter with a name at the bottom.", href: "/about/founder", glyph: "nib", proof: "founder.signature copy" },
];

export function marks(keys?: string[]): Mark[] {
  const live = MARKS.filter((m) => !m.when || m.when());
  if (!keys) return live;
  return keys.map((k) => live.find((m) => m.key === k)).filter((m): m is Mark => !!m);
}

export type StandardRow = { name: string; slug: string; courses: number; modules: number; lessons: number; hours: number; wu: number };

/** The published course of study, counted from the curriculum itself. */
export async function publishedStandards(): Promise<StandardRow[]> {
  if (process.env.DATABASE_URL) {
    try {
      const schools = await prisma.school.findMany({
        where: { published: true },
        orderBy: { order: "asc" },
        select: {
          name: true,
          slug: true,
          courses: {
            where: { status: "published" },
            select: { estimatedHours: true, wuValue: true, modules: { select: { _count: { select: { lessons: true } } } } },
          },
        },
      });
      return schools.map((s) => ({
        name: s.name,
        slug: s.slug,
        courses: s.courses.length,
        modules: s.courses.reduce((n, c) => n + c.modules.length, 0),
        lessons: s.courses.reduce((n, c) => n + c.modules.reduce((m, mo) => m + mo._count.lessons, 0), 0),
        hours: s.courses.reduce((n, c) => n + c.estimatedHours, 0),
        wu: s.courses.reduce((n, c) => n + c.wuValue, 0),
      }));
    } catch {
      /* fall through to the catalogue */
    }
  }
  return catalogSchools.map((s) => ({
    name: s.name,
    slug: s.slug,
    courses: s.courses.length,
    modules: s.courses.reduce((n, c) => n + c.modules.length, 0),
    lessons: s.courses.reduce((n, c) => n + c.modules.reduce((m, mo) => m + mo.lessons.length, 0), 0),
    hours: s.courses.reduce((n, c) => n + c.estimatedHours, 0),
    wu: s.courses.reduce((n, c) => n + c.wuValue, 0),
  }));
}

export type Membership = { name: string; meaning: string; href: string | null };

/** "Name | what it means | https://link-to-check" — one per line, from Admin. */
export function parseMemberships(v: string): Membership[] {
  return lines(v)
    .map((l) => l.split("|").map((p) => p.trim()))
    .filter((p) => p[0])
    .map(([name, meaning = "", href = ""]) => ({ name, meaning, href: /^https:\/\//.test(href) ? href : null }));
}

export type StudentWord = { words: string; who: string; school: string };

/** "Their words | their name, as they agreed to show it | school" — one per line. */
export function parseStudentWords(v: string): StudentWord[] {
  return lines(v)
    .map((l) => l.split("|").map((p) => p.trim()))
    .filter((p) => p[0] && p[1])
    .map(([words, who, school = ""]) => ({ words, who, school }));
}
