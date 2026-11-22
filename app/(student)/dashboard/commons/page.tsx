import { getCopy } from "@/lib/copy";
import { isOn } from "@/lib/flags";
import { Eyebrow, LinkArrow } from "@/components/ds";

export default async function CommonsPage() {
  const [c, open] = await Promise.all([getCopy(), isOn("community.commons")]);
  return (
    <div style={{ maxWidth: 680 }}>
      <Eyebrow>Together</Eyebrow>
      <h1 className="h2" style={{ margin: "12px 0" }}>The Commons</h1>
      <p className="lede">{open ? "The Commons is open. For now its boards are the Academic forum." : c("garden.commons")}</p>
      <LinkArrow href="/dashboard/discussions">The Academic forum</LinkArrow>
    </div>
  );
}
