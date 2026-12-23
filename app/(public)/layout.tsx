import PreviewNotice from "@/components/shared/PreviewNotice";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { Seal } from "@/components/ds";
import { getCurrentUser } from "@/lib/auth";
import CommandPalette from "@/components/site/CommandPalette";
import PointerGlow from "@/components/site/PointerGlow";
import { searchIndex } from "@/lib/catalog-view";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <div className="ds-root anw-night min-h-screen" style={{ position: "relative" }}>
      <a className="skip" href="#main">Skip to content</a>
      <PreviewNotice />
      <SiteHeader seal={<Seal size={46} />} signedIn={!!user} />
      <main id="main">{children}</main>
      <SiteFooter />
      <CommandPalette schools={searchIndex()} />
      <PointerGlow />
      <div className="scroll-progress" aria-hidden="true" />
    </div>
  );
}
