/**
 * The scene system (typed entry point). Scenes are data plus pure parts that
 * return SVG markup (lib/world/engine.js, ported from design/vision/scene.js).
 * Lighting is never drawn in: parts paint with s-* classes and <html data-tod>
 * chooses the light (app/ds.css). See design/ARCHITECTURE.md › Scene system.
 */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore -- plain JS module of string builders
import ENGINE from "./engine.js";

export type TimeOfDay = "dawn" | "day" | "dusk" | "night";
export type SceneId = "campus" | "readingRoom";
export type Camera = { x: number; y: number; w: number; h: number };
export type SceneSchool = { slug: string; name: string; numeral?: string | null; placeKey?: string | null; placeName?: string | null };
export type Place = { key: string; numeral: string; name: string; sub: string; x: number; y: number; plot?: string; reserved?: boolean };
export type PresencePerson = { id: string; seat: string; seed: number; activity: string; doing: string; name: string | null; illustrative: boolean };

/* eslint-disable @typescript-eslint/no-explicit-any */
const E = ENGINE as any;

export const CAMERAS = {
  campusFull: { x: 0, y: 0, w: 1600, h: 900 },
  campusWide: { x: -420, y: 0, w: 2020, h: 900 },
  campusHero: { x: -300, y: 40, w: 1560, h: 878 },
  campusHeroNarrow: { x: 560, y: 260, w: 700, h: 560 },
  campusWindow: { x: 640, y: 330, w: 900, h: 300 },
  readingRoom: { x: 0, y: 0, w: 1440, h: 800 },
} satisfies Record<string, Camera>;

export const PLOTS: Record<string, { name: string; x: number; y: number; free?: boolean }> = E.scenes.campus.plots;

export function campusPlaces(schools: SceneSchool[]): Place[] {
  return E.scenes.campus.placesFor(schools);
}

export function readingRoomSeats(): { id: string; x: number; y: number; seed: number }[] {
  return E.scenes.readingRoom.seats;
}

/** Placeholder presence: deterministic, clearly illustrative figures. */
export function placeholderPresence(room: string, seats = readingRoomSeats()): { room: string; count: number | null; illustrative: true; people: PresencePerson[] } {
  return E.presence.snapshot(room, seats);
}

export function look(seed: number): { coat: string; skin: string; hair: string } {
  return E.look(seed);
}

let uid = 0;
export function renderScene(
  scene: SceneId,
  opts: {
    camera?: Camera;
    fit?: "meet" | "slice";
    /** Which edge to keep when slicing (default centre). */
    align?: "xMinYMid" | "xMidYMid" | "xMaxYMid";
    label: string;
    schools?: SceneSchool[];
    lit?: Record<string, number>;
    interactive?: boolean;
    people?: PresencePerson[];
  },
): string {
  const spec = E.scenes[scene];
  const id = `sc${++uid % 100000}`;
  const cam = opts.camera ?? { x: 0, y: 0, w: spec.w, h: spec.h };
  const people = opts.people ?? (spec.seats ? placeholderPresence(spec.id, spec.seats).people : []);
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  return `<svg viewBox="${cam.x} ${cam.y} ${cam.w} ${cam.h}" preserveAspectRatio="${opts.align ?? "xMidYMid"} ${opts.fit === "meet" ? "meet" : "slice"}" role="img" aria-label="${esc(opts.label)}" focusable="false">${spec.draw(id, { ...opts, people })}</svg>`;
}

export function sealSvg(opts: { size?: number; orbit?: boolean; label?: string } = {}): string {
  return E.seal(opts);
}
