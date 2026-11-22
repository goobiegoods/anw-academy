import { createPrivateKey, createPublicKey, sign as edSign, randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";

/**
 * One view of a diploma for every surface (the diploma page, the register,
 * the homepage lookup). What students see never depends on whether a
 * portable copy exists.
 */
export type CredentialRecord = {
  number: string;
  holderName: string;
  award: string;
  school: string | null;
  conferredAt: string | null;
  status: "conferred" | "revoked" | "in_progress";
  issuer: "Academy of Natural Wellness";
  portable?: { format: "vc-jwt"; url: string; issuedAt: string };
};

type CertRow = {
  id: string; certificateNumber: string | null; status: string; awardedAt: Date | null; revokedAt: Date | null;
  user: { name: string }; certification: { title: string };
  issued?: { issuedAt: Date; revokedAt: Date | null }[];
};

const SCHOOL_HINTS: [RegExp, string][] = [
  [/homeopath/i, "Homeopathic Studies"], [/herbal/i, "Herbal Medicine"], [/tcm|chinese/i, "Traditional Chinese Medicine"],
  [/functional|lymph/i, "Functional Wellness"], [/practice/i, "Practice Building"], [/entrepreneur/i, "Wellness Entrepreneurship"],
];

export function toRecord(c: CertRow): CredentialRecord {
  const conferred = (c.status === "awarded" || c.status === "conferred") && !!c.certificateNumber;
  const latest = c.issued?.find((i) => !i.revokedAt);
  return {
    number: c.certificateNumber ?? "",
    holderName: c.user.name,
    award: c.certification.title,
    school: SCHOOL_HINTS.find(([re]) => re.test(c.certification.title))?.[1] ?? null,
    conferredAt: c.awardedAt?.toISOString() ?? null,
    status: c.revokedAt ? "revoked" : conferred ? "conferred" : "in_progress",
    issuer: "Academy of Natural Wellness",
    ...(latest && c.certificateNumber && !c.revokedAt ? { portable: { format: "vc-jwt" as const, url: `/verify/${encodeURIComponent(c.certificateNumber)}/credential.json`, issuedAt: latest.issuedAt.toISOString() } } : {}),
  };
}

const include = { user: { select: { name: true } }, certification: { select: { title: true } }, issued: { select: { issuedAt: true, revokedAt: true }, orderBy: { issuedAt: "desc" as const } } };

export async function findCredential(number: string) {
  const c = await prisma.studentCertification.findUnique({ where: { certificateNumber: number }, include });
  return c ? toRecord(c) : null;
}

/** Latest entries in the public register (conferred, not revoked). */
export async function registerEntries(take = 20, cursor?: string) {
  const rows = await prisma.studentCertification.findMany({
    where: { certificateNumber: { not: null }, status: { in: ["awarded", "conferred"] }, revokedAt: null },
    orderBy: [{ awardedAt: "desc" }, { id: "desc" }],
    take: take + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    include,
  });
  return { entries: rows.slice(0, take).map((r) => ({ id: r.id, ...toRecord(r) })), next: rows.length > take ? rows[take - 1].id : null };
}

/* ---------- Portable credential (W3C VC data model, signed as a JWT with Ed25519) ---------- */

function signingKey() {
  const pem = process.env.ANW_CREDENTIAL_SIGNING_KEY;
  if (!pem) return null;
  try { return createPrivateKey(pem.replace(/\\n/g, "\n")); } catch { return null; }
}

export function issuerDid(origin = process.env.ANW_PUBLIC_ORIGIN || "https://anw.academy") {
  const u = new URL(origin);
  return `did:web:${u.host.replace(":", "%3A")}`;
}

export function didDocument(origin?: string) {
  const key = signingKey();
  if (!key) return null;
  const jwk = createPublicKey(key).export({ format: "jwk" });
  const did = issuerDid(origin);
  return {
    "@context": ["https://www.w3.org/ns/did/v1", "https://w3id.org/security/suites/jws-2020/v1"],
    id: did,
    verificationMethod: [{ id: `${did}#key-1`, type: "JsonWebKey2020", controller: did, publicKeyJwk: jwk }],
    assertionMethod: [`${did}#key-1`],
  };
}

const b64u = (v: string | Buffer) => Buffer.from(v).toString("base64url");

export async function issuePortable(studentCertificationId: string, origin?: string) {
  const key = signingKey();
  if (!key) throw new Error("No signing key: set ANW_CREDENTIAL_SIGNING_KEY.");
  const c = await prisma.studentCertification.findUnique({ where: { id: studentCertificationId }, include });
  if (!c || !c.certificateNumber || c.revokedAt || !["awarded", "conferred"].includes(c.status)) throw new Error("Only a conferred, unrevoked diploma can be issued.");
  const did = issuerDid(origin);
  const now = Math.floor(Date.now() / 1000);
  const vc = {
    "@context": ["https://www.w3.org/ns/credentials/v2"],
    id: `urn:uuid:${randomUUID()}`,
    type: ["VerifiableCredential", "AcademicDiploma"],
    issuer: { id: did, name: "Academy of Natural Wellness" },
    validFrom: (c.awardedAt ?? new Date()).toISOString(),
    credentialSubject: { name: c.user.name, achievement: { name: c.certification.title, registerNumber: c.certificateNumber } },
    credentialStatus: { id: `${(origin || process.env.ANW_PUBLIC_ORIGIN || "").replace(/\/$/, "")}/verify/${encodeURIComponent(c.certificateNumber)}`, type: "RegisterLookup" },
  };
  const header = { alg: "EdDSA", typ: "vc+jwt", kid: `${did}#key-1` };
  const payload = { iss: did, nbf: now, iat: now, jti: vc.id, vc };
  const input = `${b64u(JSON.stringify(header))}.${b64u(JSON.stringify(payload))}`;
  const jwt = `${input}.${b64u(edSign(null, Buffer.from(input), key))}`;
  return prisma.issuedCredential.create({ data: { studentCertificationId, format: "vc-jwt", document: jwt } });
}

export function canSign() {
  return !!signingKey();
}
