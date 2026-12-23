"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import DashboardNav, { type NavState } from "./DashboardNav";
import AcademySeal from "@/components/ui/academy-seal";

/** Pages that draw their own full-bleed surface (scenes, the lesson letter). */
function isFullBleed(pathname: string) {
  return (
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/reading-room") ||
    pathname.startsWith("/dashboard/campus") ||
    /^\/dashboard\/courses\/[^/]+\/lessons\//.test(pathname) ||
    /^\/dashboard\/certifications\/[^/]+\/diploma/.test(pathname)
  );
}

export default function DashboardLayout({ children, state }: { children: React.ReactNode; state: NavState }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const fullBleed = isFullBleed(pathname);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  /* Arrival is its own quiet room: no rail, no menu, just the next step. */
  if (pathname.startsWith("/dashboard/welcome")) {
    return (
      <div data-dash="root" className="ds-root anw-night h-screen overflow-y-auto font-sans">
        <main data-dash="main" className="min-h-full">{children}</main>
      </div>
    );
  }

  return (
    <div data-dash="root" className="ds-root anw-night flex h-screen overflow-hidden font-sans print:block print:h-auto print:overflow-visible print:bg-white">
      {/* Mobile header */}
      <header data-dash="chrome" className="fixed left-0 right-0 top-0 z-30 flex h-14 flex-shrink-0 items-center gap-3 border-b border-gold/20 bg-night-raised px-3 lg:hidden print:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center text-gold"
          aria-label="Open navigation"
          aria-expanded={mobileOpen}
        >
          <Menu size={20} />
        </button>
        <Link href="/dashboard" className="flex min-w-0 items-center gap-2 text-parchment no-underline">
          <AcademySeal size="xs" variant="gold" className="h-7 w-7" decorative />
          <span className="truncate font-display text-[17px]">Academy of Natural Wellness</span>
        </Link>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Study navigation">
          <div className="relative flex h-full w-72 max-w-[85vw] flex-col bg-night-raised shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-2 top-4 z-10 flex h-11 w-11 items-center justify-center text-parchment"
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
            <DashboardNav onNavClick={() => setMobileOpen(false)} state={state} />
          </div>
          <button className="flex-1 bg-black/50" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Desktop rail */}
      <aside data-dash="chrome" className="hidden w-64 flex-shrink-0 flex-col border-r border-gold/15 bg-night-raised lg:flex print:!hidden">
        <DashboardNav state={state} />
      </aside>

      <main data-dash="main" className="flex-1 overflow-y-auto pt-14 lg:pt-0 print:overflow-visible print:pt-0">
        {fullBleed ? (
          children
        ) : (
          <div className="anw-lamplight min-h-full">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12 lg:py-10 print:max-w-none print:p-0">{children}</div>
          </div>
        )}
      </main>
    </div>
  );
}
