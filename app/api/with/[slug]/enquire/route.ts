import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { logEvent } from "@/lib/practice/core";

// A visitor asks to work with a practitioner. It lands as an enquiry on their client board.
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const p = await prisma.practitionerProfile.findFirst({ where: { pageSlug: slug, pagePublished: true, pageEnquiries: true }, select: { id: true } });
    if (!p) throw new HttpError(404, "This page isn't taking enquiries.");
    const body = await readObject(req);
    if (textField(body, "website", 200)) return NextResponse.json({ ok: true }); // bots fill the hidden field
    const name = textField(body, "name", 120, true);
    const email = textField(body, "email", 320, true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Please check your email address.");
    const message = textField(body, "message", 2000, true);
    if (body.consent !== true) throw new HttpError(400, "Please tick the box so your practitioner may reply.");
    const recent = await prisma.client.count({ where: { practitionerId: p.id, stage: "lead", createdAt: { gte: new Date(Date.now() - 3600_000) } } });
    if (recent >= 30) throw new HttpError(429, "Lots of enquiries just now. Please try again in an hour.");
    const client = await prisma.client.create({ data: { practitionerId: p.id, name, email, stage: "lead", goals: message.slice(0, 600), emailOptIn: true, tags: ["from my page"] } });
    await prisma.portalMessage.create({ data: { clientId: client.id, practitionerId: p.id, fromClient: true, body: message } });
    await logEvent(p.id, client.id, "client", "Sent an enquiry from your page");
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
