import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

/**
 * Arrival: the few steps between "account created" and "first letter open".
 * Stored in StudentProfile.preferences.onboarding (no migration). Everything
 * here is the student's own choice; nothing is inferred or awarded.
 */
export type Rhythm = "light" | "steady" | "devoted";
export type StudyHour = "dawn" | "day" | "dusk" | "night";
export type Pathway = "personal" | "practitioner" | "entrepreneur";

export type Onboarding = {
  v: 1;
  schoolSlug?: string;
  rhythm?: Rhythm;
  hour?: StudyHour;
  pathway?: Pathway;
  plannedAt?: string;
  firstLetterReadAt?: string;
  enrolRequestedAt?: string;
  requestedCourseId?: string;
  completedAt?: string;
};

export const RHYTHMS: Record<Rhythm, { label: string; hours: string; lettersPerWeek: number; note: string }> = {
  light: { label: "A letter a week", hours: "2 to 3 hours a week", lettersPerWeek: 1, note: "Unhurried. Fits beside a full life." },
  steady: { label: "Two letters a week", hours: "4 to 6 hours a week", lettersPerWeek: 2, note: "The pace most students keep." },
  devoted: { label: "Three letters a week", hours: "7 or more hours a week", lettersPerWeek: 3, note: "For a season when this comes first." },
};

export const HOURS: Record<StudyHour, { label: string; line: string }> = {
  dawn: { label: "At dawn", line: "Before the house wakes." },
  day: { label: "In the day", line: "A quiet hour between things." },
  dusk: { label: "At dusk", line: "When the lanterns come on." },
  night: { label: "At night", line: "After everything else is done." },
};

export const PATHWAYS: Record<Pathway, { label: string; line: string }> = {
  personal: { label: "For myself and my family", line: "Learn deeply, for your own life and the people you love." },
  practitioner: { label: "To practise", line: "Work toward the Academy diploma and see clients." },
  entrepreneur: { label: "To build a wellness business", line: "Learn the craft and the business around it." },
};

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

export async function getOnboarding(userId: string): Promise<Onboarding> {
  const p = await prisma.studentProfile.findUnique({ where: { userId }, select: { preferences: true } });
  const prefs = isObj(p?.preferences) ? p.preferences : {};
  const o = isObj(prefs.onboarding) ? (prefs.onboarding as Onboarding) : null;
  return o && o.v === 1 ? o : { v: 1 };
}

/** Merge into the onboarding record, keeping every other preference as it was. */
export async function saveOnboarding(userId: string, patch: Partial<Onboarding>) {
  const p = await prisma.studentProfile.findUnique({ where: { userId }, select: { preferences: true } });
  const prefs = isObj(p?.preferences) ? p.preferences : {};
  const prev = isObj(prefs.onboarding) ? (prefs.onboarding as Onboarding) : { v: 1 as const };
  const next = { ...prefs, onboarding: { ...prev, ...patch, v: 1 } } as Prisma.InputJsonValue;
  await prisma.studentProfile.upsert({ where: { userId }, update: { preferences: next }, create: { userId, preferences: next } });
}

/** The first published course of a school, with its first lesson. */
export async function firstCourseOf(schoolSlug: string) {
  return prisma.course.findFirst({
    where: { status: "published", school: { slug: schoolSlug } },
    orderBy: { order: "asc" },
    include: {
      school: true,
      modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, letterIntro: true, content: true } } } },
    },
  });
}

export const enrolSubject = (courseTitle: string) => `Enrolment request: ${courseTitle}`;

/** An open enrolment request this student sent for this course, if any. */
export async function openEnrolRequest(userId: string, courseTitle: string) {
  return prisma.supportMessage.findFirst({
    where: { userId, subject: enrolSubject(courseTitle), status: "open" },
    orderBy: { createdAt: "desc" },
    select: { id: true, createdAt: true },
  });
}

/** Ask the Registrar to enrol, once. Returns when it was asked. */
export async function requestEnrolment(user: { id: string; name: string; email: string }, course: { id: string; title: string }) {
  const existing = await openEnrolRequest(user.id, course.title);
  if (existing) return existing.createdAt;
  const m = await prisma.supportMessage.create({
    data: {
      userId: user.id,
      name: user.name,
      email: user.email,
      subject: enrolSubject(course.title),
      message: `Please enrol me in ${course.title} (course ${course.id}).`,
    },
  });
  return m.createdAt;
}

/** Pull the course id back out of an enrolment request. */
export function courseIdFromRequest(message: string): string | null {
  return message.match(/\(course ([0-9a-zA-Z-]{8,64})\)/)?.[1] ?? null;
}

const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

/** A plain, honest plan: dates come only from letter counts and the pace chosen. */
export function studyPlan(opts: { rhythm: Rhythm; firstCourseLetters: number; schoolCourses: number; lettersPerCourse: number; start?: Date }) {
  const start = opts.start ?? new Date();
  const per = RHYTHMS[opts.rhythm].lettersPerWeek;
  const firstWeeks = Math.max(1, Math.ceil(opts.firstCourseLetters / per));
  const allLetters = Math.max(opts.firstCourseLetters, opts.schoolCourses * opts.lettersPerCourse);
  const allWeeks = Math.max(firstWeeks, Math.ceil(allLetters / per));
  return {
    perWeek: per,
    firstWeeks,
    firstCourseDone: addDays(start, firstWeeks * 7),
    diplomaWeeks: allWeeks,
    diplomaBy: addDays(start, allWeeks * 7),
    firstSeal: addDays(start, Math.ceil(Math.min(3, opts.firstCourseLetters) / per) * 7),
  };
}

export type ArrivalStep = { key: string; label: string; done: boolean; href: string; cta: string };

/** The arrival checklist shown in the Study until the first letter is finished. */
export function arrivalSteps(o: Onboarding, s: { enrolled: boolean; firstLessonDone: boolean; firstLessonHref: string | null }): ArrivalStep[] {
  return [
    { key: "account", label: "Create your account", done: true, href: "/dashboard/profile", cta: "Your record" },
    { key: "school", label: "Choose your school", done: !!o.schoolSlug, href: "/dashboard/welcome?step=school", cta: "Choose" },
    { key: "plan", label: "Set your study rhythm", done: !!o.plannedAt, href: "/dashboard/welcome?step=rhythm", cta: "Set it" },
    { key: "taste", label: "Read the opening of your first letter", done: !!o.firstLetterReadAt, href: "/dashboard/welcome?step=letter", cta: "Read it" },
    { key: "enrol", label: "Open your first course", done: s.enrolled, href: s.enrolled ? "/dashboard/courses" : "/dashboard/welcome?step=letter", cta: o.enrolRequestedAt ? "Requested" : "Open it" },
    { key: "first", label: "Finish your first letter", done: s.firstLessonDone, href: s.firstLessonHref ?? "/dashboard/courses", cta: "Begin" },
  ];
}
