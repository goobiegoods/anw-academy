import { NextResponse } from "next/server";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { ownClient } from "@/lib/practice/core";
import { draftClientMessage, draftProtocolIdeas, draftSessionSummary, safetyCheck } from "@/lib/practice/apprentice";

// The Apprentice drafts; the practitioner decides. Nothing here sends anything.
export async function POST(req: Request) {
  try {
    const { profile } = await requirePractitioner();
    const body = await readObject(req);
    const kind = textField(body, "kind", 40, true);
    const client = await ownClient(profile.id, textField(body, "clientId", 60, true));
    if (kind === "safety") {
      const names = Array.isArray(body.names) ? body.names.filter((n): n is string => typeof n === "string").slice(0, 30) : [];
      return NextResponse.json(await safetyCheck(client.id, names));
    }
    // Drafts that read the client's chart need their consent on the intake form.
    if (!client.aiConsent && kind !== "message")
      throw new HttpError(403, `${client.name} hasn't agreed to assistant help on their intake yet, so the Apprentice won't read their chart. You can still search the library yourself.`);
    if (kind === "summary") return NextResponse.json(await draftSessionSummary(profile.id, client.id, textField(body, "notes", 12000, true)));
    if (kind === "ideas") return NextResponse.json(await draftProtocolIdeas(profile.id, client.id, textField(body, "focus", 300, true)));
    if (kind === "message") return NextResponse.json(await draftClientMessage(profile.id, client.id, textField(body, "purpose", 800, true)));
    throw new HttpError(400, "Unknown request.");
  } catch (error) {
    return apiError(error);
  }
}
