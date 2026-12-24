import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, readObject } from "@/lib/http";
import { ensurePortalToken, logEvent, newToken, ownClient } from "@/lib/practice/core";

// Get the client's private portal link, or replace it (the old link stops working).
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { profile } = await requirePractitioner();
    const { id } = await params;
    const client = await ownClient(profile.id, id);
    const body = await readObject(req);
    let token: string;
    if (body.replace === true) {
      token = newToken();
      await prisma.client.update({ where: { id: client.id }, data: { portalToken: token } });
      await logEvent(profile.id, client.id, "practitioner", "Replaced the portal link; the old one no longer opens");
    } else token = await ensurePortalToken(client.id);
    return NextResponse.json({ path: `/care/${token}` });
  } catch (error) {
    return apiError(error);
  }
}
