import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isOn } from "@/lib/flags";
import { issuePortable, canSign } from "@/lib/credentials";

/** A graduate asks for a signed, portable copy of their diploma. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  if (!(await isOn("credentials.portable", user))) return NextResponse.json({ error: "Portable diplomas are not offered yet." }, { status: 403 });
  if (!canSign()) return NextResponse.json({ error: "The Academy's signing key isn't set up yet." }, { status: 503 });
  const b = await req.json().catch(() => null);
  const id = typeof b?.studentCertificationId === "string" ? b.studentCertificationId : "";
  const cert = await prisma.studentCertification.findFirst({ where: { id, userId: user.id }, include: { issued: { where: { revokedAt: null }, take: 1 } } });
  if (!cert?.certificateNumber) return NextResponse.json({ error: "Diploma not found." }, { status: 404 });
  if (!cert.issued.length) {
    try { await issuePortable(cert.id, process.env.ANW_PUBLIC_ORIGIN || new URL(req.url).origin); }
    catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : "Could not issue." }, { status: 409 }); }
  }
  return NextResponse.json({ url: `/verify/${encodeURIComponent(cert.certificateNumber)}/credential.json` });
}
