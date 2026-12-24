import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/http";

export const STAGES = [
  { key: "lead", label: "Enquiries" },
  { key: "booked", label: "Booked" },
  { key: "active", label: "Active care" },
  { key: "maintenance", label: "Maintenance" },
  { key: "past", label: "Past clients" },
] as const;
export type StageKey = (typeof STAGES)[number]["key"];
export const isStage = (v: string): v is StageKey => STAGES.some((s) => s.key === v);

export const newToken = () => randomBytes(24).toString("base64url");

export async function logEvent(
  practitionerId: string,
  clientId: string | null,
  actor: "practitioner" | "client" | "apprentice",
  action: string,
  detail?: string,
) {
  await prisma.practiceEvent.create({
    data: { practitionerId, clientId, actor, action, detail: detail?.slice(0, 2000) },
  });
}

export async function ownClient(practitionerId: string, clientId: string) {
  const client = await prisma.client.findFirst({ where: { id: clientId, practitionerId } });
  if (!client) throw new HttpError(404, "Client not found.");
  return client;
}

export async function ensurePortalToken(clientId: string) {
  const c = await prisma.client.findUnique({ where: { id: clientId }, select: { portalToken: true } });
  if (c?.portalToken) return c.portalToken;
  const token = newToken();
  await prisma.client.update({ where: { id: clientId }, data: { portalToken: token } });
  return token;
}

export type ProtocolItem = {
  kind: "herb" | "remedy" | "food" | "lifestyle";
  name: string;
  preparation?: string;
  dose?: string;
  timing?: string;
  duration?: string;
  notes?: string;
  sources?: string[];
};

export function cleanItems(value: unknown): ProtocolItem[] {
  if (!Array.isArray(value)) throw new HttpError(400, "Invalid items.");
  if (value.length > 40) throw new HttpError(400, "A protocol holds at most 40 items.");
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  return value.map((raw) => {
    const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
    const kind = ["herb", "remedy", "food", "lifestyle"].includes(String(r.kind)) ? (r.kind as ProtocolItem["kind"]) : "herb";
    const name = s(r.name, 120);
    if (!name) throw new HttpError(400, "Every item needs a name.");
    return {
      kind,
      name,
      preparation: s(r.preparation, 200),
      dose: s(r.dose, 200),
      timing: s(r.timing, 200),
      duration: s(r.duration, 120),
      notes: s(r.notes, 1200),
      sources: Array.isArray(r.sources) ? r.sources.filter((x): x is string => typeof x === "string").slice(0, 6).map((x) => x.slice(0, 200)) : [],
    };
  });
}

export function appOrigin(req: Request) {
  const u = new URL(req.url);
  return `${u.protocol}//${u.host}`;
}
