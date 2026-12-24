/**
 * The Café: herbs learned as drinks. Pure data types, dependency-free so the
 * admin, the garden and the pages can all import them.
 */
export type Taste = "sweet" | "bitter" | "sour" | "pungent" | "salty" | "astringent" | "aromatic" | "bland";
export type Hour = "dawn" | "day" | "dusk" | "night";
export type Season = "spring" | "summer" | "autumn" | "winter";

/** -2 cold … 0 neutral … 2 hot, the herbalist's thermal reading. */
export type Temp = -2 | -1 | 0 | 1 | 2;
/** -1 drying … 0 neutral … 1 moistening. */
export type Moisture = -1 | 0 | 1;

export type BedKey = "walled-herb-garden" | "kitchen-beds" | "meadow-edge" | "hedgerow" | "woodland-walk" | "glasshouse";

/** A lesson by course slug and position across the course (0-based), as lib/authored-overlay.ts counts them. */
export type LessonRef = { course: string; n: number; why: string };

export type Herb = {
  key: string;
  common: string;
  latin: string;
  part: string;
  family: string;
  /** "<form>:<tint>" for lib/cafe/art.ts (adds bark, root, pod, berry, mushroom, seed to the herbarium forms). */
  art: string;
  taste: Taste[];
  temp: Temp;
  moisture: Moisture;
  bed: BedKey;
  /** Where in the bed, in a few words. */
  where: string;
  /** One or two sentences, the teacher's voice. */
  note: string;
  /** The one thing to know before using it. */
  caution: string;
  lessons: LessonRef[];
  /** Same plant in lib/world/plants.ts, if it has a plate there. */
  plantKey?: string;
};

export type SafetyLevel = "food" | "ask" | "avoid";
export type SafetyLine = { level: SafetyLevel; note: string };

export type RungKey = "first-cup" | "leaf-flower" | "cold-pot" | "seed-root" | "bark-wood" | "milks" | "honey-vinegar" | "broth";

export type Rung = {
  key: RungKey;
  numeral: string;
  title: string;
  method: string;
  lede: string;
  /** Why this method suits this kind of plant: the science of the rung, plainly. */
  why: string;
};

export type Elixir = {
  slug: string;
  name: string;
  /** One line under the name on the menu board. */
  line: string;
  rung: RungKey;
  herbs: string[];
  /** Kitchen things that aren't herbs in the pantry (water, honey, milk…). */
  also: string[];
  hours: Hour[];
  seasons: Season[];
  taste: Taste[];
  temp: Temp;
  moisture: Moisture;
  /** Paragraphs: what the cup teaches and what tradition holds. Never a disease claim. */
  why: string[];
  /** Steps. [ORELE: label] marks every measure, time and temperature Orel writes. */
  method: string[];
  serve: string;
  keeps: string;
  safety: { pregnancy: SafetyLine; children: SafetyLine; medicines: SafetyLine; also?: string[] };
  lessons: LessonRef[];
  pairs: string[];
  /** A short question for the tasting journal. */
  notice: string;
};
