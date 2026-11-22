import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isOn } from "@/lib/flags";

/** Join or leave a study circle. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  if (!(await isOn("community.circles", user))) return NextResponse.json({ error: "Study circles are not open." }, { status: 403 });
  const b = await req.json().catch(() => null);
  const circleId = typeof b?.circleId === "string" ? b.circleId : "";
  const action = b?.action === "leave" ? "leave" : "join";
  const circle = await prisma.studyCircle.findUnique({ where: { id: circleId }, include: { _count: { select: { members: true } } } });
  if (!circle) return NextResponse.json({ error: "Circle not found." }, { status: 404 });
  if (action === "leave") {
    await prisma.circleMembership.deleteMany({ where: { circleId, userId: user.id } });
    return NextResponse.json({ ok: true, member: false });
  }
  if (!circle.open) return NextResponse.json({ error: "This circle isn't taking new members." }, { status: 409 });
  if (circle._count.members >= circle.capacity) return NextResponse.json({ error: "This circle is full." }, { status: 409 });
  await prisma.circleMembership.upsert({ where: { circleId_userId: { circleId, userId: user.id } }, update: {}, create: { circleId, userId: user.id } });
  return NextResponse.json({ ok: true, member: true });
}
