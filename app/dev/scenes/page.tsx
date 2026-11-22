import { notFound } from "next/navigation";
import SceneStage from "@/components/world/SceneStage";
import { CAMERAS } from "@/lib/world/scene";
import { getSchools } from "@/lib/schools";
import { Seal, Plate, WaxSeal } from "@/components/ds";
import { PLANTS } from "@/lib/world/plants";

/** Scene and design-system review page. Not available in production builds. */
export default async function DevScenes() {
  if (process.env.NODE_ENV === "production" && process.env.ANW_DEV_PAGES !== "true") notFound();
  const schools = await getSchools();
  const lights = ["dawn", "day", "dusk", "night"] as const;
  return (
    <div className="ds-root" style={{ padding: 24, minHeight: "100vh" }}>
      <h1 style={{ fontSize: 32, marginBottom: 16 }}>Scenes at four lights</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {lights.map((t) => (
          <div key={t} data-tod={t}>
            <div className="typed eyebrow" style={{ margin: "8px 0" }}>{t} · campus</div>
            <SceneStage scene="campus" fit="meet" camera={CAMERAS.campusFull} schools={schools} label={`The garden at ${t}`} />
          </div>
        ))}
        {lights.map((t) => (
          <div key={`rr-${t}`} data-tod={t}>
            <div className="typed eyebrow" style={{ margin: "8px 0" }}>{t} · reading room</div>
            <SceneStage scene="readingRoom" fit="meet" label={`The Reading Room at ${t}`} />
          </div>
        ))}
      </div>
      <h2 style={{ fontSize: 28, margin: "32px 0 16px" }}>Seal, plates and seals</h2>
      <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
        <Seal size={220} orbit />
        <Seal size={44} />
        <WaxSeal mark="I" title="Module I" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 16, marginTop: 24 }}>
        {PLANTS.map((p, i) => <Plate key={p.key} artKey={p.art} latin={p.latin} no={`No. ${String(i + 1).padStart(2, "0")}`} />)}
      </div>
    </div>
  );
}
