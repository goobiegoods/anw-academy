import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** The latest signed, portable copy of a diploma (a VC as a JWT). */
export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const cert = await prisma.studentCertification.findUnique({
    where: { certificateNumber: decodeURIComponent(code) },
    include: { issued: { where: { revokedAt: null }, orderBy: { issuedAt: "desc" }, take: 1 } },
  });
  if (!cert || cert.revokedAt || !cert.issued[0]) return NextResponse.json({ error: "No portable copy has been issued for this number." }, { status: 404 });
  return new NextResponse(cert.issued[0].document, { headers: { "Content-Type": "application/vc+jwt", "Content-Disposition": `attachment; filename="${cert.certificateNumber}.jwt"` } });
}
