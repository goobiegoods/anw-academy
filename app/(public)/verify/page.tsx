"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AcademySeal from "@/components/ui/academy-seal";

export default function VerifyLandingPage() {
  const [code, setCode] = useState("");
  const router = useRouter();

  return (
    <div className="w-full">
      <section className="anw-starfield border-b border-gold/20">
        <div className="mx-auto flex max-w-campus flex-wrap items-center gap-14 px-6 pb-20 pt-20 sm:px-8">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
            <p className="m-0 font-mono text-[12px] uppercase tracking-[0.28em] text-gold">The Public Ledger</p>
            <h1 className="m-0 font-display text-[clamp(42px,5.4vw,76px)] font-normal leading-[1] text-parchment">
              Look up a diploma, <em className="italic text-gold">in one step.</em>
            </h1>
            <p className="m-0 max-w-[560px] text-[18px] leading-[1.65] text-parchment/80">
              Every diploma the Academy confers is entered in its public register under a certificate number. Enter
              the number (for example ANW-2026-00001-01) or a student number to see the entry.
            </p>
          </div>
          <div className="flex min-w-0 flex-[1_1_320px] justify-center">
            <AcademySeal size="xl" variant="gold" className="h-auto w-full max-w-[240px]" decorative />
          </div>
        </div>
      </section>

      <section className="anw-desk">
        <div className="mx-auto max-w-campus px-5 py-20 sm:px-8">
          <form
            className="anw-paper mx-auto max-w-3xl border border-parchment-fold p-[clamp(24px,4vw,52px)] shadow-letter"
            onSubmit={(e) => {
              e.preventDefault();
              if (code.trim()) router.push(`/verify/${encodeURIComponent(code.trim())}`);
            }}
          >
            <div className="flex flex-wrap justify-between gap-3 border-b-[3px] border-double border-ink pb-4 font-mono text-[12px] uppercase tracking-[0.14em] text-sepia">
              <span>Register of Graduates</span>
              <span>Enquiry</span>
            </div>
            <label htmlFor="verify-code" className="mt-8 block font-display text-[26px] leading-snug text-ink">
              Certificate or student number
            </label>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
              <input
                id="verify-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="ANW-2026-XXXXX-XX"
                autoComplete="off"
                spellCheck={false}
                className="min-h-12 flex-1 border-0 border-b-2 border-ink bg-transparent px-1 font-mono text-[18px] tracking-[0.06em] text-ink placeholder:text-sepia/60 focus:border-copper-deep focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-12 bg-ink px-7 font-mono text-[13px] uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-ink-lift"
              >
                Look it up
              </button>
            </div>
            <p className="m-0 mt-6 font-mono text-[12.5px] leading-[1.7] text-sepia-deep">
              A verified entry shows the holder&rsquo;s name, the award and the date it was conferred.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
