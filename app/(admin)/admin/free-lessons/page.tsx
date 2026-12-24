import { requireAdmin } from "@/lib/admin";
import { getSchools } from "@/lib/schools";
import { listFreeLessonRequests, parseRequest, countLastDays } from "@/lib/free-lesson";

export const metadata = { title: "Free lesson sign-ups · The Office" };

/** Everyone who asked for a free first lesson, newest first, with where they came from. */
export default async function FreeLessonsPage() {
  await requireAdmin();
  const [rows, schools] = await Promise.all([listFreeLessonRequests(), getSchools({ includeHidden: true })]);
  const schoolName = new Map(schools.map((s) => [s.slug, s.shortName]));
  const thisWeek = countLastDays(rows, 7);
  const emails = Array.from(new Set(rows.map((r) => r.email))).join(", ");
  return (
    <div className="space-y-7">
      <header>
        <h1 className="font-playfair text-3xl font-bold text-[#1a1a1a]">Free lesson sign-ups</h1>
        <p className="mt-1 text-[13px] text-[#6b6459]">
          {rows.length === 0 ? "No one has asked for the free lesson yet. The page is at /free-lesson." : `${rows.length} in all, ${thisWeek} in the last 7 days. Nothing is emailed from here.`}
        </p>
      </header>
      {rows.length > 0 ? (
        <>
          <section>
            <h2 className="font-playfair text-xl font-bold text-[#1C3327]">Every email, ready to copy</h2>
            <textarea readOnly value={emails} rows={3} className="mt-3 w-full rounded-xl border border-[#ded7cb] bg-[#FAF7F0] p-3 text-[12px] text-[#1a1a1a]" aria-label="All sign-up emails, separated by commas" />
          </section>
          <section className="overflow-x-auto rounded-xl border border-[#ded7cb] bg-[#FAF7F0]">
            <table className="w-full text-left text-[13px]">
              <thead className="text-[10px] uppercase tracking-[0.12em] text-[#8a7a6a]">
                <tr><th className="p-3">When</th><th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">School</th><th className="p-3">Came from</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const { school, source } = parseRequest(r.message);
                  return (
                    <tr key={r.id} className="border-t border-[#ded7cb]">
                      <td className="p-3 whitespace-nowrap text-[#6b6459]">{r.createdAt.toISOString().slice(0, 10)}</td>
                      <td className="p-3">{r.name}</td>
                      <td className="p-3">{r.email}</td>
                      <td className="p-3">{schoolName.get(school) ?? school}</td>
                      <td className="p-3 text-[#6b6459]">{source || "Direct"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        </>
      ) : null}
    </div>
  );
}
