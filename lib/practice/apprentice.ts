// The Apprentice: the practice assistant. It reminds, drafts and checks for the
// practitioner. It never sends anything to a client, never diagnoses, never
// suggests prescription medicines and never sets doses. Every draft is logged.
import Anthropic from "@anthropic-ai/sdk";
import { prisma } from "@/lib/prisma";
import { searchLibrary, cautionsFor, type LibraryHit } from "./library";
import { logEvent } from "./core";

export type Reminder = { tone: "urgent" | "due" | "gentle"; text: string; href: string; clientName?: string };

const DAY = 86_400_000;

export async function remindersFor(practitionerId: string): Promise<Reminder[]> {
  const now = new Date();
  const [followups, waiting, flagged, reviews, unread, quiet, enquiries] = await Promise.all([
    prisma.clientSession.findMany({
      where: { practitionerId, followUpDate: { lte: new Date(now.getTime() + 2 * DAY) } },
      include: { client: { select: { id: true, name: true, stage: true } } },
      orderBy: { followUpDate: "asc" },
      take: 20,
    }),
    prisma.intakeResponse.findMany({
      where: { practitionerId, status: "sent", createdAt: { lte: new Date(now.getTime() - 2 * DAY) } },
      include: { client: { select: { id: true, name: true } } },
      take: 10,
    }),
    prisma.intakeResponse.findMany({
      where: { practitionerId, status: "completed", NOT: { redFlags: { isEmpty: true } }, completedAt: { gte: new Date(now.getTime() - 14 * DAY) } },
      include: { client: { select: { id: true, name: true } } },
      take: 10,
    }),
    prisma.protocol.findMany({
      where: { practitionerId, status: "shared", reviewDate: { lte: now } },
      include: { client: { select: { id: true, name: true } } },
      take: 10,
    }),
    prisma.portalMessage.findMany({
      where: { practitionerId, fromClient: true, readAt: null },
      include: { client: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.client.findMany({
      where: { practitionerId, stage: { in: ["active", "maintenance"] }, OR: [{ lastContactAt: null }, { lastContactAt: { lte: new Date(now.getTime() - 45 * DAY) } }], createdAt: { lte: new Date(now.getTime() - 45 * DAY) } },
      take: 6,
    }),
    prisma.client.findMany({
      where: { practitionerId, stage: "lead", tags: { has: "from my page" }, createdAt: { gte: new Date(now.getTime() - 7 * DAY) } },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);
  const r: Reminder[] = [];
  for (const i of flagged)
    r.push({ tone: "urgent", clientName: i.client.name, href: `/practitioner/clients/${i.client.id}?tab=intake`, text: `${i.client.name}'s intake mentions: ${i.redFlags.join(", ")}. Read it before the session and consider referring them to medical care.` });
  for (const c of enquiries)
    r.push({ tone: "due", clientName: c.name, href: `/practitioner/clients/${c.id}?tab=messages`, text: `New enquiry from ${c.name} through your page. A reply within a day makes a good first impression.` });
  const seenMsg = new Set<string>(enquiries.map((c) => c.id));
  for (const m of unread) {
    if (seenMsg.has(m.client.id)) continue;
    seenMsg.add(m.client.id);
    r.push({ tone: "due", clientName: m.client.name, href: `/practitioner/clients/${m.client.id}?tab=messages`, text: `${m.client.name} wrote to you in their portal.` });
  }
  const seenFu = new Set<string>();
  for (const s of followups) {
    if (!s.followUpDate || s.client.stage === "past" || seenFu.has(s.client.id)) continue;
    // Only the newest session's follow-up counts.
    const newer = await prisma.clientSession.count({ where: { clientId: s.client.id, sessionDate: { gt: s.sessionDate } } });
    if (newer) continue;
    seenFu.add(s.client.id);
    const late = s.followUpDate < now;
    r.push({ tone: late ? "due" : "gentle", clientName: s.client.name, href: `/practitioner/clients/${s.client.id}?tab=sessions`, text: late ? `Follow-up with ${s.client.name} was due ${s.followUpDate.toDateString()}.` : `Follow-up with ${s.client.name} is coming up on ${s.followUpDate.toDateString()}.` });
  }
  for (const p of reviews)
    r.push({ tone: "due", clientName: p.client.name, href: `/practitioner/clients/${p.client.id}/protocols/${p.id}`, text: `Review "${p.title}" with ${p.client.name}: its review date has passed.` });
  for (const i of waiting)
    r.push({ tone: "gentle", clientName: i.client.name, href: `/practitioner/clients/${i.client.id}?tab=intake`, text: `${i.client.name} hasn't filled in "${i.title}" yet. A gentle nudge in their portal may help.` });
  for (const c of quiet)
    r.push({ tone: "gentle", clientName: c.name, href: `/practitioner/clients/${c.id}`, text: `You haven't been in touch with ${c.name} for over six weeks.` });
  return r;
}

/* ---------------------------------------------------------------- drafts */

const RULES = `You are the Apprentice, the practice assistant inside the Academy of Natural Wellness Practitioner OS. You work for a trained herbalist, homeopath, TCM or functional wellness practitioner, never for their client directly.
Hard rules, never broken:
- Everything you write is a draft for the practitioner to review. Never address the client as if it will be sent unreviewed.
- Never diagnose or name a disease as a conclusion. Describe patterns in the language of the practitioner's tradition and say that is what you are doing.
- Never suggest prescription medicines, and never suggest starting, stopping or changing any medicine a doctor prescribed.
- Never give doses, amounts, frequencies or potencies. Write "[dose: practitioner to set]" wherever one would go.
- Make no claims that anything cures or treats disease.
- Use only the Academy library passages and the client facts you are given. If they don't cover something, say so.
- If anything suggests urgent risk (chest pain, self-harm, bleeding in pregnancy, trouble breathing, fainting, sudden severe headache), lead with a line telling the practitioner to refer the client to emergency or medical care.
- Plain, warm, short. No markdown headings.`;

function cite(h: LibraryHit) {
  return `${h.courseTitle}, lesson ${h.lessonIndex + 1}: ${h.lessonTitle}`;
}

async function llm(prompt: string, max = 700): Promise<string | null> {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const res = await client.messages.create({
      model: process.env.ANW_APPRENTICE_MODEL || "claude-sonnet-4-6",
      max_tokens: max,
      system: RULES,
      messages: [{ role: "user", content: prompt }],
    });
    const text = res.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim();
    return text || null;
  } catch {
    return null;
  }
}

const DOSE = /\b\d+(\.\d+)?\s?(mg|g|ml|mL|drops?|tsp|tbsp|teaspoons?|tablespoons?|capsules?|cups?|times (a|per) day|x\/day|c|ch|x|lm|iu)\b/gi;
/** Last line of defence: strip anything that looks like a dose. */
export function stripDoses(text: string) {
  return text.replace(DOSE, "[dose: practitioner to set]");
}

export type Draft = { text: string; sources: string[]; cautions: { name: string; text: string; source: string }[]; usedAi: boolean };

export async function draftSessionSummary(practitionerId: string, clientId: string, notes: string): Promise<Draft> {
  const ai = await llm(
    `Turn these session notes into a tidy summary for the client's chart: what was discussed, what the practitioner observed, what was agreed, and next steps. Keep the practitioner's words where you can.\n\nNotes:\n${notes.slice(0, 8000)}`,
    600,
  );
  const fallback = notes
    .split(/\n+|(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20)
    .slice(0, 6)
    .map((s) => `- ${s}`)
    .join("\n");
  const text = stripDoses(ai ?? `Summary (from your notes):\n${fallback || notes.slice(0, 600)}`);
  await logEvent(practitionerId, clientId, "apprentice", "Drafted a session summary", text.slice(0, 400));
  return { text, sources: [], cautions: [], usedAi: !!ai };
}

export async function draftProtocolIdeas(
  practitionerId: string,
  clientId: string,
  focus: string,
): Promise<Draft> {
  const client = await prisma.client.findUnique({
    where: { id: clientId },
    include: { intakes: { where: { status: "completed" }, orderBy: { completedAt: "desc" }, take: 1 } },
  });
  const hits = searchLibrary(focus, 8);
  const sources = hits.map(cite);
  const passages = hits.map((h, i) => `[${i + 1}] ${cite(h)}\n${h.paragraph}`).join("\n\n");
  const facts = [
    client?.goals && `Goals: ${client.goals}`,
    client?.medications && `Medicines and supplements listed: ${client.medications}`,
    client?.intakes[0]?.answers && `Latest intake answers: ${JSON.stringify(client.intakes[0].answers).slice(0, 2500)}`,
  ]
    .filter(Boolean)
    .join("\n");
  const ai = await llm(
    `The practitioner wants ideas for a protocol focused on: "${focus}".\n\nClient facts:\n${facts || "None recorded."}\n\nAcademy library passages:\n${passages || "None found."}\n\nSuggest 3 to 5 items (herbs, remedies, foods or lifestyle steps) the practitioner might consider, each with one line on why, citing the passage number. Then list any cautions from the passages that apply to this client's medicines, pregnancy status or other facts. No doses.`,
    800,
  );
  const fallback = hits.length
    ? `Library lessons that speak to "${focus}":\n${hits.map((h, i) => `[${i + 1}] ${cite(h)}: ${h.paragraph.slice(0, 220)}…`).join("\n")}\n\nThe Apprentice drafts fuller ideas once an AI key is connected. Nothing here sets a dose.`
    : `I couldn't find lessons in the Academy library for "${focus}". Try other words, such as an herb name or a pattern.`;
  const text = stripDoses(ai ?? fallback);
  await logEvent(practitionerId, clientId, "apprentice", `Drafted protocol ideas for "${focus.slice(0, 80)}"`, text.slice(0, 400));
  return { text, sources, cautions: [], usedAi: !!ai };
}

export async function draftClientMessage(practitionerId: string, clientId: string, purpose: string): Promise<Draft> {
  const client = await prisma.client.findUnique({ where: { id: clientId }, select: { name: true } });
  const practitioner = await prisma.practitionerProfile.findUnique({ where: { id: practitionerId }, select: { displayName: true } });
  const first = client?.name.split(" ")[0] || "there";
  const ai = await llm(
    `Draft a short, warm portal message from ${practitioner?.displayName || "the practitioner"} to their client ${first}. Purpose: ${purpose.slice(0, 600)}. Three to five sentences. No health claims, no doses, no diagnosis.`,
    300,
  );
  const text = stripDoses(ai ?? `Hi ${first},\n\n${purpose.trim()}\n\nWarmly,\n${practitioner?.displayName ?? ""}`);
  await logEvent(practitionerId, clientId, "apprentice", "Drafted a client message", text.slice(0, 400));
  return { text, sources: [], cautions: [], usedAi: !!ai };
}

/** Safety check for a protocol: library cautions for every item, matched against the client's facts. */
export async function safetyCheck(clientId: string, names: string[]) {
  const client = await prisma.client.findUnique({
    where: { id: clientId },
    include: { intakes: { where: { status: "completed" }, orderBy: { completedAt: "desc" }, take: 1 } },
  });
  const answers = (client?.intakes[0]?.answers ?? {}) as Record<string, string>;
  const pregnancy = String(answers.pregnant || "");
  const meds = [client?.medications, answers.medications].filter(Boolean).join("; ");
  const flags: string[] = [];
  if (pregnancy && !/^no$/i.test(pregnancy)) flags.push(`Intake says: ${pregnancy}. Herbal 106 calls pregnancy "the most conservative herbalism".`);
  if (meds) flags.push(`Medicines and supplements listed: ${meds.slice(0, 300)}. Check every item for interactions (Herbal 102, lesson 2).`);
  const items = [...new Set(names.map((n) => n.trim()).filter((n) => n.length > 2))].slice(0, 20);
  const cautions = items.flatMap((name) =>
    cautionsFor(name, 2).map((h) => ({ name, text: h.paragraph, source: cite(h) })),
  );
  return { flags, cautions };
}
