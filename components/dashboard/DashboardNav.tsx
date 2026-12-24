"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FileText,
  GraduationCap,
  MessageSquare,
  Stethoscope,
  Award,
  Coins,
  Library,
  User,
  ScrollText,
  Network,
  Route,
  Landmark,
  Receipt,
} from "lucide-react";
import AcademySeal from "@/components/ui/academy-seal";
import SignOutButton from "@/components/shared/SignOutButton";
import { cn } from "@/lib/utils";

function StudyIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M4 20V9l8-5 8 5v11z" />
      <path d="M10 20v-6h4v6" />
    </svg>
  );
}
function CampusIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M3 20c3-4 6-6 9-6s6 2 9 6" />
      <path d="M7 11V8l3-2 3 2v3" />
      <circle cx="17" cy="7" r="2.5" />
    </svg>
  );
}
function CafeIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4" />
    </svg>
  );
}
function ReadingIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z" />
    </svg>
  );
}
function ScholarIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="8" strokeDasharray="2 3" />
    </svg>
  );
}

type Item = { href: string; label: string; icon: React.ComponentType<{ size?: number; className?: string }>; count?: number; later?: boolean };
export type NavState = { flags: Record<string, boolean>; newLetters: number; name: string; studentId: string | null; isMentor: boolean };

function groupsFor(s: NavState): { heading: string; items: Item[] }[] {
  const g: { heading: string; items: Item[] }[] = [
    { heading: "Study", items: [
      { href: "/dashboard", label: "My Study", icon: StudyIcon },
      { href: "/dashboard/courses", label: "Lesson letters", icon: BookOpen },
      { href: "/dashboard/reading-room", label: "The Reading Room", icon: ReadingIcon },
      ...(s.flags["world.explore"] ? [{ href: "/dashboard/campus", label: "The Garden", icon: CampusIcon }] : []),
      ...(s.flags["cafe"] ? [{ href: "/cafe", label: "The Café", icon: CafeIcon }] : []),
    ] },
    { heading: "Correspondence", items: [
      { href: "/dashboard/letters", label: "Letters", icon: FileText, count: s.newLetters },
      ...(s.flags["lectures.archive"] ? [{ href: "/dashboard/lectures", label: "Lectures", icon: ScholarIcon }] : []),
      { href: "/dashboard/exams", label: "Examinations", icon: GraduationCap },
      { href: "/dashboard/ai-tutor", label: "Scholar", icon: ScholarIcon },
    ] },
    { heading: "Records", items: [
      ...(s.flags["collection"] ? [{ href: "/dashboard/collection", label: "My collection", icon: Library }] : []),
      { href: "/dashboard/certifications", label: "Diploma & register", icon: Award },
      { href: "/dashboard/transcript", label: "Transcript", icon: ScrollText },
      { href: "/dashboard/billing", label: "Tuition & enrolment", icon: Receipt },
      { href: "/dashboard/profile", label: "Student record", icon: User },
    ] },
  ];
  if (s.flags["community.circles"] || s.flags["community.commons"]) g.push({ heading: "Together", items: [
    ...(s.flags["community.circles"] ? [{ href: "/dashboard/circles", label: "Study circles", icon: MessageSquare }] : []),
    { href: "/dashboard/discussions", label: "Academic forum", icon: MessageSquare },
    { href: "/dashboard/commons", label: "The Commons", icon: Landmark, later: !s.flags["community.commons"] },
  ] });
  g.push({ heading: "More", items: [
    { href: "/dashboard/atlas", label: "Human Body Atlas", icon: Network },
    { href: "/dashboard/academic-plan", label: "Academic plan", icon: Route },
    { href: "/dashboard/case-studies", label: "Case studies", icon: Stethoscope },
    { href: "/dashboard/wellness-units", label: "Wellness units", icon: Coins },
    { href: "/dashboard/resources", label: "Library", icon: Library },
    { href: "/dashboard/student-life", label: "Student life", icon: Landmark },
  ] });
  if (s.isMentor) g.unshift({ heading: "Mentor", items: [{ href: "/mentor", label: "The Mentor's desk", icon: FileText }] });
  return g;
}

export default function DashboardNav({ onNavClick, state }: { onNavClick?: () => void; state: NavState }) {
  const pathname = usePathname();
  const groups = groupsFor(state);

  return (
    <nav aria-label="Study navigation" className="flex h-full flex-col">
      <div className="flex-shrink-0 border-b border-gold/15 px-5 py-6">
        <Link href="/" onClick={onNavClick} className="flex items-center gap-3 text-parchment no-underline">
          <AcademySeal size="xs" variant="gold" className="h-9 w-9" decorative />
          <span className="font-display text-[19px] leading-[1.1]">
            Academy of
            <br />
            Natural Wellness
          </span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        {groups.map((g) => (
          <div key={g.heading} className="mb-5">
            <p className="m-0 mb-1.5 px-3 font-mono text-[10px] uppercase tracking-[0.24em] text-gold/80">{g.heading}</p>
            <ul className="m-0 list-none p-0">
              {g.items.map(({ href, label, icon: Icon, count, later }) => {
                const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
                if (later) return (
                  <li key={href}><span className="flex min-h-11 items-center gap-3 border-l-2 border-transparent px-3 text-[14.5px] text-parchment/45"><Icon size={17} className="flex-shrink-0 text-parchment/35" />{label}<span className="ml-auto font-mono text-[9.5px] tracking-[0.12em]">LATER</span></span></li>
                );
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavClick}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center gap-3 border-l-2 px-3 text-[14.5px] no-underline transition-colors",
                        active
                          ? "border-gold bg-gold/[0.12] text-parchment"
                          : "border-transparent text-parchment/75 hover:bg-parchment/[0.05] hover:text-parchment",
                      )}
                    >
                      <Icon size={17} className={cn("flex-shrink-0", active ? "text-gold" : "text-parchment/55")} />
                      {label}
                      {count ? <span className="ml-auto bg-copper px-1.5 py-0.5 font-mono text-[10.5px] text-[#fff3e8]" aria-label={`${count} new`}>{count}</span> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <Link
          href="/dashboard/reading-room"
          onClick={onNavClick}
          className="mx-1 mt-2 flex flex-col gap-2 border border-gold/20 p-4 text-parchment no-underline hover:border-gold/40"
        >
          <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-gold">
            <span className="anw-breath h-1.5 w-1.5 rounded-full bg-gold shadow-lamp" aria-hidden="true" />
            THE READING ROOM
          </span>
          <span className="font-display text-[17px] leading-tight">Open at all hours. Take a seat.</span>
        </Link>
        <div className="mx-1 mt-5 px-2">
          <p className="m-0 font-display text-[16px] text-parchment">{state.name}</p>
          {state.studentId ? <p className="m-0 font-mono text-[11px] tracking-[0.06em] text-parchment/50">{state.studentId}</p> : null}
        </div>
      </div>

      <div className="flex-shrink-0 border-t border-gold/15 px-3 py-3">
        <SignOutButton
          className="flex min-h-11 w-full items-center gap-3 px-3 text-[14px] text-parchment/65 transition-colors hover:bg-parchment/[0.05] hover:text-parchment"
          iconColor="rgba(247,242,228,0.55)"
        />
      </div>
    </nav>
  );
}
