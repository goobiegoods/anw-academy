import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getMentorUser, canHandle } from "@/lib/mentor";
import { isOn } from "@/lib/flags";

/** Add a note in the margin of a student's letter, anchored to the passage. */
export async function POST(req: Request) {
  const m = await getMentorUser();
  if (!m) return NextResponse.json({ error: "Mentors only." }, { status: 403 });
  if (!(await isOn("mentor.margin", m))) return NextResponse.json({ error: "Margin notes are switched off." }, { status: 403 });
  const b = await req.json().catch(() => null);
  const submissionId = typeof b?.submissionId === "string" ? b.submissionId : "";
  const body = typeof b?.body === "string" ? b.body.trim().slice(0, 2000) : "";
  const start = Number.isInteger(b?.start) ? b.start : -1;
  const end = Number.isInteger(b?.end) ? b.end : -1;
  const sub = await prisma.assignmentSubmission.findUnique({ where: { id: submissionId } });
  if (!sub) return NextResponse.json({ error: "Letter not found." }, { status: 404 });
  if (!(await canHandle(m, sub.userId))) return NextResponse.json({ error: "This student has another mentor." }, { status: 403 });
  if (!body || start < 0 || end <= start || end > sub.content.length) return NextResponse.json({ error: "Select a passage and write a note." }, { status: 400 });
  const note = await prisma.marginNote.create({ data: { submissionId, authorId: m.id, start, end, quote: sub.content.slice(start, end), body } });
  return NextResponse.json({ id: note.id, start, end, quote: note.quote, body, author: m.name });
}

export async function DELETE(req: Request) {
  const m = await getMentorUser();
  if (!m) return NextResponse.json({ error: "Mentors only." }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const note = await prisma.marginNote.findUnique({ where: { id }, include: { submission: { select: { status: true } } } });
  if (!note) return NextResponse.json({ error: "Note not found." }, { status: 404 });
  if (note.authorId !== m.id && !m.isAdmin) return NextResponse.json({ error: "Only the person who wrote a note can remove it." }, { status: 403 });
  if (["approved", "rejected"].includes(note.submission.status) && !m.isAdmin) return NextResponse.json({ error: "This letter has already gone back." }, { status: 409 });
  await prisma.marginNote.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
