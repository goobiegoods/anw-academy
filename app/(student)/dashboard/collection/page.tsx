import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isOn } from "@/lib/flags";
import { shelfFor } from "@/lib/collection";
import { Eyebrow, Plate, WaxSeal } from "@/components/ds";
import "@/components/study/study.css";

export default async function CollectionPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!(await isOn("collection", user))) notFound();
  const shelf = await shelfFor(user.id);
  const plates = shelf.filter((s) => s.kind === "plate");
  const seals = shelf.filter((s) => s.kind === "seal");
  const enrolledLessons = await prisma.lesson.count({ where: { module: { course: { enrollments: { some: { userId: user.id } } } } } });
  return (
    <div style={{ display: "grid", gap: 30 }}>
      <div>
        <Eyebrow>Records</Eyebrow>
        <h1 className="h2" style={{ marginTop: 12 }}>Your collection</h1>
        <p className="lede" style={{ marginTop: 10 }}>A pressed plate for each lesson you finish, and a wax seal for each module. {plates.length} of {enrolledLessons} plates in your courses so far.</p>
      </div>
      <section aria-labelledby="pl-h">
        <h2 id="pl-h" className="h3" style={{ marginBottom: 12 }}>The herbarium</h2>
        <div className="shelf">
          <div className="items" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))" }}>
            {plates.map((p, i) => (
              <div key={p.key} title={`${p.title}, pressed ${p.earnedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`}>
                <Plate artKey={p.artKey} latin={p.latinName} title={p.title} no={`No. ${String(i + 1).padStart(2, "0")}`} />
              </div>
            ))}
            {Array.from({ length: Math.max(1, Math.min(6, enrolledLessons - plates.length)) }, (_, i) => (
              <Plate key={`e${i}`} earned={false} no={i === 0 ? `No. ${String(plates.length + 1).padStart(2, "0")}` : undefined} />
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="se-h">
        <h2 id="se-h" className="h3" style={{ marginBottom: 12 }}>Seals</h2>
        {seals.length === 0 ? (
          <p className="muted">Your first seal is struck when you finish every letter in a module.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 18 }}>
            {seals.map((s) => (
              <li key={s.key} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <WaxSeal mark={s.title.match(/Module (\w+)/)?.[1] ?? "I"} title={s.title} />
                <span>
                  <span style={{ display: "block" }}>{s.title.split(" · ")[1] ?? s.title}</span>
                  <span className="typed faint">{s.earnedAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
