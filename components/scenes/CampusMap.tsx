"use client";

import Link from "next/link";
import { useState } from "react";
import CampusScene, { CAMPUS_PLACES, type CampusPlaceKey } from "./CampusScene";
import AcademySeal from "@/components/ui/academy-seal";
import { Plate, SCHOOL_PRESENTATION, type SchoolSigilKey } from "@/components/anw";

export type CampusSchool = {
  sigil: SchoolSigilKey;
  name: string;
  slug: string;
  numeral: string;
  line: string;
  done: number;
  total: number;
  courses: number;
};

/**
 * The interactive campus: choose a place in the garden (by pointer, keyboard
 * or the list below the map) and read about it beside the map. Lit windows
 * show the share of each school's lessons you have completed.
 */
export default function CampusMap({
  schools,
  plates,
  diplomas,
  nextLessonHref,
}: {
  schools: CampusSchool[];
  plates: number;
  diplomas: number;
  nextLessonHref: string | null;
}) {
  const [selected, setSelected] = useState<CampusPlaceKey>("reading-room");
  const bySigil = new Map(schools.map((s) => [s.sigil, s]));
  const lit: Partial<Record<SchoolSigilKey, number>> = {};
  for (const s of schools) lit[s.sigil] = s.total ? s.done / s.total : 0;

  const place = CAMPUS_PLACES.find((p) => p.key === selected)!;
  const school = selected === "reading-room" ? null : bySigil.get(selected as SchoolSigilKey);
  const pres = SCHOOL_PRESENTATION.find((p) => p.sigil === selected);

  return (
    <div className="flex flex-1 flex-wrap">
      <section aria-label="Campus map" className="relative flex min-w-0 flex-[999_1_640px] flex-col gap-4 p-5 sm:p-7">
        <div className="overflow-hidden border border-gold/30 shadow-plate">
          <CampusScene lit={lit} selected={selected} onSelect={setSelected} />
        </div>
        <div className="flex flex-wrap gap-4 font-mono text-[11px] tracking-[0.14em] text-parchment/70">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-gold-light" aria-hidden="true" />
            LIT WINDOWS = LESSONS COMPLETED
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-gold-light" aria-hidden="true" />
            YOU ARE HERE
          </span>
        </div>
        <nav aria-label="Places in the garden">
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {CAMPUS_PLACES.map((p) => (
              <li key={p.key}>
                <button
                  type="button"
                  onClick={() => setSelected(p.key)}
                  aria-pressed={selected === p.key}
                  className={
                    selected === p.key
                      ? "min-h-11 border border-gold bg-gold px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-night"
                      : "min-h-11 border border-gold/30 px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-parchment/80 hover:border-gold/60"
                  }
                >
                  {p.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <aside
        aria-label="Selected place and your vault"
        aria-live="polite"
        className="flex w-full flex-[1_1_340px] flex-col gap-7 border-l border-gold/15 bg-night-raised px-7 py-8"
      >
        <section className="flex flex-col gap-3.5">
          <p className="m-0 font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
            Selected · {place.numeral ? `Hall ${place.numeral}` : "The heart of the garden"}
          </p>
          <h2 className="m-0 font-display text-[34px] font-normal leading-[1.05] text-parchment">
            {school ? school.name : "The Reading Room"}
          </h2>
          <p className="m-0 font-display text-[18px] italic text-gold">{place.place}</p>
          <p className="m-0 text-[15px] leading-[1.6] text-parchment/75">
            {school
              ? school.line || pres?.line
              : "The library cottage at the centre of the garden. Open all night, with a seat kept for you by the window."}
          </p>
          {school ? (
            <div className="grid grid-cols-3 gap-px border border-gold/20 bg-gold/20">
              <div className="bg-night px-3 py-3.5">
                <span className="block font-display text-[28px] text-gold">{school.done}</span>
                <span className="text-[12px] text-parchment/70">lessons lit</span>
              </div>
              <div className="bg-night px-3 py-3.5">
                <span className="block font-display text-[28px] text-gold">{school.total}</span>
                <span className="text-[12px] text-parchment/70">in your courses</span>
              </div>
              <div className="bg-night px-3 py-3.5">
                <span className="block font-display text-[28px] text-gold">{school.courses}</span>
                <span className="text-[12px] text-parchment/70">courses</span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-px border border-gold/20 bg-gold/20">
              <div className="bg-night px-3 py-3.5">
                <span className="block font-display text-[28px] text-gold">[N]</span>
                <span className="text-[12px] text-parchment/70">studying now</span>
              </div>
              <div className="bg-night px-3 py-3.5">
                <span className="block font-display text-[28px] text-gold">{plates}</span>
                <span className="text-[12px] text-parchment/70">lessons you have finished</span>
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-2.5">
            {school ? (
              <>
                <Link
                  href={`/schools/${school.slug}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center bg-gold px-5 font-semibold tracking-[0.04em] text-night no-underline hover:bg-gold-light hover:text-night"
                >
                  Enter the hall
                </Link>
                <Link
                  href="/dashboard/courses"
                  className="inline-flex min-h-12 flex-1 items-center justify-center border border-parchment/35 px-5 text-[14px] text-parchment no-underline hover:border-parchment/60 hover:text-parchment"
                >
                  My courses
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/dashboard/reading-room"
                  className="inline-flex min-h-12 flex-1 items-center justify-center bg-gold px-5 font-semibold tracking-[0.04em] text-night no-underline hover:bg-gold-light hover:text-night"
                >
                  Take a seat
                </Link>
                {nextLessonHref && (
                  <Link
                    href={nextLessonHref}
                    className="inline-flex min-h-12 flex-1 items-center justify-center border border-parchment/35 px-5 text-[14px] text-parchment no-underline hover:border-parchment/60 hover:text-parchment"
                  >
                    Open my letter
                  </Link>
                )}
              </>
            )}
          </div>
        </section>

        <section className="flex flex-col gap-4 border-t border-gold/20 pt-6">
          <div className="flex items-baseline justify-between">
            <h3 className="m-0 font-display text-[26px] font-medium text-parchment">The Vault</h3>
            <span className="font-mono text-[10px] tracking-[0.2em] text-parchment/65">IN YOUR NAME</span>
          </div>
          <div className="flex items-center gap-4 border border-gold bg-gradient-to-br from-ink-soft to-night p-5">
            <AcademySeal size="md" variant="gold" className={diplomas ? "h-16 w-16" : "h-16 w-16 opacity-45"} decorative />
            <div>
              <p className="m-0 font-display text-[20px] text-parchment">
                {diplomas ? `${diplomas} ${diplomas === 1 ? "diploma" : "diplomas"} conferred` : "No diploma yet"}
              </p>
              <p className="m-0 mt-1 text-[13px] text-parchment/70">
                {diplomas
                  ? "Each is entered in the public register under its own number."
                  : "Pass your school's examination to have your diploma recorded."}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: Math.min(plates, 7) }, (_, i) => (
              <Plate key={i} index={i} />
            ))}
            <Plate empty label="+" />
          </div>
          <Link href="/dashboard/certifications" className="font-mono text-[12px] tracking-[0.12em] text-gold no-underline hover:text-gold-light">
            OPEN MY DIPLOMAS →
          </Link>
        </section>
      </aside>
    </div>
  );
}
