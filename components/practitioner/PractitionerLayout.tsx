"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  UserCircle,
  Library,
  GraduationCap,
  Sun,
  ClipboardList,
  BookOpen,
  Gem,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import SignOutButton from "@/components/shared/SignOutButton";
import AcademySeal from "@/components/ui/academy-seal";

const navItems = [
  { href: "/dashboard", label: "Academic Studies", icon: GraduationCap },
  { href: "/practitioner", label: "Today", icon: Sun },
  { href: "/practitioner/clients", label: "Clients", icon: Users },
  { href: "/practitioner/library", label: "Academy library", icon: BookOpen },
  { href: "/practitioner/intake-forms", label: "Intake forms", icon: ClipboardList },
  { href: "/practitioner/my-page", label: "My page", icon: Globe },
  {
    href: "/practitioner/directory-profile",
    label: "Directory Profile",
    icon: UserCircle,
  },
  { href: "/practitioner/resources", label: "Resources", icon: Library },
  {
    href: "/practitioner/continuing-education",
    label: "Continuing Education",
    icon: GraduationCap,
  },
  { href: "/practitioner/plans", label: "Plans", icon: Gem },
];

interface PractitionerLayoutProps {
  children: React.ReactNode;
}

export default function PractitionerLayout({
  children,
}: PractitionerLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col overflow-hidden font-sans md:h-screen md:flex-row">
      <aside className="flex w-full flex-shrink-0 flex-col border-r border-gold/15 bg-night-raised text-parchment md:w-64">
        <div className="border-b border-gold/15 px-5 py-5">
          <Link href="/" className="flex items-center gap-3 text-parchment no-underline">
            <AcademySeal size="xs" variant="gold" className="h-9 w-9" decorative />
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[18px]">The Practitioner&rsquo;s Desk</span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-gold">ACADEMY OF NATURAL WELLNESS</span>
            </span>
          </Link>
        </div>

        <nav aria-label="Practitioner navigation" className="flex-1 overflow-x-auto px-3 py-4 md:overflow-y-auto">
          <ul className="m-0 flex list-none gap-1 p-0 md:block">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href !== "/practitioner" && pathname.startsWith(href));
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-3 whitespace-nowrap border-l-2 px-3 text-[14.5px] no-underline transition-colors",
                      active
                        ? "border-gold bg-gold/[0.12] text-parchment"
                        : "border-transparent text-parchment/75 hover:bg-parchment/[0.05] hover:text-parchment",
                    )}
                  >
                    <Icon size={16} className={active ? "text-gold" : "text-parchment/55"} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-gold/15 p-3">
          <SignOutButton
            className="flex min-h-11 w-full items-center gap-3 whitespace-nowrap px-3 text-[14px] text-parchment/65 transition-colors hover:bg-parchment/[0.05] hover:text-parchment"
            iconColor="rgba(247,242,228,0.55)"
          />
        </div>
      </aside>

      <main className="anw-desk min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-6 py-10">{children}</div>
      </main>
    </div>
  );
}
