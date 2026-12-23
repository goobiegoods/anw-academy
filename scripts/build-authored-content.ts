// Rebuilds lib/authored-content.json from prisma/curriculum/authored/*.md.
// Run after editing any authored course (for example after filling ORELE spots):
//   npm run authored:build
import * as fs from "fs";
import * as path from "path";
import { SCHOOLS } from "../prisma/curriculum";
import { loadAuthoredCourse } from "../prisma/curriculum/authored";

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const dir = path.join(__dirname, "..", "prisma", "curriculum", "authored");
const out: Record<string, unknown> = {};
let lessons = 0;
for (const school of SCHOOLS) {
  school.courses.forEach((course, ci) => {
    const authored = loadAuthoredCourse(school.slug, ci, dir);
    if (!authored) return;
    out[slugify(course.title)] = { moduleTitles: authored.moduleTitles, lessons: authored.lessons };
    lessons += authored.lessons.length;
  });
}
fs.writeFileSync(path.join(__dirname, "..", "lib", "authored-content.json"), JSON.stringify(out));
console.log(`Wrote ${Object.keys(out).length} courses, ${lessons} lessons to lib/authored-content.json`);
