import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { ensurePortalToken, logEvent, newToken, ownClient } from "@/lib/practice/core";
import { DEFAULT_CONSENT, INTAKE_TEMPLATES } from "@/lib/practice/intake-templates";

// Send an intake to a client: from one of the practitioner's forms or a starter template.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { profile } = await requirePractitioner();
    const { id } = await params;
    const client = await ownClient(profile.id, id);
    const body = await readObject(req);
    const source = textField(body, "form", 80, true);
    let title: string, questions: unknown, consentText: string, formId: string | null = null;
    if (source.startsWith("template:")) {
      const t = INTAKE_TEMPLATES.find((x) => x.key === source.slice(9));
      if (!t) throw new HttpError(400, "Unknown template.");
      title = t.title; questions = t.questions; consentText = DEFAULT_CONSENT;
    } else {
      const f = await prisma.intakeForm.findFirst({ where: { id: source, practitionerId: profile.id } });
      if (!f) throw new HttpError(404, "Form not found.");
      title = f.title; questions = f.questions; consentText = f.consentText; formId = f.id;
    }
    const intake = await prisma.intakeResponse.create({
      data: { clientId: client.id, practitionerId: profile.id, formId, title, questions: questions as object, consentText, token: newToken() },
    });
    await ensurePortalToken(client.id);
    await logEvent(profile.id, client.id, "practitioner", `Sent intake "${title}" to the client's portal`);
    return NextResponse.json({ id: intake.id, path: `/care/intake/${intake.token}` }, { status: 201 });
  } catch (error) {
    return apiError(error);
  }
}
