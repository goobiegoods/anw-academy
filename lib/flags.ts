import { cache } from "react";
import { unstable_cache } from "next/cache";
import { TAGS, SHARED_REVALIDATE_SECONDS } from "@/lib/cache-tags";
import { createHash } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { FLAG_DEFAULTS, FLAG_KEYS, type FlagKey } from "@/lib/flags-registry";

type FlagRow = { enabled: boolean; rolloutPercent: number; roles: string[]; allowlist: string[] };

/** Switch values from the database, read once per request. */
const readFlags = unstable_cache(
  async (): Promise<Record<string, FlagRow>> => {
    const rows = await prisma.featureFlag.findMany({ select: { key: true, enabled: true, rolloutPercent: true, roles: true, allowlist: true } });
    return Object.fromEntries(rows.map(({ key, ...r }) => [key, r]));
  },
  ["switches"],
  { tags: [TAGS.flags], revalidate: SHARED_REVALIDATE_SECONDS },
);

export const loadFlags = cache(async (): Promise<Record<string, FlagRow>> => {
  if (!process.env.DATABASE_URL) return {};
  try {
    return await readFlags();
  } catch {
    return {};
  }
});

/** Environment override, e.g. ANW_FLAG_PRESENCE_LIVE=true */
function envOverride(key: FlagKey): boolean | null {
  const v = process.env[`ANW_FLAG_${key.replace(/\W/g, "_").toUpperCase()}`];
  return v === "true" ? true : v === "false" ? false : null;
}

export async function isOn(key: FlagKey, user?: { id: string; role: string; email: string } | null): Promise<boolean> {
  const env = envOverride(key);
  if (env !== null) return env;
  const row = (await loadFlags())[key];
  if (!row) return FLAG_DEFAULTS[key].default;
  if (user && row.allowlist.includes(user.email.toLowerCase())) return true;
  if (!row.enabled) return false;
  if (row.roles.length && (!user || !row.roles.includes(user.role))) return false;
  if (row.rolloutPercent >= 100) return true;
  if (!user) return false;
  const bucket = parseInt(createHash("sha256").update(`${key}:${user.id}`).digest("hex").slice(0, 8), 16) % 100;
  return bucket < row.rolloutPercent;
}

/** All switches resolved for one person, for passing to client components. */
export async function flagsFor(user?: { id: string; role: string; email: string } | null): Promise<Record<FlagKey, boolean>> {
  const out = {} as Record<FlagKey, boolean>;
  for (const k of FLAG_KEYS) out[k] = await isOn(k, user);
  return out;
}
