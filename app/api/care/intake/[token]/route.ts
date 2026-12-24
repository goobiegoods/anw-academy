import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { logEvent } from "@/lib/practice/core";
import { findRedFlags, type IntakeQuestion } from "@/lib/practice/intake-templates";

// A client submits their intake through the private link. No account needed.
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await params;
    const intake = await prisma.intakeResponse.findUnique({ where: { token } });
    if (!intake) throw new HttpError(404, "This link isn't valid.");
    if (intake.status === "completed") throw new HttpError(409, "This form has already been sent. Thank you.");
    const body = await readObject(req);
    const raw = (body.answers && typeof body.answers === "object" ? body.answers : {}) as Record<string, unknown>;
    const questions = intake.questions as unknown as IntakeQuestion[];
    const answers: Record<string, string> = {};
    for (const q of questions) {
      const v = typeof raw[q.id] === "string" ? (raw[q.id] as string).trim().slice(0, 4000) : "";
      if (q.required && !v) throw new HttpError(400, `Please answer: ${q.label}`);
      if (v) answers[q.id] = v;
    }
    const signed = textField(body, "signedName", 120, true);
    if (body.consent !== true) throw new HttpError(400, "Please read and agree to the consent before sending.");
    const redFlags = findRedFlags(Object.values(answers).join("\n"));
    const ai = body.consentAi === true, sms = body.consentSms === true, email = body.consentEmail === true;
    await prisma.intakeResponse.update({
      where: { id: intake.id },
      data: { answers, status: "completed", completedAt: new Date(), consentSignedName: signed, consentSignedAt: new Date(), consentAi: ai, consentSms: sms, consentEmail: email, redFlags },
    });
    await prisma.client.update({
      where: { id: intake.clientId },
      data: {
        aiConsent: ai, smsOptIn: sms, smsOptInAt: sms ? new Date() : null, emailOptIn: email, lastContactAt: new Date(),
        ...(answers.medications ? { medications: answers.medications } : {}),
      },
    });
    await logEvent(intake.practitionerId, intake.clientId, "client", `Completed intake "${intake.title}" and signed consent as ${signed}`, redFlags.length ? `Needs a look: ${redFlags.join(", ")}` : undefined);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
