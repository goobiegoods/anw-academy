import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

/** Save where a student is in a lecture ("you stopped at 12:40"). */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const lectureId = typeof b?.lectureId === "string" ? b.lectureId : "";
  const positionSec = Number.isInteger(b?.positionSec) ? Math.max(0, Math.min(b.positionSec, 86400)) : -1;
  if (!lectureId || positionSec < 0) return NextResponse.json({ error: "Lecture and position are required." }, { status: 400 });
  const lecture = await prisma.lecture.findFirst({ where: { id: lectureId, published: true }, select: { id: true, durationSec: true } });
  if (!lecture) return NextResponse.json({ error: "Lecture not found." }, { status: 404 });
  const d = Number.isInteger(b?.durationSec) && b.durationSec > 0 ? b.durationSec : null;
  if (d && !lecture.durationSec) await prisma.lecture.update({ where: { id: lecture.id }, data: { durationSec: d } });
  await prisma.lectureProgress.upsert({ where: { userId_lectureId: { userId: user.id, lectureId } }, update: { positionSec }, create: { userId: user.id, lectureId, positionSec } });
  return NextResponse.json({ ok: true });
}
