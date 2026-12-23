"use client";

import Link from "next/link";
import { useState } from "react";
import AcademySeal from "@/components/ui/academy-seal";
import { ADMISSION_SCHOOLS } from "./admission-options";


const EXPERIENCE_LEVELS = [
  { value: "beginner", label: "Beginner: new to natural wellness" },
  { value: "intermediate", label: "Intermediate: self-taught or some study" },
  { value: "advanced", label: "Advanced: practicing or formally trained" },
];

const PATHWAYS = [
  { value: "personal", label: "Personal enrichment" },
  { value: "practitioner", label: "Practitioner certification" },
  { value: "entrepreneur", label: "Wellness business" },
];

const fieldClass =
  "w-full min-h-11 border-0 border-b border-ink/70 bg-transparent px-0.5 py-2 font-mono text-[15px] text-ink placeholder:text-sepia/70 focus:border-copper-deep focus:outline-none";
const labelClass = "block font-mono text-[12px] uppercase tracking-[0.14em] text-ink";

/**
 * The application, set as a typed form on paper. Submits exactly the same
 * payload to /api/applications as before.
 */
export default function AdmissionsForm({ initialSchool = "", schools = ADMISSION_SCHOOLS, thanks, schoolSlugs = {} }: { initialSchool?: string; schools?: string[]; thanks?: string; schoolSlugs?: Record<string, string> }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    motivation: "",
    experienceLevel: "",
    schoolInterest: schools.includes(initialSchool) ? initialSchool : "",
    pathway: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const schoolSlug = schoolSlugs[form.schoolInterest] ?? "";
  if (submitted) {
    return (
      <div className="anw-paper relative mx-auto max-w-2xl border border-parchment-fold p-[clamp(28px,5vw,56px)] text-center shadow-letter">
        <div className="flex justify-center">
          <AcademySeal size="md" variant="paper" decorative />
        </div>
        <p className="m-0 mt-6 font-mono text-[12px] tracking-[0.2em] text-copper-deep">RECEIVED BY THE REGISTRAR</p>
        <h2 className="m-0 mt-3 font-display text-[40px] font-normal leading-tight text-ink">Your letter has arrived.</h2>
        <p className="m-0 mt-4 font-mono text-[14px] leading-[1.8] text-sepia-deep">
          {thanks ?? "Thank you. Your application has arrived and a person will read it."} <span className="text-ink">({form.email})</span>
        </p>
        <ol className="mx-auto mt-8 max-w-md list-none p-0 text-left font-mono text-[13px] leading-[1.7] text-sepia-deep">
          <li className="flex gap-3 border-t border-parchment-rule py-3"><span className="text-copper-deep">✓</span><span><strong className="font-medium text-ink">Today.</strong> Your application is with the Registrar.</span></li>
          <li className="flex gap-3 border-t border-parchment-rule py-3"><span className="text-copper-deep">II</span><span><strong className="font-medium text-ink">Within five business days.</strong> A person reads it and writes to you.</span></li>
          <li className="flex gap-3 border-y border-parchment-rule py-3"><span className="text-copper-deep">III</span><span><strong className="font-medium text-ink">When you&rsquo;re accepted.</strong> Your letter has a link to create your account and arrive.</span></li>
        </ol>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`/first-letter${schoolSlug ? `?school=${encodeURIComponent(schoolSlug)}` : ""}`}
            className="inline-flex min-h-12 items-center bg-ink px-6 font-mono text-[13px] uppercase tracking-[0.14em] text-parchment no-underline hover:bg-ink-lift"
          >
            Read a first letter while you wait
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center border border-ink px-6 font-mono text-[13px] uppercase tracking-[0.14em] text-ink no-underline hover:bg-ink/5"
          >
            Return to the Academy
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="application-heading"
      className="anw-paper relative mx-auto max-w-3xl border border-parchment-fold p-[clamp(24px,5vw,56px)] shadow-letter"
    >
      <div className="flex flex-wrap justify-between gap-3 border-b-[3px] border-double border-ink pb-[18px] font-mono text-[12px] uppercase tracking-[0.14em] text-sepia">
        <span>Application for Admission</span>
        <span>Office of the Registrar</span>
        <span>Form A-1</span>
      </div>
      <h2 id="application-heading" className="m-0 mt-8 font-display text-[36px] font-normal leading-tight text-ink">
        Tell us who you are, and why you&rsquo;ve come.
      </h2>
      <p className="m-0 mt-2 font-mono text-[13px] leading-[1.7] text-sepia-deep">
        Fields marked * are needed. Write plainly; there are no wrong answers here.
      </p>

      {error && (
        <div role="alert" className="mt-6 border border-copper bg-copper/10 px-4 py-3 font-mono text-[13px] text-copper-deep">
          {error}
        </div>
      )}

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        <div>
          <label htmlFor="app-name" className={labelClass}>
            Full name *
          </label>
          <input id="app-name" required autoComplete="name" value={form.name} onChange={set("name")} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="app-email" className={labelClass}>
            Email *
          </label>
          <input
            id="app-email"
            required
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="app-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="app-phone"
            autoComplete="tel"
            value={form.phone}
            onChange={set("phone")}
            className={fieldClass}
            placeholder="Optional"
          />
        </div>
        <div>
          <label htmlFor="app-location" className={labelClass}>
            Location
          </label>
          <input
            id="app-location"
            value={form.location}
            onChange={set("location")}
            className={fieldClass}
            placeholder="City, country"
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="app-school" className={labelClass}>
            School of interest *
          </label>
          <select id="app-school" required value={form.schoolInterest} onChange={set("schoolInterest")} className={fieldClass}>
            <option value="">Select a school…</option>
            {schools.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="app-experience" className={labelClass}>
            Experience *
          </label>
          <select
            id="app-experience"
            required
            value={form.experienceLevel}
            onChange={set("experienceLevel")}
            className={fieldClass}
          >
            <option value="">Select…</option>
            {EXPERIENCE_LEVELS.map((l) => (
              <option key={l.value} value={l.value}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="app-pathway" className={labelClass}>
            Your pathway *
          </label>
          <select id="app-pathway" required value={form.pathway} onChange={set("pathway")} className={fieldClass}>
            <option value="">Select…</option>
            {PATHWAYS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="app-motivation" className={labelClass}>
            What draws you to this work? *
          </label>
          <textarea
            id="app-motivation"
            required
            rows={7}
            value={form.motivation}
            onChange={set("motivation")}
            className="anw-ruled mt-2 w-full resize-y border border-parchment-rule px-3.5 py-0 font-mono text-[14px] text-ink placeholder:text-sepia/70 focus:border-copper-deep focus:outline-none"
            placeholder="What you have studied, what you hope to learn, and what you want to do with it."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-9 flex min-h-[52px] w-full items-center justify-center bg-ink font-mono text-[13px] uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-ink-lift disabled:opacity-60"
      >
        {submitting ? "Posting…" : "Post my application"}
      </button>

      <p className="m-0 mt-6 font-mono text-[11.5px] leading-[1.75] text-sepia">
        <strong className="font-medium text-ink">Educational disclaimer.</strong> The Academy of Natural Wellness
        provides educational programs only. Our courses and certifications do not confer medical licensure and are not
        a substitute for professional medical advice, diagnosis or treatment.
      </p>
    </form>
  );
}
