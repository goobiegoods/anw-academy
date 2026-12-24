import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { isStage, logEvent, ownClient } from "@/lib/practice/core";

// Update a client's stage, contact details, tags or medicines.
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { profile } = await requirePractitioner();
    const { id } = await params;
    const client = await ownClient(profile.id, id);
    const body = await readObject(req);
    const data: Record<string, unknown> = {};
    const changed: string[] = [];
    if (body.stage !== undefined) {
      const stage = textField(body, "stage", 20, true);
      if (!isStage(stage)) throw new HttpError(400, "Invalid stage.");
      data.stage = stage;
      changed.push(`stage to ${stage}`);
    }
    for (const key of ["name", "email", "phone", "goals", "notes", "medications"] as const) {
      if (body[key] === undefined) continue;
      const max = key === "notes" ? 8000 : key === "goals" || key === "medications" ? 4000 : key === "email" ? 320 : 120;
      const v = textField(body, key, max, key === "name");
      if (key === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new HttpError(400, "Invalid email.");
      data[key] = v || null;
      changed.push(key);
    }
    if (body.tags !== undefined) {
      const tags = textField(body, "tags", 400).split(",").map((t) => t.trim()).filter(Boolean).slice(0, 12);
      data.tags = tags;
      changed.push("tags");
    }
    if (!changed.length) throw new HttpError(400, "Nothing to change.");
    await prisma.client.update({ where: { id: client.id }, data });
    await logEvent(profile.id, client.id, "practitioner", `Updated ${changed.join(", ")}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiError(error);
  }
}
