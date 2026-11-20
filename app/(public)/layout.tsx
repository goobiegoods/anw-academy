import PreviewNotice from "@/components/shared/PreviewNotice";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="anw-night min-h-screen font-sans">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-3 focus:text-night"
      >
        Skip to content
      </a>
      <PreviewNotice />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
