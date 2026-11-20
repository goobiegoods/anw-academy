"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import AcademySeal from "@/components/ui/academy-seal";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/schools", label: "The Six Schools" },
  { href: "/#campus", label: "The Campus" },
  { href: "/about/methodology", label: "How We Teach" },
  { href: "/faculty", label: "Faculty" },
  { href: "/verify", label: "The Ledger" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-night/90 text-parchment backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-campus items-center justify-between gap-5 px-5 py-4 sm:px-8"
      >
        <Link href="/" className="flex min-h-11 items-center gap-3.5 text-parchment no-underline">
          <AcademySeal size="sm" variant="gold" decorative />
          <span className="flex flex-col leading-[1.1]">
            <span className="whitespace-nowrap font-display text-[19px] tracking-[0.02em] sm:text-[22px]">
              Academy of Natural Wellness
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] text-gold sm:text-[11px]">EST. MMXXVI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 whitespace-nowrap text-[14px] tracking-[0.03em] xl:flex">
          {navLinks.map((link) => {
            const active = !link.href.includes("#") && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "no-underline transition-colors hover:text-parchment",
                  active ? "text-gold" : "text-parchment/80",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/login" className="text-parchment/80 no-underline transition-colors hover:text-parchment">
            Student Login
          </Link>
          <Link
            href="/admissions"
            className="inline-flex min-h-11 items-center bg-gold px-[22px] font-semibold text-night no-underline transition-colors hover:bg-gold-light hover:text-night"
          >
            Apply for Admission
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 flex-none items-center justify-center border border-gold/35 text-gold xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-navigation" className="border-t border-gold/20 bg-night-raised px-5 pb-6 pt-2 xl:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-12 items-center border-b border-parchment/10 font-display text-[20px] text-parchment no-underline"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/login"
                className="flex min-h-12 items-center border-b border-parchment/10 font-display text-[20px] text-parchment no-underline"
                onClick={() => setOpen(false)}
              >
                Student Login
              </Link>
            </li>
          </ul>
          <Link
            href="/admissions"
            className="mt-5 flex min-h-12 items-center justify-center bg-gold font-semibold text-night no-underline"
            onClick={() => setOpen(false)}
          >
            Apply for Admission
          </Link>
        </div>
      )}
    </header>
  );
}
