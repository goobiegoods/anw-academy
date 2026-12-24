/**
 * Local sample data. Runs ONLY against the disposable local database started by
 * `npm run local:seed` (scripts/local/dev.mjs). Refuses any other target.
 *
 * Writes: the full curriculum (6 schools, 48 courses, 288 lessons, quizzes,
 * letters to write back), certifications, plates and seals, lectures, the
 * evening lecture calendar, study circles, switches, sample students at
 * different points in their studies, two mentors with their students, letters
 * in the mentor queue and one returned with margin notes, a graduate in the
 * register, a practitioner, and applications. Local sign-in accounts are
 * written to .local/auth-users.json and listed in .local/ACCOUNTS.md.
 */
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { randomUUID, randomBytes, scryptSync } from "crypto";
import * as fs from "fs";
import * as path from "path";
import { SCHOOLS, composeLessonContent, buildCourseQuestionPool, type GeneratedQuestion } from "./curriculum";
import { CERTIFICATIONS } from "./curriculum/certifications";
import { PLANTS } from "../lib/world/plants";
import { FLAG_DEFAULTS } from "../lib/flags-registry";

const url = process.env.DATABASE_URL || "";
if (!/^postgresql:\/\/postgres:postgres@127\.0\.0\.1:54329\//.test(url)) {
  throw new Error("seed-local only runs against the local PGlite database (npm run local:seed).");
}
const prisma = new PrismaClient({ adapter: new PrismaPg(new Pool({ connectionString: url, max: 1 })) });

const PRESENTATION: Record<string, { numeral: string; catalogueNo: string; sigil: string; placeKey: string; placeName: string; tagline: string; isHeart?: boolean }> = {
  "herbal-medicine": { numeral: "I", catalogueNo: "101", sigil: "herbal", placeKey: "walled-garden", placeName: "The walled herb garden", tagline: "Materia medica, preparation and dosage, and learning each plant the way the old herbalists did: one at a time." },
  "traditional-chinese-medicine": { numeral: "II", catalogueNo: "201", sigil: "tcm", placeKey: "pond-shelter", placeName: "The pond shelter", tagline: "The meridians, the five phases, and pattern diagnosis: reading the whole person before naming the problem." },
  "homeopathic-studies": { numeral: "III", catalogueNo: "301", sigil: "homeopathy", placeKey: "glasshouse", placeName: "The glasshouse", tagline: "The Organon, the repertory, and the art of taking a case: listening to a person until the remedy becomes clear.", isHeart: true },
  "functional-wellness": { numeral: "IV", catalogueNo: "401", sigil: "functional", placeKey: "physic-cottage", placeName: "The physic cottage", tagline: "Whole-body physiology and root causes, starting with the lymphatic Atlas, a living map of how the body clears and heals." },
  "practice-building": { numeral: "V", catalogueNo: "501", sigil: "practice", placeKey: "consulting-cottage", placeName: "The consulting cottage", tagline: "Intake, case notes, and follow-through: running a practice that clients trust and come back to." },
  "wellness-entrepreneurship": { numeral: "VI", catalogueNo: "601", sigil: "enterprise", placeKey: "orchard-house", placeName: "The orchard house", tagline: "Turning a calling into a livelihood: what you offer, how you teach, and building something that outlasts the trend." },
};
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const dedupe = (qs: GeneratedQuestion[]) => { const seen = new Set<string>(); return qs.filter((q) => (seen.has(q.q) ? false : (seen.add(q.q), true))); };
const daysAgo = (n: number) => new Date(Date.now() - n * 86400000);

async function batch<T>(rows: T[], size: number, fn: (chunk: T[]) => Promise<unknown>) {
  for (let i = 0; i < rows.length; i += size) await fn(rows.slice(i, i + size));
}

async function main() {
  console.log("Seeding the local Academy…");
  const schoolIdBySlug: Record<string, string> = {};
  const courses: { id: string; slug: string; schoolSlug: string; title: string; modules: { id: string; title: string; lessons: { id: string; title: string }[] }[] }[] = [];
  const lessons: any[] = [], quizzes: any[] = [], questions: any[] = [], assignments: any[] = [], discussions: any[] = [], modules: any[] = [], courseRows: any[] = [], depts: any[] = [], collectibles: any[] = [];
  const qRows = (quizId: string, qs: GeneratedQuestion[]) => qs.map((q) => ({ id: randomUUID(), quizId, type: "multiple_choice", prompt: q.q, options: q.opts, correctAnswer: q.correct, explanation: q.explanation }));

  for (const school of SCHOOLS) {
    const schoolId = randomUUID();
    schoolIdBySlug[school.slug] = schoolId;
    const pres = PRESENTATION[school.slug];
    await prisma.school.create({ data: { id: schoolId, name: school.name, slug: school.slug, description: school.description, color: school.color, accent: school.accent, icon: school.icon, order: school.order, ...pres } });
    const deptIds = school.departments.map((name) => { const id = randomUUID(); depts.push({ id, schoolId, name, description: `Courses in ${name}.` }); return id; });
    const finalPool: GeneratedQuestion[] = [];
    const finalId = randomUUID();
    school.courses.forEach((course, ci) => {
      const courseId = randomUUID();
      const slug = slugify(course.title);
      courseRows.push({ id: courseId, schoolId, departmentId: deptIds[course.department] ?? deptIds[0], title: course.title, slug, description: course.description, level: course.level, estimatedHours: course.estimatedHours, wuValue: course.wuValue, status: "published", order: ci + 1, tuitionLabel: null });
      const c = { id: courseId, slug, schoolSlug: school.slug, title: course.title, modules: [] as any[] };
      course.modules.forEach((mod, mi) => {
        const moduleId = randomUUID();
        modules.push({ id: moduleId, courseId, title: mod.title, description: `Module ${mi + 1} of ${course.title}.`, order: mi + 1 });
        const m = { id: moduleId, title: mod.title, lessons: [] as any[] };
        mod.lessons.forEach((lesson, li) => {
          const lessonId = randomUUID();
          const content = composeLessonContent(school, course, lesson, ci, mi * 3 + li);
          lessons.push({ id: lessonId, moduleId, title: lesson.title, content, objectives: [], keyTerms: [], order: li + 1, wuValue: 1, printedNotes: [] });
          const parsed = JSON.parse(content) as { cards: { type: string; quizQuestions?: GeneratedQuestion[] }[] };
          const pool = dedupe(parsed.cards.find((x) => x.type === "reflection")?.quizQuestions ?? []);
          const qid = randomUUID();
          quizzes.push({ id: qid, courseId, lessonId, title: `${lesson.title} — Lesson Quiz`, type: "lesson", passingScore: 70, wuValue: 1, questionCount: 3, cooldownHours: 0 });
          questions.push(...qRows(qid, pool.slice(0, 3)));
          const plant = PLANTS[(ci * 7 + mi * 3 + li + school.order * 5) % PLANTS.length];
          collectibles.push({ key: `plate-${lessonId}`, kind: "plate", title: plant.common, latinName: plant.latin, artKey: plant.art, sourceType: "lesson", sourceId: lessonId, order: mi * 3 + li });
          m.lessons.push({ id: lessonId, title: lesson.title });
        });
        assignments.push({ id: randomUUID(), courseId, moduleId, title: `${mod.title}: your letter back`, prompt: `Write to your mentor about ${mod.title}. Tell them what you noticed, what you tried, and what you're still unsure of. Plain words are best, 300 to 800 of them. Use no real client details.`, wuValue: 5 });
        discussions.push({ id: randomUUID(), courseId, title: `${mod.title} — Discussion`, prompt: `Share one thing from ${mod.title} that changed how you think about the work, and reply to a classmate.`, requiredReplies: 1, wuOriginalPost: 2, wuReply: 1 });
        collectibles.push({ key: `seal-${moduleId}`, kind: "seal", title: `Module ${ROMAN[mi]} · ${mod.title}`, artKey: "seal:#a8582e", sourceType: "module", sourceId: moduleId, order: 100 + mi, note: `Struck when every letter in ${mod.title} is finished.` });
        c.modules.push(m);
      });
      const pool = dedupe(buildCourseQuestionPool(school, course, ci));
      finalPool.push(...pool);
      const mid = randomUUID();
      quizzes.push({ id: mid, courseId, title: `${course.title} — Midterm Examination`, type: "midterm", passingScore: 75, wuValue: 10, timeLimitMinutes: 60, questionCount: 20, cooldownHours: 24 });
      questions.push(...qRows(mid, pool.slice(0, 24)));
      courses.push(c);
    });
    quizzes.push({ id: finalId, schoolId, title: `${school.name} — Final Examination`, type: "final", passingScore: 80, wuValue: 25, timeLimitMinutes: 90, questionCount: 40, cooldownHours: 24 });
    questions.push(...qRows(finalId, dedupe(finalPool).slice(0, 48)));
  }
  await prisma.department.createMany({ data: depts });
  await prisma.course.createMany({ data: courseRows });
  await prisma.module.createMany({ data: modules });
  await batch(lessons, 24, (rows) => prisma.lesson.createMany({ data: rows }));
  await batch(quizzes, 100, (rows) => prisma.quiz.createMany({ data: rows }));
  await batch(questions, 200, (rows) => prisma.question.createMany({ data: rows }));
  await prisma.assignment.createMany({ data: assignments });
  await prisma.discussion.createMany({ data: discussions });
  await batch(collectibles, 200, (rows) => prisma.collectible.createMany({ data: rows }));
  await prisma.certification.createMany({ data: CERTIFICATIONS.map((c) => ({ id: randomUUID(), ...c })) });
  console.log(`  curriculum: ${courses.length} courses, ${lessons.length} lessons, ${collectibles.length} plates and seals`);

  /* The lesson letter shown in the vision: Homeopathy 301.4, letter 1. */
  const caseTaking = courses.find((c) => c.title === "The Art of Case-Taking")!;
  const firstLetter = caseTaking.modules[0].lessons[0];
  await prisma.lesson.update({
    where: { id: firstLetter.id },
    data: {
      letterIntro: "This is the first letter of The Art of Case-Taking, and it is about one thing: listening to a person without deciding what is wrong with them.\n\nHahnemann put it simply. Taking a case, he wrote, asks for nothing more than “freedom from prejudice and sound senses, attention in observing and fidelity in tracing the picture.” It sounds easy. It is the hardest thing in this course.\n\nListen to the lecture first. Then read §83 to §90 slowly. They're short.",
      printedNotes: ["Read §83 aloud once. It's only a few lines.", "The second time through, it starts to make sense."],
    },
  });

  /* ---------- people ---------- */
  const accounts: { email: string; password: string; name: string; role: string; note: string }[] = [];
  const pw = () => `anw-local-${randomBytes(4).toString("hex")}`;
  let sid = 1;
  async function person(name: string, email: string, role: "ADMIN" | "STUDENT" | "MENTOR" | "PRACTITIONER", note: string, extra: any = {}) {
    const password = pw();
    accounts.push({ email, password, name, role, note });
    return prisma.user.create({ data: { name, email, role, studentId: `ANW-2026-${String(sid++).padStart(5, "0")}`, createdAt: daysAgo(200 - sid * 7), studentProfile: { create: { bio: extra.bio, location: extra.location } }, ...(extra.practitioner ? { practitionerProfile: { create: extra.practitioner } } : {}) } });
  }
  const admin = await person("Orel", "orelfitch@gmail.com", "ADMIN", "The Academy office (admin). Local only.");
  const helen = await person("Helen Marsh", "helen.mentor@anw.local", "MENTOR", "Mentor for Homeopathic Studies (sample).");
  const daniel = await person("Daniel Price", "daniel.mentor@anw.local", "MENTOR", "Mentor for the other schools (sample).");
  const ruth = await person("Ruth Calder", "ruth@anw.local", "STUDENT", "Homeopathy, fourth course begun; a letter has come back.", { location: "Bristol" });
  const amara = await person("Amara Okafor", "amara@anw.local", "STUDENT", "Homeopathy, first course; her letter waits for Helen.");
  const tomas = await person("Tomás Reyes", "tomas@anw.local", "STUDENT", "Herbal Medicine; his letter waits for Daniel.");
  const grace = await person("Grace Lin", "grace@anw.local", "STUDENT", "Traditional Chinese Medicine; a draft in progress.");
  const joan = await person("Joan Ellery", "joan@anw.local", "STUDENT", "A graduate: her diploma is in the register.");
  const newcomer = await person("Sam Whitfield", "sam@anw.local", "STUDENT", "Accepted, not yet enrolled in anything.");
  const leah = await person("Leah Morgan", "leah@anw.local", "PRACTITIONER", "A practitioner with a directory listing.", { practitioner: { displayName: "Leah Morgan", bio: "Sample practitioner profile for local testing.", location: "Bath", specialties: ["Herbal consultations"], languages: ["English"], certifications: [], directoryStatus: "active", verifiedGraduate: true } });

  /* ---------- auth accounts for the local stand-in ---------- */
  const authFile = process.env.ANW_LOCAL_AUTH_USERS || path.join(process.cwd(), ".local", "auth-users.json");
  const authUsers: Record<string, any> = {};
  for (const a of accounts) {
    const salt = randomBytes(8).toString("hex");
    authUsers[a.email] = { id: randomUUID(), email: a.email, salt, hash: scryptSync(a.password, salt, 32).toString("hex"), name: a.name, createdAt: new Date().toISOString() };
  }
  fs.writeFileSync(authFile, JSON.stringify(authUsers, null, 2));
  fs.writeFileSync(path.join(path.dirname(authFile), "ACCOUNTS.md"),
    "# Local test accounts (disposable, local database only)\n\nRegenerated by `npm run local:seed`.\n\n| Who | Email | Password | What you'll see |\n|---|---|---|---|\n" +
    accounts.map((a) => `| ${a.name} (${a.role.toLowerCase()}) | ${a.email} | ${a.password} | ${a.note} |`).join("\n") + "\n");

  /* ---------- enrolments and progress ---------- */
  const homeo = courses.filter((c) => c.schoolSlug === "homeopathic-studies");
  const herbal = courses.filter((c) => c.schoolSlug === "herbal-medicine");
  const tcm = courses.filter((c) => c.schoolSlug === "traditional-chinese-medicine");
  const lessonsOf = (c: typeof courses[number]) => c.modules.flatMap((m) => m.lessons);

  async function progress(userId: string, cs: typeof courses, completeCourses: number, extraLessons: number) {
    let wu = 0, day = 160;
    for (const [i, c] of cs.entries()) {
      const done = i < completeCourses ? lessonsOf(c).length : i === completeCourses ? extraLessons : 0;
      await prisma.enrollment.create({ data: { userId, courseId: c.id, status: i < completeCourses ? "completed" : "active", progressPercent: Math.round((done / lessonsOf(c).length) * 100), startedAt: daysAgo(day), completedAt: i < completeCourses ? daysAgo(day - 30) : null } });
      for (const l of lessonsOf(c).slice(0, done)) {
        day -= 3;
        await prisma.lessonProgress.create({ data: { userId, lessonId: l.id, completed: true, completedAt: daysAgo(Math.max(day, 1)) } });
        await prisma.wellnessUnitTransaction.create({ data: { userId, amount: 1, sourceType: "lesson", sourceId: l.id, description: `Lesson completed: ${l.title}`, createdAt: daysAgo(Math.max(day, 1)) } });
        await prisma.studentCollectible.create({ data: { userId, collectibleKey: `plate-${l.id}`, sourceId: l.id, earnedAt: daysAgo(Math.max(day, 1)) } });
        wu += 1;
      }
      for (const m of c.modules) {
        if (m.lessons.slice(0).every((l) => lessonsOf(c).slice(0, done).some((d) => d.id === l.id))) await prisma.studentCollectible.create({ data: { userId, collectibleKey: `seal-${m.id}`, sourceId: m.id } });
      }
    }
    return wu;
  }
  const totals: Record<string, number> = {};
  totals[ruth.id] = await progress(ruth.id, homeo.slice(0, 4), 3, 0);
  totals[amara.id] = await progress(amara.id, homeo.slice(0, 1), 0, 2);
  totals[tomas.id] = await progress(tomas.id, herbal.slice(0, 2), 1, 3);
  totals[grace.id] = await progress(grace.id, tcm.slice(0, 1), 0, 4);
  totals[joan.id] = await progress(joan.id, homeo.slice(0, 2), 2, 0);

  /* ---------- letters: returned, waiting, draft ---------- */
  const assignmentFor = async (courseId: string, i = 0) => (await prisma.assignment.findMany({ where: { courseId }, orderBy: { title: "asc" } }))[i];
  const ruthLetterAssign = await assignmentFor(homeo[2].id, 1);
  const ruthText = "She told me about the headaches first, and I wanted to ask straight away whether they were worse in the morning. I didn't. I waited, and after a long pause she said that they come on the day after she has had to be cheerful for other people. I would never have thought to ask that.\n\nI've written it down in her own words, as you said. I still don't know what it means. I noticed I was restless while she talked, wanting to get to the remedies. I tried to sit with it.";
  const ruthSub = await prisma.assignmentSubmission.create({ data: { assignmentId: ruthLetterAssign.id, userId: ruth.id, content: ruthText, status: "approved", feedback: "Good. You saw the restlessness and you didn't explain it away. Now read Pulsatilla again and tell me what has changed for you.", submittedAt: daysAgo(9), reviewedAt: daysAgo(4), reviewedById: helen.id } });
  const quote = "they come on the day after she has had to be cheerful for other people.";
  const qStart = ruthText.indexOf(quote);
  await prisma.marginNote.createMany({ data: [
    { submissionId: ruthSub.id, authorId: helen.id, quote, start: qStart, end: qStart + quote.length, body: "This is the case. You didn't need to know what it meant. You only needed not to get in its way." },
    { submissionId: ruthSub.id, authorId: helen.id, quote: "I tried to sit with it.", start: ruthText.indexOf("I tried to sit with it."), end: ruthText.indexOf("I tried to sit with it.") + 23, body: "Keep doing this." },
  ] });
  await prisma.wellnessUnitTransaction.create({ data: { userId: ruth.id, amount: 5, sourceType: "assignment", sourceId: ruthSub.id, description: `Faculty approval: ${ruthLetterAssign.title}`, createdAt: daysAgo(4) } });
  totals[ruth.id] += 5;
  await prisma.assignmentSubmission.create({ data: { assignmentId: (await assignmentFor(homeo[0].id, 0)).id, userId: amara.id, content: "Reading about Hahnemann leaving his practice surprised me. I had always assumed homeopathy began as an alternative for its own sake, but he left because he couldn't bear what medicine was doing to people at the time. I wrote down three things from the lecture that I want to come back to: the cinchona experiment, his translations, and how long it took him to publish the Organon. I'm not sure yet how much of the proving idea I accept. I'd like to understand it properly before I decide.", status: "submitted", submittedAt: daysAgo(2) } });
  await prisma.assignmentSubmission.create({ data: { assignmentId: (await assignmentFor(herbal[1].id, 0)).id, userId: tomas.id, content: "I made the calendula infused oil this week, following the slow method from the letter. I kept notes on the temperature and the colour each day. The oil turned a deep gold by the fourth day. My question is about the ratio: I used a jar packed loosely, and I'm not sure if that's why it took longer than the letter suggested. I also wondered whether it matters if the flowers were picked in the morning.", status: "submitted", submittedAt: daysAgo(1) } });
  await prisma.assignmentSubmission.create({ data: { assignmentId: (await assignmentFor(tcm[0].id, 0)).id, userId: grace.id, content: "Draft — I want to write about the five phases and how the seasons map onto them, but I'm still working out what I actually think.", status: "draft", submittedAt: daysAgo(1) } });

  for (const [uid, wu] of Object.entries(totals)) await prisma.studentProfile.update({ where: { userId: uid }, data: { totalWU: wu, level: wu >= 40 ? 2 : 1 } });

  /* ---------- mentors ---------- */
  await prisma.mentorAssignment.createMany({ data: [
    { mentorId: helen.id, studentId: ruth.id, schoolId: schoolIdBySlug["homeopathic-studies"] },
    { mentorId: helen.id, studentId: amara.id, schoolId: schoolIdBySlug["homeopathic-studies"] },
    { mentorId: helen.id, studentId: joan.id, schoolId: schoolIdBySlug["homeopathic-studies"] },
    { mentorId: daniel.id, studentId: tomas.id, schoolId: schoolIdBySlug["herbal-medicine"] },
    { mentorId: daniel.id, studentId: grace.id, schoolId: schoolIdBySlug["traditional-chinese-medicine"] },
  ] });

  /* ---------- the register ---------- */
  const homeoCert = await prisma.certification.findFirst({ where: { title: { contains: "Homeopathic" } } });
  if (homeoCert) await prisma.studentCertification.create({ data: { userId: joan.id, certificationId: homeoCert.id, status: "awarded", progressPercent: 100, certificateNumber: `${joan.studentId}-01`, awardedAt: daysAgo(12) } });
  const ruthCert = await prisma.certification.findFirst({ where: { title: { contains: "Homeopathic" } } });
  if (ruthCert) await prisma.studentCertification.create({ data: { userId: ruth.id, certificationId: ruthCert.id, status: "in_progress", progressPercent: 45 } });

  /* ---------- lectures, calendar, circles ---------- */
  for (const [i, l] of lessonsOf(caseTaking).entries()) {
    await prisma.lecture.create({ data: { title: i === 0 ? "Listening before deciding" : l.title.split(" — ")[0], lecturer: "[PLACEHOLDER: lecturer]", schoolId: schoolIdBySlug["homeopathic-studies"], lessonId: l.id, kind: "recorded", status: "archived", summary: "Given in full. [PLACEHOLDER: recording to be added in Admin › Lectures]" } });
  }
  const nextThursday = new Date(); nextThursday.setDate(nextThursday.getDate() + ((4 - nextThursday.getDay() + 7) % 7 || 7)); nextThursday.setHours(19, 30, 0, 0);
  const live = await prisma.lecture.create({ data: { title: "On taking the case", lecturer: "[PLACEHOLDER: lecturer]", schoolId: schoolIdBySlug["homeopathic-studies"], kind: "live", status: "scheduled", scheduledAt: nextThursday, summary: "An evening lecture, given in full in the Lecture Hall. It goes into the archive the next morning." } });
  const organon = await prisma.studyCircle.create({ data: { title: "Reading the Organon together", description: "Homeopathy, first year. A few aphorisms at a time, read aloud and talked through.", schoolId: schoolIdBySlug["homeopathic-studies"], schedule: "Tuesdays, 7 pm", capacity: 10 } });
  await prisma.studyCircle.create({ data: { title: "Plants one at a time", description: "Herbal Medicine. One plant each week, from the walled garden to the jar.", schoolId: schoolIdBySlug["herbal-medicine"], schedule: "Sundays, 10 am", capacity: 12 } });
  await prisma.circleMembership.createMany({ data: [{ circleId: organon.id, userId: amara.id }, { circleId: organon.id, userId: joan.id }] });
  const nextTuesday = new Date(); nextTuesday.setDate(nextTuesday.getDate() + ((2 - nextTuesday.getDay() + 7) % 7 || 7)); nextTuesday.setHours(19, 0, 0, 0);
  await prisma.event.createMany({ data: [
    { kind: "lecture", title: "Evening lecture: On taking the case", description: "Given live in the Lecture Hall.", startsAt: nextThursday, lectureId: live.id, placeKey: "reading-room" },
    { kind: "circle", title: "Reading the Organon together", description: "§1 to §20.", startsAt: nextTuesday, circleId: organon.id, placeKey: "glasshouse" },
  ] });

  /* ---------- switches ---------- */
  await prisma.featureFlag.createMany({ data: Object.entries(FLAG_DEFAULTS).map(([key, f]) => ({ key, enabled: f.default })) });

  /* ---------- applications ---------- */
  await prisma.application.createMany({ data: [
    { name: "Sam Whitfield", email: "sam@anw.local", motivation: "I've used homeopathy with my family for years and want to understand it properly, from the sources.", experienceLevel: "beginner", schoolInterest: "School of Homeopathic Studies", pathway: "personal", status: "ACCEPTED", reviewedAt: daysAgo(3), submittedAt: daysAgo(6) },
    { name: "Imogen Hale", email: "imogen@example.test", motivation: "I'm a nurse and I'd like to learn herbal medicine carefully, with someone reading my work.", experienceLevel: "intermediate", schoolInterest: "School of Herbal Medicine", pathway: "practitioner", status: "SUBMITTED", submittedAt: daysAgo(1) },
    { name: "Marco Bell", email: "marco@example.test", motivation: "I want to build a small practice and teach classes.", experienceLevel: "beginner", schoolInterest: "Multiple Schools / Undecided", pathway: "entrepreneur", status: "UNDER_REVIEW", submittedAt: daysAgo(2) },
  ] });

  /* ---------- Practitioner OS: sample clients on Leah's desk (all invented) ---------- */
  {
    const pid = (await prisma.practitionerProfile.findUniqueOrThrow({ where: { userId: leah.id } })).id;
    const tok = () => randomBytes(24).toString("base64url");
    await prisma.practitionerProfile.update({ where: { id: pid }, data: { pageSlug: "leah-morgan", pagePublished: true, pageTheme: "garden", pageHeadline: "Herbal care for tired, busy people", pageAbout: "Sample page for local testing. I trained at the Academy of Natural Wellness in herbal medicine and I see clients online and in Bath. We start with a long first conversation and a plan you can actually keep.", pageServices: [{ name: "First consultation", length: "75 minutes", price: "[PLACEHOLDER: price]", blurb: "We go through your intake together and agree a plan." }, { name: "Follow-up", length: "40 minutes", price: "[PLACEHOLDER: price]", blurb: "We review how the plan is going and adjust it." }] } });
    const consent = "I understand that my practitioner offers traditional wellness education and support, and does not diagnose, treat or cure disease or replace my medical provider.";
    const qs = [
      { id: "goals", label: "What would you most like help with? In your own words.", kind: "long", required: true },
      { id: "medications", label: "Please list every medicine, supplement, herb and remedy you take now.", kind: "long", required: true },
      { id: "pregnant", label: "Are you pregnant, trying to conceive, or breastfeeding?", kind: "choice", options: ["No", "Pregnant", "Trying to conceive", "Breastfeeding"], required: true },
      { id: "sleep", label: "How is your sleep? (1 to 10)", kind: "scale" },
    ];
    const rosa = await prisma.client.create({ data: { practitionerId: pid, name: "Rosa Lindqvist", email: "rosa@example.test", phone: "(555) 010-2201", stage: "active", tags: ["sleep", "stress"], goals: "Falling asleep is hard after long shifts; wants a calmer evening routine.", medications: "None besides a daily multivitamin.", aiConsent: true, emailOptIn: true, smsOptIn: true, smsOptInAt: daysAgo(20), portalToken: tok(), lastContactAt: daysAgo(6), createdAt: daysAgo(30) } });
    await prisma.intakeResponse.create({ data: { clientId: rosa.id, practitionerId: pid, title: "Herbal consultation intake", questions: qs, consentText: consent, token: tok(), status: "completed", answers: { goals: "I work nights twice a week and can't switch off afterwards.", medications: "Daily multivitamin.", pregnant: "No", sleep: "4" }, consentSignedName: "Rosa Lindqvist", consentSignedAt: daysAgo(21), consentAi: true, consentSms: true, consentEmail: true, completedAt: daysAgo(21), createdAt: daysAgo(23) } });
    await prisma.clientSession.create({ data: { clientId: rosa.id, practitionerId: pid, sessionDate: daysAgo(20), notes: "First visit. Talked through her shift pattern and evenings. Runs warm, dry skin. Tongue slightly red at the tip. Agreed a wind-down hour and a calming evening tea.", summary: "Shift work is breaking her evenings. Agreed a wind-down hour and an evening tea. Review in three weeks.", followUpDate: daysAgo(-1), resourcesShared: [] } });
    await prisma.protocol.create({ data: { clientId: rosa.id, practitionerId: pid, title: "Evenings after a night shift", intro: "Rosa, here's the plan we talked about. Small steps, and tell me how it goes.", status: "shared", sharedAt: daysAgo(20), reviewDate: daysAgo(-6), items: [
      { kind: "herb", name: "Chamomile", preparation: "Tea", dose: "[PLACEHOLDER: dose you set]", timing: "An hour before bed", duration: "Until we review", notes: "Cover the cup while it steeps.", sources: [] },
      { kind: "herb", name: "Lemon balm", preparation: "Tea, with the chamomile", dose: "[PLACEHOLDER: dose you set]", timing: "An hour before bed", duration: "Until we review", notes: "", sources: [] },
      { kind: "lifestyle", name: "Wind-down hour", timing: "After you get home", notes: "Lights low, phone in the kitchen, a warm shower.", sources: [] },
    ] } });
    await prisma.portalMessage.createMany({ data: [
      { clientId: rosa.id, practitionerId: pid, body: "Hi Rosa, how have the evenings been this week?", createdAt: daysAgo(7), readAt: daysAgo(7) },
      { clientId: rosa.id, practitionerId: pid, fromClient: true, body: "Better on my days off. The tea helps but I still wake at 4.", createdAt: daysAgo(1) },
    ] });
    const tom = await prisma.client.create({ data: { practitionerId: pid, name: "Tomás Reyes", email: "tomas@example.test", stage: "booked", tags: ["digestion"], goals: "Bloating after meals for a year.", portalToken: tok(), createdAt: daysAgo(4) } });
    await prisma.intakeResponse.create({ data: { clientId: tom.id, practitionerId: pid, title: "Functional wellness intake", questions: qs, consentText: consent, token: tok(), status: "sent", createdAt: daysAgo(3) } });
    const ada = await prisma.client.create({ data: { practitionerId: pid, name: "Ada Okafor", email: "ada@example.test", stage: "active", tags: ["energy"], goals: "Tired all the time since the winter.", medications: "Warfarin, prescribed by her doctor.", aiConsent: false, portalToken: tok(), lastContactAt: daysAgo(2), createdAt: daysAgo(10) } });
    await prisma.intakeResponse.create({ data: { clientId: ada.id, practitionerId: pid, title: "General wellness intake", questions: qs, consentText: consent, token: tok(), status: "completed", answers: { goals: "Tired all the time. Sometimes short of breath on the stairs.", medications: "Warfarin from my doctor.", pregnant: "No", sleep: "6" }, consentSignedName: "Ada Okafor", consentSignedAt: daysAgo(2), completedAt: daysAgo(2), redFlags: ["Trouble breathing", "High-interaction medicine listed"], createdAt: daysAgo(5) } });
    const june = await prisma.client.create({ data: { practitionerId: pid, name: "June Park", email: "june@example.test", stage: "lead", tags: ["from my page"], emailOptIn: true, goals: "Asked about herbal support during perimenopause.", createdAt: daysAgo(1) } });
    await prisma.portalMessage.create({ data: { clientId: june.id, practitionerId: pid, fromClient: true, body: "Hello, I found your page. I'd like some herbal support during perimenopause, mostly for sleep and hot flushes. Do you see people online?", createdAt: daysAgo(1) } });
    await prisma.client.create({ data: { practitionerId: pid, name: "Hal Brennan", stage: "past", goals: "Seasonal allergies; finished a spring protocol.", lastContactAt: daysAgo(120), createdAt: daysAgo(200) } });
    await prisma.practiceEvent.createMany({ data: [
      { practitionerId: pid, clientId: rosa.id, actor: "practitioner", action: "Shared protocol \"Evenings after a night shift\" in the client's portal", createdAt: daysAgo(20) },
      { practitionerId: pid, clientId: ada.id, actor: "client", action: "Completed intake \"General wellness intake\" and signed consent as Ada Okafor", detail: "Needs a look: Trouble breathing, High-interaction medicine listed", createdAt: daysAgo(2) },
      { practitionerId: pid, clientId: rosa.id, actor: "client", action: "Wrote a message in their portal", createdAt: daysAgo(1) },
    ] });
  }

  await prisma.announcement.create({ data: { title: "The Reading Room is open at all hours", body: "Take a seat whenever you study. Live presence is coming soon.", audience: "all" } });
  console.log(`  people: ${accounts.length} local accounts (see .local/ACCOUNTS.md)`);
  console.log("Done.");
}

main().then(() => prisma.$disconnect()).catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
