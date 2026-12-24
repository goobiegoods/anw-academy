import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { logEvent } from "@/lib/practice/core";

// A client writes to their practitioner from the portal.
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await params;
    const client = await prisma.client.findUnique({ where: { portalToken: token } });
    if (!client) throw new HttpError(404, "This link isn't valid.");
    const body = await readObject(req);
    const text = textField(body, "body", 3000, true);
    const recent = await prisma.portalMessage.count({ where: { clientId: client.id, fromClient: true, createdAt: { gte: new Date(Date.now() - 3600_000) } } });
    if (recent >= 20) throw new HttpError(429, "That's a lot of messages in an hour. Please wait a little.");
    await prisma.portalMessage.create({ data: { clientId: client.id, practitionerId: client.practitionerId, fromClient: true, body: text } });
    await logEvent(client.practitionerId, client.id, "client", "Wrote a message in their portal");
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
