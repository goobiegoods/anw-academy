import type { Metadata } from "next";

export const metadata: Metadata = { title: "Your care · Academy of Natural Wellness", robots: { index: false, follow: false } };

export default function CareLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="anw-desk min-h-screen font-sans">
      <div className="mx-auto max-w-2xl px-5 py-10">{children}</div>
      <p className="pb-10 text-center font-mono text-[10.5px] uppercase tracking-[.2em] text-sepia">Private · Kept by your practitioner on the ANW Practitioner&rsquo;s Desk</p>
    </div>
  );
}
