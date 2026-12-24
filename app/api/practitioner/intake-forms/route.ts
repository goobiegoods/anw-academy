import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { DEFAULT_CONSENT, INTAKE_TEMPLATES, type IntakeQuestion } from "@/lib/practice/intake-templates";

const KINDS = ["text", "long", "yesno", "scale", "choice"];

// Copy a starter template into the practitioner's own forms, or save an edited form.
export async function POST(req: Request) {
  try {
    const { profile } = await requirePractitioner();
    const body = await readObject(req);
    if (typeof body.template === "string") {
      const t = INTAKE_TEMPLATES.find((x) => x.key === body.template);
      if (!t) throw new HttpError(400, "Unknown template.");
      const f = await prisma.intakeForm.create({ data: { practitionerId: profile.id, title: t.title, modality: t.modality, questions: t.questions, consentText: DEFAULT_CONSENT } });
      return NextResponse.json({ id: f.id }, { status: 201 });
    }
    const id = textField(body, "id", 60, true);
    const form = await prisma.intakeForm.findFirst({ where: { id, practitionerId: profile.id } });
    if (!form) throw new HttpError(404, "Form not found.");
    if (!Array.isArray(body.questions) || body.questions.length > 60) throw new HttpError(400, "Invalid questions.");
    const questions: IntakeQuestion[] = body.questions.map((q, i) => {
      const r = (q && typeof q === "object" ? q : {}) as Record<string, unknown>;
      const label = typeof r.label === "string" ? r.label.trim().slice(0, 400) : "";
      if (!label) throw new HttpError(400, `Question ${i + 1} needs words.`);
      const kind = KINDS.includes(String(r.kind)) ? (r.kind as IntakeQuestion["kind"]) : "long";
      const options = kind === "choice" && Array.isArray(r.options) ? r.options.filter((o): o is string => typeof o === "string" && !!o.trim()).map((o) => o.trim().slice(0, 80)).slice(0, 12) : undefined;
      return { id: typeof r.id === "string" && /^[a-z0-9_-]{1,40}$/i.test(r.id) ? r.id : `q${i + 1}`, label, kind, options, required: r.required === true };
    });
    await prisma.intakeForm.update({ where: { id }, data: { title: textField(body, "title", 120, true), questions, consentText: textField(body, "consentText", 4000, true) } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
