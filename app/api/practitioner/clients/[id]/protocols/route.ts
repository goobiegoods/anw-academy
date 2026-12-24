import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, readObject, textField } from "@/lib/http";
import { logEvent, ownClient } from "@/lib/practice/core";

// Start a new protocol draft for a client.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { profile } = await requirePractitioner();
    const { id } = await params;
    const client = await ownClient(profile.id, id);
    const body = await readObject(req);
    const title = textField(body, "title", 120) || "New protocol";
    const p = await prisma.protocol.create({ data: { clientId: client.id, practitionerId: profile.id, title, items: [] } });
    await logEvent(profile.id, client.id, "practitioner", `Started protocol "${title}"`);
    return NextResponse.json({ id: p.id, path: `/practitioner/clients/${client.id}/protocols/${p.id}` }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
