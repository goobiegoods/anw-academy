/**
 * One-off, after `prisma migrate deploy` on an existing database: fills in what
 * the new features need for data that already existed.
 *
 *   - a herbarium plate for every lesson and a wax seal for every module
 *   - each module's "letter back" assignment linked to its module (by title)
 *   - the six original schools' presentation and their plots in the garden
 *   - a row for every switch, at its default
 *
 * Safe to run more than once; it only adds what is missing and never edits
 * anything that has been set. Dry run by default:
 *   DATABASE_URL=... npx ts-node --transpile-only --project tsconfig.verify.json scripts/backfill-hinges.ts
 *   DATABASE_URL=... npx ts-node --transpile-only --project tsconfig.verify.json scripts/backfill-hinges.ts --apply
 */
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PLANTS } from "../lib/world/plants";
import { FLAG_DEFAULTS } from "../lib/flags-registry";

const apply = process.argv.includes("--apply");
const url = process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL to the database to backfill.");
const prisma = new PrismaClient({ adapter: new PrismaPg(new Pool({ connectionString: url, max: 2 })) });

const PRESENTATION: Record<string, { numeral: string; catalogueNo: string; sigil: string; placeKey: string; placeName: string; tagline: string; isHeart?: boolean }> = {
  "herbal-medicine": { numeral: "I", catalogueNo: "101", sigil: "herbal", placeKey: "walled-garden", placeName: "The walled herb garden", tagline: "Materia medica, preparation and dosage, and learning each plant the way the old herbalists did: one at a time." },
  "traditional-chinese-medicine": { numeral: "II", catalogueNo: "201", sigil: "tcm", placeKey: "pond-shelter", placeName: "The pond shelter", tagline: "The meridians, the five phases, and pattern diagnosis: reading the whole person before naming the problem." },
  "homeopathic-studies": { numeral: "III", catalogueNo: "301", sigil: "homeopathy", placeKey: "glasshouse", placeName: "The glasshouse", tagline: "The Organon, the repertory, and the art of taking a case: listening to a person until the remedy becomes clear.", isHeart: true },
  "functional-wellness": { numeral: "IV", catalogueNo: "401", sigil: "functional", placeKey: "physic-cottage", placeName: "The physic cottage", tagline: "Whole-body physiology and root causes, starting with the lymphatic Atlas, a living map of how the body clears and heals." },
  "practice-building": { numeral: "V", catalogueNo: "501", sigil: "practice", placeKey: "consulting-cottage", placeName: "The consulting cottage", tagline: "Intake, case notes, and follow-through: running a practice that clients trust and come back to." },
  "wellness-entrepreneurship": { numeral: "VI", catalogueNo: "601", sigil: "enterprise", placeKey: "orchard-house", placeName: "The orchard house", tagline: "Turning a calling into a livelihood: what you offer, how you teach, and building something that outlasts the trend." },
};
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

async function main() {
  const counts = { plates: 0, seals: 0, assignmentLinks: 0, schools: 0, switches: 0 };
  const schools = await prisma.school.findMany({ include: { courses: { orderBy: { order: "asc" }, include: { modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true } } } }, assignments: true } } } });
  for (const s of schools) {
    const p = PRESENTATION[s.slug];
    if (p && !s.placeKey) {
      counts.schools++;
      if (apply) await prisma.school.update({ where: { id: s.id }, data: { numeral: s.numeral ?? p.numeral, catalogueNo: s.catalogueNo ?? p.catalogueNo, sigil: s.sigil ?? p.sigil, placeKey: p.placeKey, placeName: s.placeName ?? p.placeName, tagline: s.tagline ?? p.tagline, isHeart: s.isHeart || !!p.isHeart } });
    }
    for (const [ci, c] of s.courses.entries()) {
      for (const [mi, m] of c.modules.entries()) {
        for (const [li, l] of m.lessons.entries()) {
          if (!(await prisma.collectible.findFirst({ where: { sourceType: "lesson", sourceId: l.id } }))) {
            counts.plates++;
            const plant = PLANTS[(ci * 7 + mi * 3 + li + s.order * 5) % PLANTS.length];
            if (apply) await prisma.collectible.create({ data: { key: `plate-${l.id}`, kind: "plate", title: plant.common, latinName: plant.latin, artKey: plant.art, sourceType: "lesson", sourceId: l.id, order: mi * 3 + li } });
          }
        }
        if (!(await prisma.collectible.findFirst({ where: { sourceType: "module", sourceId: m.id } }))) {
          counts.seals++;
          if (apply) await prisma.collectible.create({ data: { key: `seal-${m.id}`, kind: "seal", title: `Module ${ROMAN[mi] ?? mi + 1} · ${m.title}`, artKey: "seal:#a8582e", sourceType: "module", sourceId: m.id, order: 100 + mi } });
        }
        const a = c.assignments.find((x) => !x.moduleId && x.title.startsWith(m.title));
        if (a) { counts.assignmentLinks++; if (apply) await prisma.assignment.update({ where: { id: a.id }, data: { moduleId: m.id } }); }
      }
    }
  }
  for (const [key, f] of Object.entries(FLAG_DEFAULTS)) {
    if (!(await prisma.featureFlag.findUnique({ where: { key } }))) { counts.switches++; if (apply) await prisma.featureFlag.create({ data: { key, enabled: f.default } }); }
  }
  console.log(`${apply ? "Added" : "Would add"}: ${counts.plates} plates, ${counts.seals} seals, ${counts.assignmentLinks} letter links, ${counts.schools} school places, ${counts.switches} switches.`);
  if (!apply) console.log("Dry run. Run again with --apply to write.");
}
main().then(() => prisma.$disconnect()).catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
