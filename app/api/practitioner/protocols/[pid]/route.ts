import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { cleanItems, ensurePortalToken, logEvent } from "@/lib/practice/core";

async function own(practitionerId: string, pid: string) {
  const p = await prisma.protocol.findFirst({ where: { id: pid, practitionerId } });
  if (!p) throw new HttpError(404, "Protocol not found.");
  return p;
}

// Save a protocol. With { share: true } it also appears in the client's portal.
export async function PUT(req: Request, { params }: { params: Promise<{ pid: string }> }) {
  try {
    const { profile } = await requirePractitioner();
    const { pid } = await params;
    const p = await own(profile.id, pid);
    const body = await readObject(req);
    const items = cleanItems(body.items);
    const review = textField(body, "reviewDate", 40);
    if (review && !Number.isFinite(Date.parse(review))) throw new HttpError(400, "Invalid review date.");
    const share = body.share === true;
    const archive = body.archive === true;
    if (share) {
      const missing = items.filter((i) => (i.kind === "herb" || i.kind === "remedy") && !i.dose);
      if (missing.length) throw new HttpError(400, `Set a dose for ${missing.map((m) => m.name).join(", ")} before sharing.`);
    }
    await prisma.protocol.update({
      where: { id: p.id },
      data: {
        title: textField(body, "title", 120, true),
        intro: textField(body, "intro", 3000) || null,
        items,
        reviewDate: review ? new Date(review) : null,
        ...(share ? { status: "shared", sharedAt: new Date() } : {}),
        ...(archive ? { status: "archived" } : {}),
      },
    });
    if (share) {
      await ensurePortalToken(p.clientId);
      await prisma.client.update({ where: { id: p.clientId }, data: { lastContactAt: new Date() } });
    }
    await logEvent(profile.id, p.clientId, "practitioner", share ? `Shared protocol "${p.title}" in the client's portal` : archive ? `Archived protocol "${p.title}"` : `Saved protocol "${p.title}"`);
    return NextResponse.json({ ok: true, status: share ? "shared" : archive ? "archived" : p.status });
  } catch (error) {
    return apiError(error);
  }
}
