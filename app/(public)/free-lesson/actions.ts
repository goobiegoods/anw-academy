"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSchools } from "@/lib/schools";
import { cleanEmail, cleanSource, recordFreeLesson, FREE_LESSON_COOKIE } from "@/lib/free-lesson";

const val = (f: FormData, k: string, max = 120) => String(f.get(k) ?? "").trim().slice(0, max);

/** Keep the reader's name and email, then open the whole first letter. */
export async function askForFreeLesson(f: FormData) {
  const schools = await getSchools();
  const slug = val(f, "school", 80);
  const school = schools.find((s) => s.slug === slug) ?? schools.find((s) => s.isHeart) ?? schools[0];
  const back = `/free-lesson${school ? `?school=${encodeURIComponent(school.slug)}` : ""}`;
  const sep = back.includes("?") ? "&" : "?";

  /* A field people never see. Anything in it is a form-filling robot. */
  if (val(f, "website")) redirect(`${back}${sep}sent=1`);

  const fetchSite = (await headers()).get("sec-fetch-site");
  if (fetchSite === "cross-site") redirect(`${back}${sep}error=form`);

  const email = cleanEmail(val(f, "email", 254));
  if (!email || !school) redirect(`${back}${sep}error=email`);

  const name = val(f, "name", 80).replace(/[<>]/g, "");
  const source = cleanSource(val(f, "source", 160));
  try {
    await recordFreeLesson({ name, email, school: school.slug, source });
  } catch {
    redirect(`${back}${sep}error=later`);
  }
  (await cookies()).set(FREE_LESSON_COOKIE, "1", { maxAge: 60 * 60 * 24 * 365, httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" });
  redirect(`${back}${sep}sent=1#letter`);
}
