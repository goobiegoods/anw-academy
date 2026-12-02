import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { enrolledFor, tryCompleteAnwLesson } from "@/lib/anw-lesson/server";

const MAX_STATE = 200_000;

/** Save a student's working state in an ANW-format lesson, then check completion. */
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  let input: { lessonId?: unknown; state?: unknown };
  try { input = await req.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  const lessonId = typeof input?.lessonId === "string" ? input.lessonId : "";
  const state = input?.state;
  if (!lessonId || lessonId.length > 100 || !state || typeof state !== "object" || Array.isArray(state)) {
    return NextResponse.json({ error: "Invalid lesson state." }, { status: 400 });
  }
  if (JSON.stringify(state).length > MAX_STATE) return NextResponse.json({ error: "Your notes for this lesson are too long to save." }, { status: 413 });

  const lesson = await enrolledFor(user.id, lessonId, false);
  if (!lesson) return NextResponse.json({ error: "This lesson is not in your studies." }, { status: 403 });

  await prisma.lessonStudy.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    update: { state: state as object },
    create: { userId: user.id, lessonId, state: state as object },
  });
  const completion = await tryCompleteAnwLesson(user.id, lessonId);
  return NextResponse.json({ saved: true, ...completion });
}
