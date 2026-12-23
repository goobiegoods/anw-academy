import { prisma } from "@/lib/prisma";
import { enrolFromRequest } from "@/lib/office/actions";

/** Students waiting for their first (or next) course. One press enrols them. */
export default async function EnrolmentRequests() {
  const waiting = await prisma.supportMessage.findMany({
    where: { status: "open", subject: { startsWith: "Enrolment request: " } },
    orderBy: { createdAt: "asc" },
    take: 20,
  });
  if (!waiting.length) return null;
  return (
    <section aria-labelledby="enrol-req" className="bg-white border border-[#e8d5a0] rounded-xl p-5">
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <h2 id="enrol-req" className="font-playfair text-xl font-bold text-[#1a1a1a]">
          {waiting.length} {waiting.length === 1 ? "student is" : "students are"} waiting for a course
        </h2>
        <p className="text-[12px] text-[#6b6459]">Check tuition is settled, then enrol. Their first letter opens at once.</p>
      </div>
      <ul className="mt-3 divide-y divide-[#efe4cc]">
        {waiting.map((t) => (
          <li key={t.id} className="flex items-center justify-between gap-4 py-3 flex-wrap">
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-[#1a1a1a]">{t.name} <span className="font-normal text-[#6b6459]">· {t.email}</span></p>
              <p className="text-[13px] text-[#4f4a40]">{t.subject.replace("Enrolment request: ", "")} · asked {t.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
            </div>
            <form action={enrolFromRequest}>
              <input type="hidden" name="id" value={t.id} />
              <button type="submit" className="min-h-11 rounded-full bg-[#122018] px-5 text-[13px] font-semibold text-[#f7f2e4] hover:bg-[#1a2b22]">Enrol</button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}
