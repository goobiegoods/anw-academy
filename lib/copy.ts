import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { COPY, type CopyKey } from "@/lib/copy-registry";

/** All edited copy, read once per request. Unedited keys fall back to defaults. */
export const loadCopy = cache(async (): Promise<Record<string, string>> => {
  if (!process.env.DATABASE_URL) return {};
  try {
    const rows = await prisma.siteCopy.findMany();
    return Object.fromEntries(rows.map((r) => [r.key, r.value]));
  } catch {
    return {};
  }
});

export type Copy = (key: CopyKey, vars?: Record<string, string>) => string;

export async function getCopy(): Promise<Copy> {
  const edited = await loadCopy();
  return (key, vars) => {
    let v = edited[key] ?? COPY[key].default;
    if (vars) for (const [k, val] of Object.entries(vars)) v = v.split(`{${k}}`).join(val);
    return v;
  };
}

/** "Learn to see|the whole person." → ["Learn to see", "the whole person."] */
export function splitGold(v: string): [string, string] {
  const i = v.indexOf("|");
  return i === -1 ? [v, ""] : [v.slice(0, i), v.slice(i + 1)];
}

export function paragraphs(v: string): string[] {
  return v.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

export function lines(v: string): string[] {
  return v.split("\n").map((l) => l.trim()).filter(Boolean);
}
