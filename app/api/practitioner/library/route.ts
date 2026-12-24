import { NextResponse } from "next/server";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError } from "@/lib/http";
import { cautionsFor, monographsFor, searchLibrary } from "@/lib/practice/library";

export async function GET(req: Request) {
  try {
    await requirePractitioner();
    const url = new URL(req.url);
    const q = (url.searchParams.get("q") || "").slice(0, 200);
    const item = (url.searchParams.get("item") || "").slice(0, 120);
    if (item) return NextResponse.json({ cautions: cautionsFor(item, 3), monographs: monographsFor(item) });
    return NextResponse.json({ hits: searchLibrary(q, 15) });
  } catch (error) {
    return apiError(error);
  }
}
