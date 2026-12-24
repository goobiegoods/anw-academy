/**
 * Every journey, done for real against the local app and database.
 * Run after `npm run local:seed` with `npm run local` running:
 *   node scripts/local/journeys.mjs
 * Local only: refuses any non-local address.
 */
import fs from "node:fs";
import assert from "node:assert/strict";
import { createPublicKey, verify } from "node:crypto";
import pg from "pg";

const BASE = "http://localhost:3000", AUTH = "http://127.0.0.1:54330";
const db = new pg.Pool({ connectionString: "postgresql://postgres:postgres@127.0.0.1:54329/postgres", max: 2 });
const q = async (sql, args = []) => (await db.query(sql, args)).rows;
const accounts = Object.fromEntries(fs.readFileSync(".local/ACCOUNTS.md", "utf8").split("\n").filter((l) => l.startsWith("| ") && l.includes("@")).map((l) => l.split("|").map((x) => x.trim())).map(([, , e, p]) => [e, p]));
const jar = (session) => `sb-127-auth-token=base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`;
async function signIn(email, password = accounts[email]) {
  const r = await fetch(`${AUTH}/auth/v1/token?grant_type=password`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
  assert.equal(r.ok, true, `sign-in ${email}`);
  return jar(await r.json());
}
const get = async (path, cookie) => { const r = await fetch(BASE + path, { headers: cookie ? { cookie } : {}, redirect: "manual" }); return { status: r.status, text: (await r.text()).replace(/<!-- -->/g, ""), location: r.headers.get("location") }; };
const post = async (path, body, cookie, method = "POST") => { const r = await fetch(BASE + path, { method, headers: { "Content-Type": "application/json", origin: BASE, ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined }); let j = {}; try { j = await r.json(); } catch {} return { status: r.status, json: j }; };
let failed = 0;
const ok = async (name, fn) => { try { await fn(); console.log(`PASS ${name}`); } catch (e) { failed++; console.log(`FAIL ${name}
     ${String(e.message).slice(0, 300)}`); } };

const stamp = Date.now().toString(36);
const newcomer = { email: `newcomer.${stamp}@example.test`, name: "Iris Vale", password: `local-${stamp}-pw` };
let newcomerCookie, newcomerId, courseId, firstLesson, submissionId, appId;

/* ---------- Visitor ---------- */
await ok("visitor: homepage, schools, a school, the garden, the first letter", async () => {
  for (const p of ["/", "/schools", "/schools/homeopathic-studies", "/garden", "/first-letter"]) assert.equal((await get(p)).status, 200, p);
  assert.match((await get("/")).text, /the whole person/);
});
await ok("visitor: apply", async () => {
  const r = await post("/api/applications", { name: newcomer.name, email: newcomer.email, motivation: "I want to learn homeopathy from the sources, with someone reading my work.", experienceLevel: "beginner", schoolInterest: "School of Homeopathic Studies", pathway: "personal" });
  assert.equal(r.status, 201, JSON.stringify(r.json));
  appId = r.json.id;
});
await ok("admin: the application opens with its acceptance letter and sign-up link", async () => {
  const admin = await signIn("orelfitch@gmail.com");
  const r = await get(`/admin/applications/${appId}`, admin);
  assert.equal(r.status, 200);
  assert.match(r.text, /register\?email=/);
});
await ok("visitor: sign up and land in an empty Study", async () => {
  const r = await fetch(`${AUTH}/auth/v1/signup`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: newcomer.email, password: newcomer.password, data: { name: newcomer.name } }) });
  assert.equal(r.ok, true);
  newcomerCookie = jar(await r.json());
  const reg = await post("/api/auth/register", { email: newcomer.email, name: newcomer.name }, newcomerCookie);
  assert.equal(reg.status, 200, JSON.stringify(reg.json));
  newcomerId = reg.json.id;
  const s = await get("/dashboard", newcomerCookie);
  assert.equal(s.status, 307, "a new student is taken to arrival first");
  assert.match(s.location ?? "", /\/dashboard\/welcome$/);
  assert.match((await get("/dashboard/welcome", newcomerCookie)).text, /the gate is open/);
});
/* Post a page's own server-action form the way a browser without JavaScript does. */
async function action(path, cookie, fields = {}, match = /./) {
  const html = (await get(path, cookie)).text;
  const form = [...html.matchAll(/<form[\s\S]*?<\/form>/g)].map((m) => m[0]).find((f) => /\$ACTION_ID_/.test(f) && match.test(f));
  assert.ok(form, `no action form on ${path}`);
  const fd = new FormData();
  for (const [tag] of form.matchAll(/<input[^>]*type="hidden"[^>]*>/g)) {
    const name = tag.match(/name="([^"]+)"/)?.[1];
    if (name) fd.append(name, tag.match(/value="([^"]*)"/)?.[1] ?? "");
  }
  for (const [k, v] of Object.entries(fields)) fd.append(k, v);
  const r = await fetch(BASE + path, { method: "POST", body: fd, headers: { cookie, origin: BASE }, redirect: "manual" });
  return { status: r.status, location: r.headers.get("location") };
}
await ok("visitor: arrive (school, rhythm, plan, the opening of the first letter, ask for the first course)", async () => {
  assert.match((await get("/dashboard/welcome?step=plan", newcomerCookie)).text, /Which school is calling you/, "later steps wait for a school");
  let r = await action("/dashboard/welcome?step=school", newcomerCookie, { school: "homeopathic-studies" }, /name="school"/);
  assert.equal(r.location, "/dashboard/welcome?step=rhythm");
  r = await action("/dashboard/welcome?step=rhythm", newcomerCookie, { pace: "2", hour: "dusk", pathway: "practitioner" }, /name="pace"/);
  assert.equal(r.location, "/dashboard/welcome?step=plan");
  assert.match((await get("/dashboard/welcome?step=plan", newcomerCookie)).text, /Your Homeopathic Studies diploma/);
  const letter = await get("/dashboard/welcome?step=letter", newcomerCookie);
  assert.match(letter.text, /Dear Iris,/);
  assert.match(letter.text, /Ask the Registrar to open History of Homeopathy/);
  r = await action("/dashboard/welcome?step=letter", newcomerCookie, {}, /Ask the Registrar/);
  assert.equal(r.location, "/dashboard?arrived=1");
  assert.doesNotMatch((await get("/dashboard/welcome?step=letter", newcomerCookie)).text, /Ask the Registrar to open/, "the button gives way to the request once sent");
  const asks = await q(`SELECT count(*)::int AS n FROM "SupportMessage" WHERE "userId" = $1 AND subject = 'Enrolment request: History of Homeopathy'`, [newcomerId]);
  assert.equal(asks[0].n, 1, "one request, however many times they press");
  const study = (await get("/dashboard?arrived=1", newcomerCookie)).text;
  assert.match(study, /Your arrival · 4 of 6/);
  assert.match(study, /The Registrar has your request/);
  assert.match((await get("/dashboard/courses/history-of-homeopathy", newcomerCookie)).text, /Your request is with the Registrar/);
});
await ok("accepted student: Letter 1 opens free before enrolling (switch arrival.freeFirstLetter)", async () => {
  const admin = await signIn("orelfitch@gmail.com");
  const r = await action(`/admin/applications/${appId}`, admin, { note: "Dear Iris, welcome." }, /name="note"/);
  assert.ok([303, 307].includes(r.status), `accept: ${r.status}`);
  const letter = (await get("/dashboard/welcome?step=letter", newcomerCookie)).text;
  assert.match(letter, /The whole letter is yours, free/);
  const open = await action("/dashboard/welcome?step=letter", newcomerCookie, {}, /Read the whole letter/);
  assert.match(open.location ?? "", /\/dashboard\/courses\/history-of-homeopathy\/lessons\//);
  const lesson = await get(open.location, newcomerCookie);
  assert.equal(lesson.status, 200, "the free letter opens");
  const lessonId = open.location.split("/").pop();
  const paper = await post("/api/lessons/complete", { lessonId, attempt: 0, answers: { 0: 0, 1: 0, 2: 0 } }, newcomerCookie);
  assert.notEqual(paper.status, 403, `its questions can be taken: ${JSON.stringify(paper.json)}`);
  const [{ id: second }] = await q(`SELECT l.id FROM "Lesson" l JOIN "Module" m ON m.id = l."moduleId" JOIN "Course" c ON c.id = m."courseId" WHERE c.slug = 'history-of-homeopathy' ORDER BY m."order", l."order" OFFSET 1 LIMIT 1`);
  assert.equal((await get(`/dashboard/courses/history-of-homeopathy/lessons/${second}`, newcomerCookie)).status, 307, "Letter 2 waits for enrolment");
  assert.match((await get("/dashboard", newcomerCookie)).text, /Letter 1 · free/);
});
await ok("visitor: enrolment (online payment is not configured here, so the Registrar path)", async () => {
  [{ id: courseId }] = await q(`SELECT id FROM "Course" WHERE slug = 'history-of-homeopathy'`);
  const checkout = await post("/api/billing/checkout", { courseId }, newcomerCookie);
  assert.equal(checkout.status, 503, "checkout should be closed without Stripe keys");
  const admin = await signIn("orelfitch@gmail.com");
  const home = await get("/admin", admin);
  assert.match(home.text, /waiting for a course/);
  assert.match(home.text, /Iris Vale/);
  const [ticket] = await q(`SELECT id FROM "SupportMessage" WHERE "userId" = $1 AND status = 'open'`, [newcomerId]);
  const r = await action("/admin", admin, {}, new RegExp(`value="${ticket.id}"`));
  assert.ok([303, 307].includes(r.status), `enrol press: ${r.status}`);
  const [e] = await q(`SELECT status FROM "Enrollment" WHERE "userId" = $1 AND "courseId" = $2`, [newcomerId, courseId]);
  assert.equal(e?.status, "active");
  const desk = (await get("/dashboard", newcomerCookie)).text;
  assert.match(desk, /On your desk/);
  assert.match(desk, /Your arrival · 5 of 6/);
});

/* ---------- Student ---------- */
await ok("student: open the first lesson letter", async () => {
  [firstLesson] = await q(`SELECT l.id, l.content, l."moduleId" FROM "Lesson" l JOIN "Module" m ON m.id = l."moduleId" WHERE m."courseId" = $1 ORDER BY m."order", l."order" LIMIT 1`, [courseId]);
  const r = await get(`/dashboard/courses/history-of-homeopathy/lessons/${firstLesson.id}`, newcomerCookie);
  assert.equal(r.status, 200);
  /* The first lesson is written to the ANW lesson standard and opens in the lesson workspace. */
  assert.match(r.text, /anw-lesson/);
});
await ok("student: write back to the mentor", async () => {
  const [a] = await q(`SELECT id FROM "Assignment" WHERE "moduleId" = $1`, [firstLesson.moduleId]);
  const r = await post("/api/assignments", { assignmentId: a.id, content: "I read the letter twice. What struck me was how long Hahnemann waited before publishing, and how carefully he described what he saw.", action: "submit" }, newcomerCookie);
  assert.equal(r.status, 200, JSON.stringify(r.json));
  submissionId = r.json.id;
});
await ok("student: study the lesson, pass its examination and send the written answer; a plate is pressed", async () => {
  const doc = JSON.parse(firstLesson.content);
  const R = doc.data.REQUIRE;
  const reflection = Array(R.reflectionMin + 5).fill("observation").join(" ");
  const state = {
    reached: { letter: true, objectives: true, lecture: true, archives: true, laboratory: true, seminar: true },
    reflect: { lecture: reflection },
    docs: [R.keyDoc.id, ...[...doc.sections.archives.matchAll(/data-doc="([^"]+)"/g)].map((m) => m[1])].slice(0, Math.max(R.minDocs, 1) + 3),
    plate: (doc.data.PLATE_NOTES || []).map((_, i) => i),
    lab: Object.fromEntries(Object.keys(doc.data.EXERCISES).map((k) => [k, { rounds: 1 }])),
    sem: { checked: true },
    case2: 0,
  };
  const saved = await post("/api/anw/state", { lessonId: firstLesson.id, state }, newcomerCookie);
  assert.equal(saved.status, 200, JSON.stringify(saved.json));
  assert.equal(saved.json.completed, false, "the lesson must not complete before the paper");
  const start = await post("/api/anw/exam", { lessonId: firstLesson.id, action: "start" }, newcomerCookie);
  assert.equal(start.status, 200, JSON.stringify(start.json));
  const answers = {}, order = {};
  for (const p of start.json.paper) {
    const pool = JSON.parse(firstLesson.content).exam.pool.find((x) => x.id === p.id);
    if (p.type === "order") order[p.id] = pool.o.map((t) => p.options.indexOf(t));
    else answers[p.id] = p.options.indexOf(pool.o[0]);
  }
  const written = Array(doc.data.MINW + 10).fill("history").join(" ");
  const r = await post("/api/anw/exam", { lessonId: firstLesson.id, action: "submit", attemptId: start.json.attemptId, answers, order, written }, newcomerCookie);
  assert.equal(r.status, 200, JSON.stringify(r.json));
  assert.equal(r.json.passed, true);
  assert.equal(r.json.score, r.json.total);
  assert.equal(r.json.completed, true, JSON.stringify(r.json));
  assert.equal(r.json.earned.some((e) => e.kind === "plate"), true, "a plate should be pressed");
  assert.match((await get("/dashboard/collection", newcomerCookie)).text, /1 of \d+ plates/);
});
await ok("student: lecture position is saved", async () => {
  const ruth = await signIn("ruth@anw.local");
  const [lec] = await q(`SELECT id FROM "Lecture" WHERE status = 'archived' LIMIT 1`);
  assert.equal((await post("/api/lectures/progress", { lectureId: lec.id, positionSec: 760, durationSec: 3600 }, ruth)).status, 200);
  const [p] = await q(`SELECT "positionSec" FROM "LectureProgress" WHERE "lectureId" = $1`, [lec.id]);
  assert.equal(p.positionSec, 760);
});

/* ---------- Mentor ---------- */
await ok("mentor: the new student's letter is in the shared queue; note it and send it back", async () => {
  const helen = await signIn("helen.mentor@anw.local");
  assert.match((await get("/mentor", helen)).text, /Iris Vale/);
  assert.equal((await get(`/mentor/letters/${submissionId}`, helen)).status, 200);
  assert.equal((await post(`/api/mentor/letters/${submissionId}`, { action: "claim" }, helen)).status, 200);
  const note = await post("/api/mentor/notes", { submissionId, start: 0, end: 26, body: "Good. Always read it twice." }, helen);
  assert.equal(note.status, 200, JSON.stringify(note.json));
  const back = await post(`/api/mentor/letters/${submissionId}`, { action: "return", feedback: "A careful first letter, Iris. Keep noticing what he saw before what he concluded." }, helen);
  assert.equal(back.status, 200, JSON.stringify(back.json));
  assert.equal(back.json.wuAwarded > 0, true);
});
await ok("student: the reply and the margin note arrive", async () => {
  const r = await get(`/dashboard/letters/${submissionId}`, newcomerCookie);
  assert.match(r.text, /Keep noticing what he saw/);
  assert.match(r.text, /Always read it twice/);
});
await ok("mentor: a second mentor can't answer another mentor's student", async () => {
  const daniel = await signIn("daniel.mentor@anw.local");
  const [amaraLetter] = await q(`SELECT s.id FROM "AssignmentSubmission" s JOIN "User" u ON u.id = s."userId" WHERE u.email = 'amara@anw.local'`);
  assert.equal((await post(`/api/mentor/letters/${amaraLetter.id}`, { action: "return", feedback: "x" }, daniel)).status, 403);
});

/* ---------- Examination, diploma, register ---------- */
await ok("student: sit a course examination and pass", async () => {
  const ruth = await signIn("ruth@anw.local");
  const [quiz] = await q(`SELECT qz.id FROM "Quiz" qz JOIN "Course" c ON c.id = qz."courseId" WHERE c.slug = 'the-art-of-case-taking' AND qz.type = 'midterm'`);
  const start = await post("/api/exams/start", { quizId: quiz.id }, ruth);
  assert.equal(start.status, 200, JSON.stringify(start.json));
  const ids = start.json.questions.map((x) => x.id);
  const rows = await q(`SELECT id, "correctAnswer" FROM "Question" WHERE id = ANY($1)`, [ids]);
  const answers = Object.fromEntries(rows.map((r) => [r.id, r.correctAnswer]));
  const sub = await post("/api/exams/submit", { attemptId: start.json.attemptId, answers }, ruth);
  assert.equal(sub.status, 200, JSON.stringify(sub.json));
  assert.equal(sub.json.passed, true);
});
let joanNumber;
await ok("graduate: the diploma, the public register, and a signed portable copy", async () => {
  const joan = await signIn("joan@anw.local");
  const [cert] = await q(`SELECT sc.id, sc."certificateNumber" FROM "StudentCertification" sc JOIN "User" u ON u.id = sc."userId" WHERE u.email = 'joan@anw.local' AND sc."certificateNumber" IS NOT NULL`);
  joanNumber = cert.certificateNumber;
  assert.equal((await get(`/dashboard/certifications/${cert.id}/diploma`, joan)).status, 200);
  const entry = await get(`/verify/${encodeURIComponent(joanNumber)}`);
  assert.match(entry.text, /Joan Ellery/);
  assert.match(entry.text, /ON THE RECORD/);
  const p = await post("/api/credentials/portable", { studentCertificationId: cert.id }, joan);
  assert.equal(p.status, 200, JSON.stringify(p.json));
  const jwt = (await get(p.json.url)).text;
  const did = JSON.parse((await get("/.well-known/did.json")).text);
  const [h, b, s] = jwt.split(".");
  const key = createPublicKey({ key: did.verificationMethod[0].publicKeyJwk, format: "jwk" });
  assert.equal(verify(null, Buffer.from(`${h}.${b}`), key, Buffer.from(s, "base64url")), true, "signature verifies with the published key");
  assert.equal(JSON.parse(Buffer.from(b, "base64url")).vc.credentialSubject.achievement.registerNumber, joanNumber);
});
await ok("anyone: look up by student number, and an unknown number", async () => {
  const [joan] = await q(`SELECT "studentId" FROM "User" WHERE email = 'joan@anw.local'`);
  assert.match((await get(`/verify/${joan.studentId}`)).text, /Joan Ellery/);
  assert.match((await get(`/verify/NOT-A-NUMBER`)).text, /No entry found/);
});

/* ---------- Practitioner ---------- */
await ok("practitioner: add a client and see them listed", async () => {
  const leah = await signIn("leah@anw.local");
  const r = await post("/api/practitioner/clients", { name: "Sample Client", goals: "Sleep and digestion." }, leah);
  assert.ok([200, 201].includes(r.status), JSON.stringify(r.json));
  assert.match((await get("/practitioner/clients", leah)).text, /Sample Client/);
  assert.equal((await get("/practitioner-network")).status, 200);
});

/* ---------- Access ---------- */
await ok("access: students can't open the Office or the Mentor's desk", async () => {
  const ruth = await signIn("ruth@anw.local");
  assert.match((await get("/admin", ruth)).location ?? "", /dashboard/);
  assert.match((await get("/mentor", ruth)).location ?? "", /dashboard/);
  assert.match((await get("/dashboard")).location ?? "", /login/);
});

await db.end();
console.log(failed ? `\n${failed} journey step(s) failed.` : "\nAll journeys passed.");
process.exit(failed ? 1 : 0);
