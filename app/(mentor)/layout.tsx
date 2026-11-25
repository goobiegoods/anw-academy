import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getMentorUser } from "@/lib/mentor";
import SignOutButton from "@/components/shared/SignOutButton";
import { Seal } from "@/components/ds";

export const metadata = { title: "The Mentor's desk · Academy of Natural Wellness" };

export default async function MentorLayout({ children }: { children: React.ReactNode }) {
  const m = await getMentorUser();
  if (!m) redirect((await getCurrentUser()) ? "/dashboard" : "/login");
  return (
    <div className="ds-root anw-night" style={{ minHeight: "100vh" }}>
      <a className="skip" href="#desk">Skip to the letters</a>
      <header style={{ borderBottom: "1px solid rgba(217,181,101,.18)" }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "14px 0", flexWrap: "wrap" }}>
          <Link className="brand" href="/mentor"><Seal size={38} /><span><span className="name" style={{ fontSize: "1.15rem" }}>The Mentor&apos;s desk</span><span className="typed est">{m.name}</span></span></Link>
          <nav className="row" style={{ gap: 20 }} aria-label="Mentor">
            <Link href="/mentor" style={{ color: "var(--on-night-muted)", textDecoration: "none" }}>Letters waiting</Link>
            <Link href="/mentor?show=returned" style={{ color: "var(--on-night-muted)", textDecoration: "none" }}>Sent back</Link>
            {m.isAdmin ? <Link href="/admin" style={{ color: "var(--on-night-muted)", textDecoration: "none" }}>The Office</Link> : <Link href="/dashboard" style={{ color: "var(--on-night-muted)", textDecoration: "none" }}>My own Study</Link>}
            <SignOutButton className="flex min-h-11 items-center gap-2 text-[16px] text-[rgba(242,236,220,.72)]" iconColor="rgba(242,236,220,.55)" />
          </nav>
        </div>
      </header>
      <main id="desk" className="wrap" style={{ padding: "36px 0 100px" }}>{children}</main>
    </div>
  );
}
