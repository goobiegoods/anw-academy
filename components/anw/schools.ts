/**
 * Presentation metadata for the six schools: numeral, catalogue number,
 * sigil and the short lines written in the Academy's voice. Data (names,
 * slugs, descriptions, counts) still comes from the database or catalog;
 * this only decides how a school is drawn and introduced.
 */
export type SchoolSigilKey =
  | "herbal"
  | "tcm"
  | "homeopathy"
  | "functional"
  | "practice"
  | "enterprise";

export type SchoolPresentation = {
  slug: string;
  numeral: string;
  catalogue: string;
  sigil: SchoolSigilKey;
  shortName: string;
  /** One or two plain sentences, in the approved homepage voice. */
  line: string;
  /** The catalogue-row version of the line (Direction B). */
  catalogueLine: string;
  /** Where the school sits in the garden sanctuary. */
  garden: string;
};

export const SCHOOL_PRESENTATION: SchoolPresentation[] = [
  {
    slug: "herbal-medicine",
    numeral: "I",
    catalogue: "101",
    sigil: "herbal",
    shortName: "Herbal Medicine",
    line: "Materia medica, preparation and dosage, and learning each plant the way the old herbalists did: one at a time.",
    catalogueLine: "Materia medica, preparation, dosage, and the plant studied one at a time.",
    garden: "The walled herb garden",
  },
  {
    slug: "traditional-chinese-medicine",
    numeral: "II",
    catalogue: "201",
    sigil: "tcm",
    shortName: "Traditional Chinese Medicine",
    line: "The meridians, the five phases, and pattern diagnosis: reading the whole person before naming the problem.",
    catalogueLine: "The meridians, the five phases, and pattern diagnosis of the whole person.",
    garden: "The pond pavilion",
  },
  {
    slug: "homeopathic-studies",
    numeral: "III",
    catalogue: "301",
    sigil: "homeopathy",
    shortName: "Homeopathic Studies",
    line: "The Organon, the repertory, and the art of taking a case: listening to a person until the remedy becomes clear.",
    catalogueLine: "Hahnemann's method, the repertory, and constitutional case-taking.",
    garden: "The glasshouse",
  },
  {
    slug: "functional-wellness",
    numeral: "IV",
    catalogue: "401",
    sigil: "functional",
    shortName: "Functional Wellness",
    line: "Whole-body physiology and root causes, starting with the lymphatic Atlas, a living map of how the body clears and heals.",
    catalogueLine: "Whole-body physiology and root causes, with the lymphatic Atlas.",
    garden: "The physic cottage",
  },
  {
    slug: "practice-building",
    numeral: "V",
    catalogue: "501",
    sigil: "practice",
    shortName: "Practice Building",
    line: "Intake, case notes, and follow-through: running a practice that clients trust and come back to.",
    catalogueLine: "Intake, case notes, follow-up: a practice clients trust and return to.",
    garden: "The consulting cottage",
  },
  {
    slug: "wellness-entrepreneurship",
    numeral: "VI",
    catalogue: "601",
    sigil: "enterprise",
    shortName: "Wellness Entrepreneurship",
    line: "Turning a calling into a livelihood: offers, teaching, and building something that outlasts the trend.",
    catalogueLine: "Turning a calling into a livelihood that lasts longer than a trend.",
    garden: "The orchard house",
  },
];

const BY_SLUG = new Map(SCHOOL_PRESENTATION.map((s) => [s.slug, s]));

const FALLBACK: SchoolPresentation = {
  slug: "",
  numeral: "·",
  catalogue: "—",
  sigil: "herbal",
  shortName: "",
  line: "",
  catalogueLine: "",
  garden: "The garden",
};

/** Presentation for a school slug, with a quiet fallback for new schools. */
export function schoolPresentation(slug: string | null | undefined, order?: number): SchoolPresentation {
  if (slug && BY_SLUG.has(slug)) return BY_SLUG.get(slug)!;
  if (order && order >= 1 && order <= SCHOOL_PRESENTATION.length)
    return { ...SCHOOL_PRESENTATION[order - 1], slug: slug ?? "" };
  return { ...FALLBACK, slug: slug ?? "" };
}

/** Find presentation by school name, for records that only carry the name. */
export function schoolPresentationByName(name: string | null | undefined): SchoolPresentation {
  if (!name) return FALLBACK;
  const lower = name.toLowerCase();
  return (
    SCHOOL_PRESENTATION.find((s) => lower.includes(s.shortName.toLowerCase())) ?? {
      ...FALLBACK,
      shortName: name.replace(/^School of /, ""),
    }
  );
}

const ROMAN: [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/** 7 → "VII". Returns the number as text for 0 or negatives. */
export function toRoman(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return String(n);
  let out = "";
  let rest = Math.floor(n);
  for (const [value, glyph] of ROMAN) {
    while (rest >= value) {
      out += glyph;
      rest -= value;
    }
  }
  return out;
}

/** "04" style two-digit numbering for lesson letters and catalogue rows. */
export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
