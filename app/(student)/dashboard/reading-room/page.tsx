import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import ReadingRoomScene from "@/components/scenes/ReadingRoomScene";

export const dynamic = "force-dynamic";

export const metadata = { title: "The Reading Room — Academy of Natural Wellness" };

// Illustrative tables until live presence exists: names and counts are placeholders.
const AT_THE_TABLES = [
  { color: "#A8582E", where: "Table 1", doing: "Reading the Organon" },
  { color: "#3F5A44", where: "Table 1", doing: "Writing case notes" },
  { color: "#5A4A6A", where: "Table 2", doing: "Lesson letter · The Bitter Herbs" },
  { color: "#2F4A5A", where: "The ladder", doing: "Looking up a remedy in the repertory" },
  { color: "#7A6A4A", where: "Table 2", doing: "Lymphatic Atlas · Plate III" },
];

export default async function ReadingRoomPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [enrollments, completed] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: user.id },
      include: {
        course: {
          include: {
            modules: { orderBy: { order: "asc" }, include: { lessons: { orderBy: { order: "asc" }, select: { id: true, title: true } } } },
          },
        },
      },
      orderBy: { startedAt: "desc" },
    }),
    prisma.lessonProgress.findMany({ where: { userId: user.id, completed: true }, select: { lessonId: true } }),
  ]);

  const done = new Set(completed.map((c) => c.lessonId));
  const desk = enrollments
    .map((e) => {
      const lessons = e.course.modules.flatMap((m) => m.lessons);
      const next = lessons.find((l) => !done.has(l.id));
      return { course: e.course, next };
    })
    .filter((d) => d.next);
  const seat = desk[0];

  return (
    <div className="flex min-h-full flex-col bg-night-deep">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/15 bg-night px-5 py-4 sm:px-8">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            aria-label="Back to my study"
            className="flex h-11 w-11 items-center justify-center border border-gold/35 text-gold"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </Link>
          <div>
            <p className="m-0 font-mono text-[11px] tracking-[0.24em] text-gold">THE LIBRARY COTTAGE · OPEN ALL NIGHT</p>
            <h1 className="m-0 mt-0.5 font-display text-[30px] font-normal text-parchment">The Reading Room</h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] tracking-[0.12em]">
          <span className="inline-flex min-h-9 items-center gap-2 border border-parchment/20 px-3.5 text-parchment/85">
            <span className="h-2 w-2 rounded-full bg-moss-lit" aria-hidden="true" />[N] STUDYING NOW
          </span>
          {seat?.next && (
            <Link
              href={`/dashboard/courses/${seat.course.slug}/lessons/${seat.next.id}`}
              className="inline-flex min-h-10 items-center bg-gold px-[18px] text-night no-underline hover:bg-gold-light hover:text-night"
            >
              TAKE A SEAT
            </Link>
          )}
        </div>
      </header>

      <div className="flex flex-1 flex-wrap">
        <section aria-label="The Reading Room" className="flex min-w-0 flex-[999_1_680px] flex-col gap-5 p-5 sm:p-7">
          <div className="overflow-hidden border border-gold/30 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <ReadingRoomScene />
          </div>
          <p className="m-0 max-w-3xl font-display text-[20px] italic leading-[1.5] text-parchment/80">
            A quiet room to study in. Pull up a chair, open your letter, and stay as long as you like.
          </p>
        </section>

        <aside aria-label="At the tables tonight" className="flex w-full flex-[1_1_340px] flex-col gap-6 border-l border-gold/15 bg-night p-7">
          <section className="flex flex-col gap-3 border border-gold/30 p-5">
            <span className="font-mono text-[11px] tracking-[0.2em] text-gold">YOUR SEAT</span>
            <span className="font-display text-[22px] leading-snug text-parchment">Table 2, by the window</span>
            {seat?.next ? (
              <>
                <span className="text-[14px] text-parchment/75">
                  On your desk: <span className="text-parchment">{seat.next.title}</span>
                </span>
                <Link
                  href={`/dashboard/courses/${seat.course.slug}/lessons/${seat.next.id}`}
                  className="self-start font-mono text-[12px] tracking-[0.12em] text-gold no-underline hover:text-gold-light"
                >
                  SIT DOWN AND STUDY →
                </Link>
              </>
            ) : (
              <Link href="/dashboard/courses" className="self-start font-mono text-[12px] tracking-[0.12em] text-gold no-underline hover:text-gold-light">
                CHOOSE A COURSE →
              </Link>
            )}
          </section>

          {desk.length > 1 && (
            <section>
              <h2 className="m-0 mb-2 font-display text-[22px] font-normal text-parchment">Also on your desk</h2>
              <ul className="m-0 flex list-none flex-col p-0">
                {desk.slice(1, 4).map((d) => (
                  <li key={d.course.id}>
                    <Link
                      href={`/dashboard/courses/${d.course.slug}/lessons/${d.next!.id}`}
                      className="flex min-h-11 flex-col justify-center border-b border-parchment/10 py-2.5 text-parchment no-underline hover:text-gold"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-parchment/60">{d.course.title}</span>
                      <span className="text-[14px]">{d.next!.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="m-0 font-display text-[26px] font-normal text-parchment">At the tables tonight</h2>
            <p className="m-0 mt-1 font-mono text-[11px] tracking-[0.08em] text-parchment/55">
              [PLACEHOLDER: live presence of other students is not built yet]
            </p>
            <ul className="m-0 mt-2 flex list-none flex-col p-0">
              {AT_THE_TABLES.map((row, i) => (
                <li key={i} className="flex items-center gap-3.5 border-b border-parchment/10 py-3.5 last:border-0">
                  <span className="h-9 w-9 flex-none rounded-full" style={{ backgroundColor: row.color }} aria-hidden="true" />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[15px] text-parchment">[Student] · {row.where}</span>
                    <span className="font-mono text-[12px] text-parchment/70">{row.doing}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
