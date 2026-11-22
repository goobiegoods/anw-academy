"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/schools", label: "The Schools" },
  { href: "/#method", label: "How We Teach" },
  { href: "/garden", label: "The Garden" },
  { href: "/verify", label: "The Register" },
];

export default function SiteHeader({ seal, signedIn }: { seal: React.ReactNode; signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  /* On the homepage the header floats over the garden. */
  const overlay = path === "/";
  return (
    <header className="site-head" style={overlay ? { position: "absolute", inset: "0 0 auto 0", zIndex: 20 } : { borderBottom: "1px solid rgba(217,181,101,.18)" }}>
      <div className="wrap bar">
        <Link className="brand" href="/">
          {seal}
          <span><span className="name">Academy of Natural Wellness</span><span className="typed est">Est. MMXXVI</span></span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={!l.href.includes("#") && path.startsWith(l.href) ? "page" : undefined}>{l.label}</Link>)}
          <Link href={signedIn ? "/dashboard" : "/login"}>{signedIn ? "Your Study" : "Sign in"}</Link>
          <Link className="btn btn--gold btn--small" href="/admissions">Apply</Link>
        </nav>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
      </div>
      {open ? (
        <nav id="site-menu" aria-label="Menu" style={{ background: "rgba(8,14,11,.97)", borderTop: "1px solid rgba(217,181,101,.18)", padding: "8px 24px 24px", position: "relative", zIndex: 30 }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid" }}>
            {[...LINKS, { href: signedIn ? "/dashboard" : "/login", label: signedIn ? "Your Study" : "Sign in" }].map((l) => (
              <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", minHeight: 52, color: "var(--on-night)", textDecoration: "none", fontSize: "1.25rem", borderBottom: "1px solid rgba(217,181,101,.12)" }}>{l.label}</Link></li>
            ))}
          </ul>
          <Link className="btn btn--gold" href="/admissions" onClick={() => setOpen(false)} style={{ width: "100%", marginTop: 18 }}>Apply for admission</Link>
        </nav>
      ) : null}
    </header>
  );
}
