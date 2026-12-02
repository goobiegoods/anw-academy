/** Adds a lesson document to scripts/apply-anw-lesson.ts. Usage: node scripts/anw/add-to-loader.cjs <file.json> <course-slug> <module> <order> */
const fs = require("fs");
const path = require("path");
const [file, course, mod, order] = process.argv.slice(2);
if (!file || !course || !mod || !order) { console.error("usage: add-to-loader.cjs <file.json> <course-slug> <module> <order>"); process.exit(2); }
const f = path.resolve(__dirname, "..", "apply-anw-lesson.ts");
let s = fs.readFileSync(f, "utf8");
const marker = "const LESSONS = [\n";
if (s.includes(`/${file}"`)) { console.log("already listed:", file); process.exit(0); }
s = s.split(marker).join(`${marker}  { file: "prisma/curriculum/anw/${file}", course: "${course}", module: ${+mod}, order: ${+order} },\n`);
fs.writeFileSync(f, s);
console.log("added:", file);
