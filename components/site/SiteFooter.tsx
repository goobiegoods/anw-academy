import Link from "next/link";
import { getCopy } from "@/lib/copy";
import { isOn } from "@/lib/flags";
import LanguagePicker from "./LanguagePicker";
import TrustMarks from "./TrustMarks";

export default async function SiteFooter() {
  const c = await getCopy();
  const spanish = await isOn("i18n.es");
  return (
    <footer className="site-foot">
      <div className="wrap" style={{ display: "grid", gap: 28 }}>
        <div className="row between" style={{ alignItems: "start" }}>
          <div>
            <p className="motto" style={{ margin: "0 0 6px" }}>{c("footer.motto")}</p>
            <p className="faint" style={{ margin: 0 }}>{c("footer.mottoEnglish")}</p>
          </div>
          <nav aria-label="Footer" className="row" style={{ gap: 22 }}>
            <Link href="/schools" style={{ color: "inherit" }}>Schools</Link>
            <Link href="/admissions" style={{ color: "inherit" }}>Admissions</Link>
            <Link href="/faculty" style={{ color: "inherit" }}>Faculty</Link>
            <Link href="/academic-calendar" style={{ color: "inherit" }}>Calendar</Link>
            <Link href="/verify" style={{ color: "inherit" }}>The register</Link>
            <Link href="/standing" style={{ color: "inherit" }}>Our standing</Link>
            <Link href="/garden" style={{ color: "inherit" }}>The garden</Link>
            <Link href="/cafe" style={{ color: "inherit" }}>The Café</Link>
            <Link href="/practitioner-network" style={{ color: "inherit" }}>Practitioners</Link>
            <Link href="/about/founder" style={{ color: "inherit" }}>About</Link>
          </nav>
          <LanguagePicker spanish={spanish} />
        </div>
        <TrustMarks only={["register", "sample", "sources", "stripe", "scope"]} className="tm-footer" />
        <p className="faint" style={{ fontSize: ".95rem", maxWidth: "58em", margin: 0 }}>{c("footer.disclaimer")}</p>
      </div>
    </footer>
  );
}
