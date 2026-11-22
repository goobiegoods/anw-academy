import { NextResponse } from "next/server";
import { didDocument } from "@/lib/credentials";

/** The Academy's did:web document: the public key that verifies portable diplomas. */
export async function GET(req: Request) {
  const doc = didDocument(process.env.ANW_PUBLIC_ORIGIN || new URL(req.url).origin);
  if (!doc) return NextResponse.json({ error: "Portable credentials are not configured." }, { status: 404 });
  return NextResponse.json(doc, { headers: { "Content-Type": "application/did+json" } });
}
