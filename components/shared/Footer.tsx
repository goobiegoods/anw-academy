import Link from "next/link";
import AcademySeal from "@/components/ui/academy-seal";

const columns = [
  {
    heading: "The Academy",
    links: [
      { href: "/about", label: "The Institution" },
      { href: "/about/philosophy", label: "Our Philosophy" },
      { href: "/about/methodology", label: "How We Teach" },
      { href: "/about/founder", label: "The Founder" },
      { href: "/about/advisory-board", label: "Advisory Board" },
    ],
  },
  {
    heading: "Study",
    links: [
      { href: "/schools", label: "The Six Schools" },
      { href: "/programs", label: "Programs & Certificates" },
      { href: "/academic-calendar", label: "Academic Calendar" },
      { href: "/faculty", label: "Faculty" },
    ],
  },
  {
    heading: "Records",
    links: [
      { href: "/verify", label: "Verify a Diploma" },
      { href: "/practitioner-network", label: "Practitioner Network" },
      { href: "/admissions", label: "Apply for Admission" },
      { href: "/login", label: "Student Login" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-ink text-parchment">
      <div className="mx-auto flex max-w-campus flex-col items-center gap-7 px-6 pb-12 pt-24 text-center sm:px-8 md:pt-28">
        <span className="font-script text-[40px] leading-none text-gold sm:text-[44px]">Natura sanat, sapientia docet.</span>
        <p className="m-0 font-mono text-[12px] tracking-[0.24em] text-parchment/70">NATURE HEALS · WISDOM TEACHES</p>
        <h2 className="m-0 mt-2 font-display text-[clamp(40px,5vw,72px)] font-normal leading-none">
          When you&rsquo;re ready, begin.
        </h2>
        <div className="flex flex-wrap justify-center gap-3.5">
          <Link
            href="/admissions"
            className="inline-flex min-h-[52px] items-center bg-gold px-8 font-semibold tracking-[0.04em] text-night no-underline transition-colors hover:bg-gold-light hover:text-night"
          >
            Apply for Admission
          </Link>
          <Link
            href="/schools"
            className="inline-flex min-h-[52px] items-center border border-parchment/40 px-8 tracking-[0.04em] text-parchment no-underline transition-colors hover:border-parchment/70 hover:text-parchment"
          >
            Read the Prospectus
          </Link>
        </div>

        <div className="mt-16 grid w-full gap-10 border-t border-gold/20 pt-12 text-left sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <AcademySeal size="sm" variant="gold" decorative />
              <span className="font-display text-[20px]">Academy of Natural Wellness</span>
            </div>
            <p className="m-0 max-w-[320px] text-[14px] leading-[1.65] text-parchment/70">
              A school of traditional medicine. Lectures in full, lesson letters, a mentor who reads your
              work, and diplomas entered in a public register.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-1">
              <p className="m-0 mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-gold">{col.heading}</p>
              {col.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex min-h-9 items-center text-[14px] text-parchment/75 no-underline transition-colors hover:text-parchment"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="w-full border-t border-gold/20 pt-6 text-left">
          <p className="m-0 max-w-3xl text-[12px] leading-[1.7] text-parchment/60">
            <strong className="font-medium text-parchment/75">Educational disclaimer.</strong> The Academy of
            Natural Wellness provides education in the natural healing traditions. Our programs are not a
            substitute for professional medical advice, diagnosis or treatment. Graduates of ANW are wellness
            educators, not licensed medical practitioners.
          </p>
          <div className="mt-6 flex flex-wrap justify-between gap-4 text-[13px] text-parchment/60">
            <span>© MMXXVI Academy of Natural Wellness</span>
            <span className="font-mono text-[11px] tracking-[0.18em]">EST. MMXXVI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
