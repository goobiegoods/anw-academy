"use server";
/**
 * Server actions for The Office (admin). Every action checks admin rights,
 * validates its input, writes, refreshes the site, and returns to the page
 * with ?saved=1. Nothing here is reachable by students.
 */
import { revalidatePath, revalidateTag } from "next/cache";
import { TAGS } from "@/lib/cache-tags";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { getAdminUser } from "@/lib/admin";
import { COPY, type CopyKey } from "@/lib/copy-registry";
import { FLAG_DEFAULTS, type FlagKey } from "@/lib/flags-registry";
import { PLOTS } from "@/lib/world/scene";
import { PLANTS } from "@/lib/world/plants";
import { issuePortable } from "@/lib/credentials";
import type { LessonCard, QuizQuestion } from "@/lib/lesson-types";
import { PART_IDS } from "@/lib/anw-lesson/logic";
import { validateAnwLesson } from "@/lib/anw-lesson/validate";

/** Send the person back to the page they were on, with a plain explanation. */
async function bad(msg: string): Promise<never> {
  const ref = (await headers()).get("referer");
  let back = "/admin";
  try { if (ref) { const u = new URL(ref); u.searchParams.delete("saved"); u.searchParams.delete("error"); back = u.pathname + (u.search ? u.search : ""); } } catch {}
  redirect(`${back}${back.includes("?") ? "&" : "?"}error=${encodeURIComponent(msg)}`);
}

async function admin() {
  const u = await getAdminUser();
  if (!u) throw new Error("Administrator access required.");
  return u;
}
const s = (f: FormData, k: string, max = 20000) => String(f.get(k) ?? "").trim().slice(0, max);
const opt = (f: FormData, k: string, max = 20000) => { const v = s(f, k, max); return v ? v : null; };
const int = (f: FormData, k: string, d = 0) => { const n = parseInt(s(f, k), 10); return Number.isFinite(n) ? n : d; };
const on = (f: FormData, k: string) => f.get(k) === "on";
const lines = (v: string) => v.split("\n").map((x) => x.trim()).filter(Boolean);
const slugify = (t: string) => t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
function done(path: string, extra = ""): never {
  /* Expire the shared cached reads at once, so the site shows the change on the next visit. */
  for (const t of Object.values(TAGS)) revalidateTag(t, { expire: 0 });
  revalidatePath("/", "layout");
  redirect(`${path}${path.includes("?") ? "&" : "?"}saved=1${extra}`);
}

/* ---------- Words on the site ---------- */
export async function saveCopy(f: FormData) {
  const u = await admin();
  const group = s(f, "_group");
  for (const [key, entry] of Object.entries(COPY)) {
    if (!f.has(`copy:${key}`)) continue;
    const value = String(f.get(`copy:${key}`) ?? "").replace(/\r\n/g, "\n").trim();
    if (!value || value === entry.default.trim()) await prisma.siteCopy.deleteMany({ where: { key } });
    else await prisma.siteCopy.upsert({ where: { key }, update: { value, updatedBy: u.email }, create: { key, value, updatedBy: u.email } });
  }
  done(`/admin/site${group ? `?group=${encodeURIComponent(group)}` : ""}`);
}
export async function resetCopy(f: FormData) {
  await admin();
  const key = s(f, "key") as CopyKey;
  if (COPY[key]) await prisma.siteCopy.deleteMany({ where: { key } });
  done(`/admin/site?group=${encodeURIComponent(s(f, "_group"))}`);
}

/* ---------- Switches ---------- */
export async function saveFlag(f: FormData) {
  await admin();
  const key = s(f, "key") as FlagKey;
  if (!FLAG_DEFAULTS[key]) return bad("Unknown switch.");
  const data = {
    enabled: on(f, "enabled"),
    rolloutPercent: Math.max(0, Math.min(100, int(f, "rolloutPercent", 100))),
    roles: s(f, "roles").split(",").map((x) => x.trim().toUpperCase()).filter((x) => ["STUDENT", "MENTOR", "PRACTITIONER", "ADMIN"].includes(x)),
    allowlist: s(f, "allowlist").split(/[,\n]/).map((x) => x.trim().toLowerCase()).filter((x) => x.includes("@")),
  };
  await prisma.featureFlag.upsert({ where: { key }, update: data, create: { key, ...data } });
  done(`/admin/switches#${key}`);
}

/* ---------- Schools ---------- */
export async function saveSchool(f: FormData) {
  await admin();
  const id = s(f, "id");
  const name = s(f, "name", 160);
  if (!name) return bad("A school needs a name.");
  const placeKey = opt(f, "placeKey");
  if (placeKey && !PLOTS[placeKey]) return bad("Unknown place in the garden.");
  if (placeKey) {
    const taken = await prisma.school.findFirst({ where: { placeKey, NOT: id ? { id } : undefined } });
    if (taken) return bad(`${PLOTS[placeKey].name} already belongs to ${taken.name}.`);
  }
  const data = {
    name,
    description: s(f, "description", 4000) || name,
    numeral: opt(f, "numeral", 8),
    catalogueNo: opt(f, "catalogueNo", 12),
    tagline: opt(f, "tagline", 600),
    placeKey,
    placeName: opt(f, "placeName", 120),
    isHeart: on(f, "isHeart"),
    published: on(f, "published"),
    order: int(f, "order", 99),
  };
  if (data.isHeart) await prisma.school.updateMany({ where: { NOT: id ? { id } : undefined }, data: { isHeart: false } });
  if (id) {
    await prisma.school.update({ where: { id }, data });
    done(`/admin/schools/${id}`);
  }
  const slug = slugify(s(f, "slug") || name);
  if (await prisma.school.findUnique({ where: { slug } })) return bad("A school with that web address already exists.");
  const created = await prisma.school.create({ data: { ...data, slug, color: "#2d5240", accent: "#D9B565", icon: "Leaf" } });
  done(`/admin/schools/${created.id}`);
}
export async function deleteSchool(f: FormData) {
  await admin();
  const id = s(f, "id");
  const courses = await prisma.course.count({ where: { schoolId: id } });
  if (courses) return bad("Move or remove this school's courses first, or hide the school instead.");
  await prisma.$transaction([prisma.department.deleteMany({ where: { schoolId: id } }), prisma.school.delete({ where: { id } })]);
  done("/admin/schools");
}

/* ---------- Courses, modules, letters ---------- */
export async function saveCourse(f: FormData) {
  await admin();
  const id = s(f, "id");
  const title = s(f, "title", 200);
  if (!title) return bad("A course needs a title.");
  const price = opt(f, "stripePriceId", 120);
  if (price && !/^price_[a-zA-Z0-9]+$/.test(price)) return bad("A Stripe price looks like price_123abc.");
  const data = {
    title,
    description: s(f, "description", 4000) || title,
    level: Math.max(1, Math.min(4, int(f, "level", 1))),
    estimatedHours: Math.max(0, int(f, "estimatedHours", 10)),
    wuValue: Math.max(0, int(f, "wuValue", 10)),
    status: s(f, "status") === "draft" ? "draft" : "published",
    order: int(f, "order", 99),
    tuitionLabel: opt(f, "tuitionLabel", 200),
    stripePriceId: price,
    schoolId: s(f, "schoolId"),
  };
  if (id) {
    await prisma.course.update({ where: { id }, data });
    done(`/admin/courses/${id}`);
  }
  const slug = slugify(s(f, "slug") || title);
  if (await prisma.course.findUnique({ where: { slug } })) return bad("A course with that web address already exists.");
  const c = await prisma.course.create({ data: { ...data, slug } });
  done(`/admin/courses/${c.id}`);
}

export async function addModule(f: FormData) {
  await admin();
  const courseId = s(f, "courseId");
  const title = s(f, "title", 200);
  if (!title) return bad("A module needs a title.");
  const order = (await prisma.module.count({ where: { courseId } })) + 1;
  const m = await prisma.module.create({ data: { courseId, title, order, description: `Module ${order}.` } });
  await prisma.assignment.create({ data: { courseId, moduleId: m.id, title: `${title}: your letter back`, prompt: `Write to your mentor about ${title}. Tell them what you noticed, what you tried, and what you're still unsure of.`, wuValue: 5 } });
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][order - 1] ?? String(order);
  await prisma.collectible.create({ data: { key: `seal-${m.id}`, kind: "seal", title: `Module ${roman} · ${title}`, artKey: "seal:#a8582e", sourceType: "module", sourceId: m.id, order: 100 + order } });
  done(`/admin/courses/${courseId}#modules`);
}
export async function saveModule(f: FormData) {
  await admin();
  const id = s(f, "id");
  const m = await prisma.module.update({ where: { id }, data: { title: s(f, "title", 200), order: int(f, "order", 1) } });
  done(`/admin/courses/${m.courseId}#modules`);
}
export async function deleteModule(f: FormData) {
  await admin();
  const id = s(f, "id");
  const m = await prisma.module.findUnique({ where: { id }, include: { _count: { select: { lessons: true } } } });
  if (!m) return bad("Module not found.");
  if (m._count.lessons) return bad("Remove the module's lessons first.");
  await prisma.collectible.deleteMany({ where: { sourceType: "module", sourceId: id } });
  await prisma.assignment.deleteMany({ where: { moduleId: id, submissions: { none: {} } } });
  await prisma.module.delete({ where: { id } });
  done(`/admin/courses/${m.courseId}#modules`);
}
export async function saveAssignment(f: FormData) {
  await admin();
  const id = s(f, "id");
  const a = await prisma.assignment.update({ where: { id }, data: { title: s(f, "title", 200), prompt: s(f, "prompt", 6000), wuValue: Math.max(0, int(f, "wuValue", 5)) } });
  done(`/admin/courses/${a.courseId}#letters`);
}

const PLACEHOLDER_Q = (n: number): QuizQuestion => ({ q: `[PLACEHOLDER: question ${n}]`, opts: ["[option A]", "[option B]", "[option C]", "[option D]"], correct: "a", explanation: "[PLACEHOLDER: why the answer is right]" });

export async function addLesson(f: FormData) {
  await admin();
  const moduleId = s(f, "moduleId");
  const title = s(f, "title", 240);
  if (!title) return bad("A lesson needs a title.");
  const mod = await prisma.module.findUnique({ where: { id: moduleId } });
  if (!mod) return bad("Module not found.");
  const order = (await prisma.lesson.count({ where: { moduleId } })) + 1;
  const content: { cards: LessonCard[] } = { cards: [
    { type: "objectives", title: "In this letter", items: ["[PLACEHOLDER: what the student will be able to do]"] },
    { type: "hook", title: "Beginning", subtitle: "", body: "[PLACEHOLDER: the opening of the letter]" },
    { type: "teaching", title: "The teaching", part: 1, body: "[PLACEHOLDER: the teaching]" },
    { type: "reflection", prompt: "[PLACEHOLDER: something to reflect on]", quizQuestions: [PLACEHOLDER_Q(1), PLACEHOLDER_Q(2), PLACEHOLDER_Q(3)] },
  ] };
  const l = await prisma.lesson.create({ data: { moduleId, title, order, content: JSON.stringify(content), objectives: [], keyTerms: [], printedNotes: [] } });
  await prisma.quiz.create({ data: { courseId: mod.courseId, lessonId: l.id, title: `${title} — Lesson Quiz`, type: "lesson", passingScore: 70, wuValue: 1, questionCount: 3, cooldownHours: 0 } });
  await prisma.collectible.create({ data: { key: `plate-${l.id}`, kind: "plate", title: "Calendula", latinName: "Calendula officinalis", artKey: "daisy:#d9893a", sourceType: "lesson", sourceId: l.id, order } });
  done(`/admin/lessons/${l.id}`);
}
export async function deleteLesson(f: FormData) {
  await admin();
  const id = s(f, "id");
  const l = await prisma.lesson.findUnique({ where: { id }, include: { module: true, _count: { select: { lessonProgress: true } } } });
  if (!l) return bad("Lesson not found.");
  if (l._count.lessonProgress) return bad("Students have already studied this lesson; it can't be removed. Edit it instead.");
  await prisma.$transaction([
    prisma.question.deleteMany({ where: { quiz: { lessonId: id } } }),
    prisma.quiz.deleteMany({ where: { lessonId: id } }),
    prisma.collectible.deleteMany({ where: { sourceType: "lesson", sourceId: id } }),
    prisma.lecture.updateMany({ where: { lessonId: id }, data: { lessonId: null } }),
    prisma.lessonTranslation.deleteMany({ where: { lessonId: id } }),
    prisma.lesson.delete({ where: { id } }),
  ]);
  done(`/admin/courses/${l.module.courseId}#modules`);
}

function readQuestions(f: FormData, p: string): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (let j = 0; j < 20; j++) {
    if (!f.has(`${p}.q${j}.q`)) continue;
    if (on(f, `${p}.q${j}.remove`)) continue;
    const q = s(f, `${p}.q${j}.q`, 1000);
    const opts = lines(s(f, `${p}.q${j}.opts`, 4000)).slice(0, 4);
    if (!q || opts.length !== 4) continue;
    const c = s(f, `${p}.q${j}.correct`).toLowerCase();
    out.push({ q, opts, correct: ["a", "b", "c", "d"].includes(c) ? c : "a", explanation: s(f, `${p}.q${j}.explanation`, 2000) });
  }
  return out;
}

export async function saveLesson(f: FormData) {
  await admin();
  const id = s(f, "id");
  const lesson = await prisma.lesson.findUnique({ where: { id } });
  if (!lesson) return bad("Lesson not found.");
  const cards: LessonCard[] = [];
  for (let i = 0; i < 60; i++) {
    const p = `c${i}`;
    const type = s(f, `${p}.type`);
    if (!type || on(f, `${p}.remove`)) continue;
    switch (type) {
      case "objectives": cards.push({ type, title: s(f, `${p}.title`) || "In this letter", items: lines(s(f, `${p}.items`)) }); break;
      case "hook": cards.push({ type, title: s(f, `${p}.title`), subtitle: s(f, `${p}.subtitle`), body: s(f, `${p}.body`) }); break;
      case "teaching": cards.push({ type, title: s(f, `${p}.title`), part: int(f, `${p}.part`, 1), body: s(f, `${p}.body`) }); break;
      case "deeper": cards.push({ type, title: s(f, `${p}.title`), body: s(f, `${p}.body`) }); break;
      case "quote": cards.push({ type, title: s(f, `${p}.title`), quote: s(f, `${p}.quote`), source: s(f, `${p}.source`), context: s(f, `${p}.context`) }); break;
      case "vocabulary": cards.push({ type, title: s(f, `${p}.title`) || "Words to know", terms: lines(s(f, `${p}.terms`)).map((l) => { const k = l.indexOf(":"); return { name: (k > 0 ? l.slice(0, k) : l).trim(), definition: (k > 0 ? l.slice(k + 1) : "").trim() }; }) }); break;
      case "clinical": cards.push({ type, title: s(f, `${p}.title`), scenario: s(f, `${p}.scenario`), body: s(f, `${p}.body`) }); break;
      case "principle": cards.push({ type, text: s(f, `${p}.text`, 600) }); break;
      case "quiz": cards.push({ type, title: s(f, `${p}.title`), questions: readQuestions(f, p) }); break;
      case "reflection": cards.push({ type, prompt: s(f, `${p}.prompt`), quizQuestions: readQuestions(f, p) }); break;
    }
  }
  const add = s(f, "addCard");
  if (add === "teaching") cards.splice(Math.max(cards.findIndex((c) => c.type === "reflection"), 0) || cards.length, 0, { type: "teaching", title: "[New section]", part: 1, body: "" });
  if (add === "question") { const r = cards.find((c) => c.type === "reflection"); if (r && r.type === "reflection") r.quizQuestions.push(PLACEHOLDER_Q(r.quizQuestions.length + 1)); }
  const reflection = cards.find((c) => c.type === "reflection");
  if (!reflection || reflection.type !== "reflection" || reflection.quizQuestions.length < 3) return bad("Every letter needs its examination: keep at least three complete questions (four options each).");
  const video = opt(f, "videoUrl", 500);
  await prisma.lesson.update({
    where: { id },
    data: { title: s(f, "title", 240) || lesson.title, letterIntro: opt(f, "letterIntro", 8000), printedNotes: lines(s(f, "printedNotes", 4000)), videoUrl: video, order: int(f, "order", lesson.order), content: JSON.stringify({ cards }) },
  });
  done(`/admin/lessons/${id}`);
}

/* ---------- Plates & seals ---------- */
export async function saveCollectible(f: FormData) {
  await admin();
  const key = s(f, "key");
  const art = s(f, "artKey", 60);
  if (!/^[a-z]+:#[0-9a-fA-F]{6}$/.test(art)) return bad("Choose a drawing.");
  const old = await prisma.collectible.findUnique({ where: { key } });
  if (!old) return bad("Plate not found.");
  let title = s(f, "title", 160), latinName = opt(f, "latinName", 160);
  const plant = PLANTS.find((p) => p.art === art);
  /* Choosing another plant renames the plate, unless the name was changed by hand at the same time. */
  if (plant && art !== old.artKey && title === old.title && latinName === old.latinName) { title = plant.common; latinName = plant.latin; }
  await prisma.collectible.update({ where: { key }, data: { title, latinName, artKey: art, note: opt(f, "note", 400) } });
  done(`/admin/collection?course=${encodeURIComponent(s(f, "_course"))}#${key}`);
}

/* ---------- Lectures & calendar ---------- */
export async function saveLecture(f: FormData) {
  await admin();
  const id = s(f, "id");
  const kind = s(f, "kind") === "live" ? "live" : "recorded";
  const when = opt(f, "scheduledAt");
  const scheduledAt = when ? new Date(when) : null;
  if (kind === "live" && (!scheduledAt || isNaN(scheduledAt.getTime()))) return bad("A live lecture needs a date and time.");
  const data = {
    title: s(f, "title", 200), lecturer: opt(f, "lecturer", 160), schoolId: opt(f, "schoolId"), lessonId: opt(f, "lessonId"),
    kind, status: kind === "recorded" ? "archived" : (s(f, "status") || "scheduled"), scheduledAt,
    mediaUrl: opt(f, "mediaUrl", 500), streamUrl: opt(f, "streamUrl", 500), summary: opt(f, "summary", 2000), published: on(f, "published"),
  };
  if (!data.title) return bad("A lecture needs a title.");
  const lecture = id ? await prisma.lecture.update({ where: { id }, data }) : await prisma.lecture.create({ data });
  if (kind === "live" && scheduledAt) {
    const ev = await prisma.event.findFirst({ where: { lectureId: lecture.id } });
    const evData = { kind: "lecture", title: `Evening lecture: ${lecture.title}`, description: lecture.summary, startsAt: scheduledAt, placeKey: "reading-room", lectureId: lecture.id, published: lecture.published };
    if (ev) await prisma.event.update({ where: { id: ev.id }, data: evData }); else await prisma.event.create({ data: evData });
  }
  done(`/admin/calendar/lectures/${lecture.id}`);
}
export async function archiveLecture(f: FormData) {
  await admin();
  const id = s(f, "id");
  await prisma.lecture.update({ where: { id }, data: { status: "archived", kind: "recorded" } });
  done(`/admin/calendar/lectures/${id}`);
}
export async function deleteLecture(f: FormData) {
  await admin();
  const id = s(f, "id");
  await prisma.event.deleteMany({ where: { lectureId: id } });
  await prisma.lecture.delete({ where: { id } });
  done("/admin/calendar");
}
export async function saveEvent(f: FormData) {
  await admin();
  const id = s(f, "id");
  const startsAt = new Date(s(f, "startsAt"));
  if (isNaN(startsAt.getTime())) return bad("Choose a date and time.");
  const data = { kind: ["lecture", "circle", "commons"].includes(s(f, "kind")) ? s(f, "kind") : "commons", title: s(f, "title", 200), description: opt(f, "description", 2000), startsAt, placeKey: opt(f, "placeKey") ?? "reading-room", circleId: opt(f, "circleId"), published: on(f, "published") };
  if (!data.title) return bad("An event needs a title.");
  if (id) await prisma.event.update({ where: { id }, data }); else await prisma.event.create({ data });
  done("/admin/calendar");
}
export async function deleteEvent(f: FormData) {
  await admin();
  await prisma.event.delete({ where: { id: s(f, "id") } });
  done("/admin/calendar");
}

/* ---------- Study circles ---------- */
export async function saveCircle(f: FormData) {
  await admin();
  const id = s(f, "id");
  const data = { title: s(f, "title", 200), description: opt(f, "description", 2000), schoolId: opt(f, "schoolId"), schedule: s(f, "schedule", 200) || "[PLACEHOLDER: schedule]", capacity: Math.max(1, int(f, "capacity", 12)), open: on(f, "open") };
  if (!data.title) return bad("A circle needs a name.");
  if (id) await prisma.studyCircle.update({ where: { id }, data }); else await prisma.studyCircle.create({ data });
  done("/admin/circles");
}
export async function deleteCircle(f: FormData) {
  await admin();
  const id = s(f, "id");
  await prisma.event.deleteMany({ where: { circleId: id } });
  await prisma.studyCircle.delete({ where: { id } });
  done("/admin/circles");
}
export async function removeMember(f: FormData) {
  await admin();
  await prisma.circleMembership.delete({ where: { id: s(f, "id") } });
  done("/admin/circles");
}

/* ---------- Mentors ---------- */
export async function makeMentor(f: FormData) {
  await admin();
  const email = s(f, "email").toLowerCase();
  const u = await prisma.user.findUnique({ where: { email } });
  if (!u) return bad("No one with that email has an account yet. Ask them to create one first.");
  if (u.role === "ADMIN") return bad("That account is an administrator.");
  await prisma.user.update({ where: { id: u.id }, data: { role: "MENTOR" } });
  done("/admin/mentors");
}
export async function assignStudent(f: FormData) {
  await admin();
  const mentorId = s(f, "mentorId");
  const who = s(f, "student");
  const student = await prisma.user.findFirst({ where: { OR: [{ email: who.toLowerCase() }, { studentId: who.toUpperCase() }] } });
  if (!student) return bad("No student with that email or student number.");
  await prisma.mentorAssignment.updateMany({ where: { studentId: student.id, NOT: { mentorId } }, data: { active: false } });
  await prisma.mentorAssignment.upsert({ where: { mentorId_studentId: { mentorId, studentId: student.id } }, update: { active: true }, create: { mentorId, studentId: student.id } });
  done("/admin/mentors");
}
export async function unassignStudent(f: FormData) {
  await admin();
  await prisma.mentorAssignment.update({ where: { id: s(f, "id") }, data: { active: false } });
  done("/admin/mentors");
}
export async function retireMentor(f: FormData) {
  await admin();
  const id = s(f, "id");
  await prisma.mentorAssignment.updateMany({ where: { mentorId: id }, data: { active: false } });
  await prisma.user.update({ where: { id }, data: { role: "STUDENT" } });
  done("/admin/mentors");
}

/* ---------- The register ---------- */
export async function revokeDiploma(f: FormData) {
  await admin();
  const id = s(f, "id");
  const reason = s(f, "reason", 500);
  if (!reason) return bad("Write down why, for the record.");
  await prisma.studentCertification.update({ where: { id }, data: { revokedAt: new Date(), revokedReason: reason } });
  await prisma.issuedCredential.updateMany({ where: { studentCertificationId: id, revokedAt: null }, data: { revokedAt: new Date() } });
  done("/admin/register");
}
export async function restoreDiploma(f: FormData) {
  await admin();
  await prisma.studentCertification.update({ where: { id: s(f, "id") }, data: { revokedAt: null, revokedReason: null } });
  done("/admin/register");
}
export async function issuePortableCopy(f: FormData) {
  await admin();
  try { await issuePortable(s(f, "id"), process.env.ANW_PUBLIC_ORIGIN); } catch (e) { return bad(e instanceof Error ? e.message : "Could not issue."); }
  done("/admin/register");
}

/* ---------- Admissions ---------- */
export async function writeAcceptance(f: FormData) {
  await admin();
  const id = s(f, "id");
  await prisma.application.update({ where: { id }, data: { status: "ACCEPTED", reviewedAt: new Date(), acceptanceNote: opt(f, "note", 6000) } });
  done(`/admin/applications/${id}`);
}


/* ---------- Lessons written to the ANW lesson standard ---------- */
export async function saveAnwLesson(f: FormData) {
  await admin();
  const id = s(f, "id");
  const lesson = await prisma.lesson.findUnique({ where: { id } });
  if (!lesson) return bad("Lesson not found.");
  let doc: Record<string, unknown>;
  try { doc = JSON.parse(lesson.content); } catch { return bad("This lesson's stored document could not be read."); }
  const meta = { ...(doc.meta as Record<string, unknown>), title: s(f, "meta.title", 240), subtitle: s(f, "meta.subtitle", 400) };
  const sections: Record<string, string> = { ...(doc.sections as Record<string, string>) };
  for (const part of PART_IDS) { const v = String(f.get(`section.${part}`) ?? ""); if (v.trim()) sections[part] = v.slice(0, 200_000); }
  let data: unknown, exam: unknown;
  try { data = JSON.parse(String(f.get("data") ?? "")); } catch { return bad("The lesson data is not valid JSON."); }
  try { exam = JSON.parse(String(f.get("exam") ?? "")); } catch { return bad("The examination is not valid JSON."); }
  const next = { ...doc, meta, sections, data, exam };
  const problems = validateAnwLesson(next);
  if (problems.length) return bad(problems.slice(0, 4).join(" "));
  await prisma.lesson.update({ where: { id }, data: { title: s(f, "title", 240) || lesson.title, content: JSON.stringify(next) } });
  done(`/admin/lessons/${id}`);
}

/* ---------- Enrolment requests (from a new student's arrival or a course page) ---------- */
export async function enrolFromRequest(f: FormData) {
  await admin();
  const id = s(f, "id", 100);
  const ticket = await prisma.supportMessage.findUnique({ where: { id } });
  if (!ticket || !ticket.subject.startsWith("Enrolment request: ")) return bad("That request was not found.");
  const courseId = ticket.message.match(/\(course ([0-9a-zA-Z-]{8,64})\)/)?.[1];
  const [user, course] = await Promise.all([
    ticket.userId ? prisma.user.findUnique({ where: { id: ticket.userId } }) : prisma.user.findUnique({ where: { email: ticket.email.toLowerCase() } }),
    courseId ? prisma.course.findFirst({ where: { id: courseId, status: "published" } }) : null,
  ]);
  if (!user || user.role !== "STUDENT") return bad("No student account matches this request.");
  if (!course) return bad("The requested course isn't published.");
  await prisma.$transaction([
    prisma.enrollment.upsert({ where: { userId_courseId: { userId: user.id, courseId: course.id } }, update: { status: "active" }, create: { userId: user.id, courseId: course.id } }),
    prisma.supportMessage.update({ where: { id }, data: { status: "resolved", resolvedAt: new Date() } }),
  ]);
  done("/admin");
}
