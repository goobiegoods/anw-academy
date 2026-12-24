import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, readObject, textField } from "@/lib/http";
import { ensurePortalToken, logEvent, ownClient } from "@/lib/practice/core";

// Post a message to the client's private portal. Nothing leaves the Academy:
// email and text notices arrive once a provider is connected and the client opted in.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { profile } = await requirePractitioner();
    const { id } = await params;
    const client = await ownClient(profile.id, id);
    const body = await readObject(req);
    const text = textField(body, "body", 4000, true);
    const m = await prisma.portalMessage.create({ data: { clientId: client.id, practitionerId: profile.id, body: text } });
    await prisma.portalMessage.updateMany({ where: { clientId: client.id, fromClient: true, readAt: null }, data: { readAt: new Date() } });
    await prisma.client.update({ where: { id: client.id }, data: { lastContactAt: new Date() } });
    await ensurePortalToken(client.id);
    await logEvent(profile.id, client.id, "practitioner", "Wrote in the client's portal");
    return NextResponse.json({ id: m.id }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
