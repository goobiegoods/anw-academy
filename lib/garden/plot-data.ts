/** What the garden shows in Your Plot (filled by lib/garden/plot.ts). */
export type PlotData =
  | { state: "guest" }
  | { state: "student"; name: string | null; finished: number; herbs: string[]; next: { herb: string; title: string; href: string } | null; sample?: boolean };
