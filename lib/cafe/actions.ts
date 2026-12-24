"use server";
/**
 * Admin › The Café: save Orel's measures. Each [ORELE: …] slot in a Café
 * recipe is one SiteCopy row (key cafe.m.<cup>.<label>). Admin only.
 */
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getAdminUser } from "@/lib/admin";
import { TAGS } from "@/lib/cache-tags";
import { SLOT_KEYS, ELIXIR } from "./index";

export async function saveCafeMeasures(f: FormData) {
  const u = await getAdminUser();
  if (!u) throw new Error("Administrator access required.");
  const cup = String(f.get("_cup") ?? "");
  for (const [name, raw] of f.entries()) {
    if (!name.startsWith("m:")) continue;
    const key = name.slice(2);
    if (!SLOT_KEYS.has(key)) continue;
    const value = String(raw ?? "").replace(/\r\n/g, "\n").trim().slice(0, 300);
    if (!value) await prisma.siteCopy.deleteMany({ where: { key } });
    else await prisma.siteCopy.upsert({ where: { key }, update: { value, updatedBy: u.email }, create: { key, value, updatedBy: u.email } });
  }
  revalidateTag(TAGS.copy, { expire: 0 });
  revalidatePath("/cafe", "layout");
  redirect(`/admin/cafe?saved=1${ELIXIR.has(cup) ? `#${cup}` : ""}`);
}
