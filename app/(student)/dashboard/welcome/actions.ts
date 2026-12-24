"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { freeLetterOpen } from "@/lib/free-letter";
import { getSchools } from "@/lib/schools";
import { firstCourseOf, getOnboarding, requestEnrolment, saveOnboarding, HOURS, PATHWAYS, RHYTHMS, type Pathway, type Rhythm, type StudyHour } from "@/lib/onboarding";

async function student() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
const val = (f: FormData, k: string) => String(f.get(k) ?? "").trim().slice(0, 80);

export async function chooseSchool(f: FormData) {
  const user = await student();
  const slug = val(f, "school");
  if (!(await getSchools()).some((s) => s.slug === slug)) redirect("/dashboard/welcome?step=school&error=school");
  await saveOnboarding(user.id, { schoolSlug: slug });
  redirect("/dashboard/welcome?step=rhythm");
}

export async function chooseRhythm(f: FormData) {
  const user = await student();
  /* The pace arrives from the slider (1 to 3); older forms sent its name. */
  const paces: Rhythm[] = ["light", "steady", "devoted"];
  const rhythm = (paces[Number(val(f, "pace")) - 1] ?? val(f, "rhythm")) as Rhythm, hour = val(f, "hour") as StudyHour, pathway = val(f, "pathway") as Pathway;
  if (!(rhythm in RHYTHMS) || !(hour in HOURS) || !(pathway in PATHWAYS)) redirect("/dashboard/welcome?step=rhythm&error=rhythm");
  await saveOnboarding(user.id, { rhythm, hour, pathway, plannedAt: new Date().toISOString() });
  redirect("/dashboard/welcome?step=plan");
}

/** The student has read the opening. Open the real letter if enrolled, otherwise ask the Registrar (once). */
export async function openFirstCourse() {
  const user = await student();
  const o = await getOnboarding(user.id);
  if (!o.schoolSlug) redirect("/dashboard/welcome?step=school");
  const course = await firstCourseOf(o.schoolSlug);
  if (!course) redirect("/dashboard/courses");
  const now = new Date().toISOString();
  const enrolment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: user.id, courseId: course.id } } });
  const first = course.modules[0]?.lessons[0];
  if (enrolment && ["active", "completed"].includes(enrolment.status)) {
    await saveOnboarding(user.id, { firstLetterReadAt: o.firstLetterReadAt ?? now, completedAt: o.completedAt ?? now });
    redirect(first ? `/dashboard/courses/${course.slug}/lessons/${first.id}` : `/dashboard/courses/${course.slug}`);
  }
  const asked = await requestEnrolment(user, course);
  await saveOnboarding(user.id, { firstLetterReadAt: o.firstLetterReadAt ?? now, enrolRequestedAt: asked.toISOString(), requestedCourseId: course.id, completedAt: o.completedAt ?? now });
  revalidatePath("/dashboard");
  redirect("/dashboard?arrived=1");
}

/** Leave arrival for now; the checklist stays in the Study. */
export async function skipArrival() {
  const user = await student();
  await saveOnboarding(user.id, { completedAt: new Date().toISOString() });
  redirect("/dashboard");
}

/** Letter 1, free (switch arrival.freeFirstLetter): note the arrival as done and open the real letter. */
export async function readFreeLetter() {
  const user = await student();
  const o = await getOnboarding(user.id);
  if (!o.schoolSlug) redirect("/dashboard/welcome?step=school");
  const course = await firstCourseOf(o.schoolSlug);
  const first = course?.modules[0]?.lessons[0];
  if (!course || !first || !(await freeLetterOpen(user.id, first.id))) redirect("/dashboard/welcome?step=letter");
  const now = new Date().toISOString();
  await saveOnboarding(user.id, { firstLetterReadAt: o.firstLetterReadAt ?? now, completedAt: o.completedAt ?? now });
  redirect(`/dashboard/courses/${course.slug}/lessons/${first.id}`);
}
