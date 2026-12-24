"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import SignOutButton from "@/components/shared/SignOutButton";

/**
 * The Office: where the Academy is run. A night rail with the work grouped
 * the way Orel thinks about it, and a light paper work surface.
 */
const GROUPS: { heading: string; items: { href: string; label: string; hint?: string }[] }[] = [
  { heading: "Today", items: [
    { href: "/admin", label: "Overview" },
    { href: "/admin/applications", label: "Admissions" },
    { href: "/admin/reviews", label: "Letters awaiting review" },
    { href: "/admin/support", label: "Messages & requests" },
  ] },
  { heading: "The Academy", items: [
    { href: "/admin/site", label: "Words on the site", hint: "Homepage, founder letter, tuition, placeholders" },
    { href: "/admin/schools", label: "Schools & the garden" },
    { href: "/admin/courses", label: "Courses, letters & lessons" },
    { href: "/admin/calendar", label: "Lectures & calendar" },
    { href: "/admin/collection", label: "Plates & seals" },
    { href: "/admin/cafe", label: "The Café", hint: "Measures and times for every Café cup" },
    { href: "/admin/switches", label: "Switches" },
  ] },
  { heading: "People", items: [
    { href: "/admin/students", label: "Students" },
    { href: "/admin/mentors", label: "Mentors" },
    { href: "/admin/faculty", label: "Faculty" },
    { href: "/admin/circles", label: "Study circles" },
  ] },
  { heading: "Records", items: [
    { href: "/admin/register", label: "The register" },
    { href: "/admin/certifications", label: "Certifications" },
    { href: "/admin/case-studies", label: "Case studies" },
  ] },
  { heading: "More", items: [
    { href: "/admin/teaching-media", label: "Faculty studio" },
    { href: "/admin/discussions", label: "Discussions" },
    { href: "/admin/announcements", label: "Announcements" },
    { href: "/admin/analytics", label: "Analytics" },
  ] },
];

function Nav({ onClick }: { onClick?: () => void }) {
  const path = usePathname();
  return (
    <nav aria-label="The Office" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Link href="/admin" onClick={onClick} style={{ display: "block", padding: "22px 20px 18px", borderBottom: "1px solid rgba(217,181,101,.18)", textDecoration: "none" }}>
        <span style={{ display: "block", fontFamily: "var(--f-print)", fontSize: 19, color: "#f2ecdc", lineHeight: 1.1 }}>Academy of Natural Wellness</span>
        <span style={{ display: "block", fontFamily: "var(--f-typed)", fontSize: 10.5, letterSpacing: ".18em", color: "#d9b565", marginTop: 5 }}>THE OFFICE</span>
      </Link>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 10px" }}>
        {GROUPS.map((g) => (
          <div key={g.heading} style={{ marginBottom: 18 }}>
            <p style={{ margin: "0 0 4px 10px", fontFamily: "var(--f-typed)", fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "rgba(217,181,101,.8)" }}>{g.heading}</p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {g.items.map((it) => {
                const active = path === it.href || (it.href !== "/admin" && path.startsWith(it.href));
                return (
                  <li key={it.href}>
                    <Link href={it.href} onClick={onClick} aria-current={active ? "page" : undefined} title={it.hint}
                      style={{ display: "flex", alignItems: "center", minHeight: 40, padding: "0 10px", textDecoration: "none", fontFamily: "var(--f-print)", fontSize: 16, color: active ? "#f2ecdc" : "rgba(242,236,220,.72)", background: active ? "rgba(217,181,101,.12)" : "transparent", borderLeft: `2px solid ${active ? "#d9b565" : "transparent"}` }}>
                      {it.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(217,181,101,.18)", padding: "10px" }}>
        <Link href="/" onClick={onClick} style={{ display: "flex", alignItems: "center", minHeight: 40, padding: "0 10px", color: "rgba(242,236,220,.7)", textDecoration: "none", fontFamily: "var(--f-print)", fontSize: 15 }}>View the site</Link>
        <Link href="/mentor" onClick={onClick} style={{ display: "flex", alignItems: "center", minHeight: 40, padding: "0 10px", color: "rgba(242,236,220,.7)", textDecoration: "none", fontFamily: "var(--f-print)", fontSize: 15 }}>The Mentor&apos;s desk</Link>
        <SignOutButton className="flex min-h-10 w-full items-center gap-3 px-2.5 text-[15px] text-[rgba(242,236,220,.7)]" iconColor="rgba(242,236,220,.55)" />
      </div>
    </nav>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="office" style={{ display: "flex", height: "100vh", overflow: "hidden", background: "#f4efe2" }}>
      <aside className="office-rail" style={{ width: 256, flexShrink: 0, background: "#0b1510" }}><Nav /></aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <header className="office-top" style={{ display: "none", alignItems: "center", gap: 12, padding: "8px 12px", background: "#0b1510", color: "#f2ecdc" }}>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open the Office menu" aria-expanded={open} style={{ minWidth: 44, minHeight: 44, background: "none", border: "1px solid rgba(217,181,101,.35)", color: "#d9b565" }}>☰</button>
          <span style={{ fontFamily: "var(--f-print)", fontSize: 18 }}>The Office</span>
        </header>
        <main style={{ flex: 1, overflowY: "auto" }}><div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px clamp(16px, 3vw, 40px) 80px" }}>{children}</div></main>
      </div>
      {open ? (
        <div role="dialog" aria-modal="true" aria-label="The Office menu" style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex" }}>
          <div style={{ width: 280, maxWidth: "85vw", background: "#0b1510", height: "100%" }}><Nav onClick={() => setOpen(false)} /></div>
          <button type="button" aria-label="Close the menu" onClick={() => setOpen(false)} style={{ flex: 1, background: "rgba(0,0,0,.5)", border: 0 }} />
        </div>
      ) : null}
      <style>{`@media (max-width: 960px){.office-rail{display:none}.office-top{display:flex!important}}`}</style>
    </div>
  );
}
