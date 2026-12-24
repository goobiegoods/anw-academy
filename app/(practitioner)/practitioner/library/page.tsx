import { requirePractitioner } from "@/lib/practitioner";
import { libraryPicks, libraryStats, searchLibrary } from "@/lib/practice/library";

function mark(text: string, q: string) {
  const terms = [...new Set(q.toLowerCase().match(/[a-z]{3,}/g) || [])];
  if (!terms.length) return text;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i} className="bg-gold/40 text-ink">{part}</mark> : part));
}

export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requirePractitioner();
  const { q = "" } = await searchParams;
  const query = q.slice(0, 200);
  const hits = query ? searchLibrary(query, 20) : [];
  const stats = libraryStats();
  const picks = libraryPicks();
  return (
    <div className="space-y-7">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[.24em] text-copper-deep">Academy library</p>
        <h1 className="mt-2 font-display text-[34px]">Look it up, mid-session</h1>
        <p className="text-[14.5px] text-sepia">Every lesson from {stats.courses} ANW courses ({stats.lessons} lessons), searchable. Results quote the lesson and name it.</p>
      </header>
      <form action="/practitioner/library" className="flex gap-2">
        <input name="q" defaultValue={query} autoFocus placeholder="An herb, a remedy, a pattern, a question" className="flex-1 border border-parchment-rule bg-parchment-paper px-4 py-3 text-[17px]" />
        <button className="border border-gold-deep bg-gold px-5 text-[15px] text-ink">Search</button>
      </form>
      {query && (
        <section className="space-y-3">
          <p className="text-[14px] text-sepia">{hits.length ? `${hits.length} lessons speak to “${query}”.` : `Nothing in the library for “${query}”. Try fewer or different words.`}</p>
          {hits.map((h, i) => (
            <article key={i} className="paper p-5">
              <p className="font-mono text-[11px] uppercase tracking-[.16em] text-copper-deep">{h.school} · {h.courseTitle}</p>
              <h2 className="mt-1 font-display text-[20px]">Lesson {h.lessonIndex + 1}: {h.lessonTitle}</h2>
              <p className="mt-2 text-[15px] leading-relaxed">{mark(h.paragraph, query)}</p>
            </article>
          ))}
        </section>
      )}
      {!query && (
        <section>
          <h2 className="font-display text-[22px]">Taught in the Academy</h2>
          <p className="text-[14px] text-sepia">Herbs, remedies and foods the courses teach, ready to add to a protocol.</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {picks.map((p) => (
              <li key={p.name}><a href={`/practitioner/library?q=${encodeURIComponent(p.name)}`} className="paper inline-block px-3 py-1.5 text-[14px] no-underline hover:border-copper-deep">{p.name} <span className="text-[11.5px] text-sepia">{p.kind}</span></a></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
