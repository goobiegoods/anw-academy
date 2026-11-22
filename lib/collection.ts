import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type EarnedItem = { key: string; kind: string; title: string; latinName: string | null; artKey: string };

/**
 * Inside the lesson-completion transaction: press the lesson's plate, and
 * strike the module's seal when every lesson in the module is finished.
 * Idempotent (unique per student and collectible).
 */
export async function awardForLessonInTransaction(
  tx: Prisma.TransactionClient,
  userId: string,
  lessonId: string,
  moduleId: string,
  moduleLessonIds: string[],
): Promise<EarnedItem[]> {
  const earned: EarnedItem[] = [];
  const give = async (sourceType: string, sourceId: string) => {
    const items = await tx.collectible.findMany({ where: { sourceType, sourceId } });
    for (const c of items) {
      const had = await tx.studentCollectible.findUnique({ where: { userId_collectibleKey: { userId, collectibleKey: c.key } } });
      if (had) continue;
      await tx.studentCollectible.create({ data: { userId, collectibleKey: c.key, sourceId } });
      earned.push({ key: c.key, kind: c.kind, title: c.title, latinName: c.latinName, artKey: c.artKey });
    }
  };
  await give("lesson", lessonId);
  const done = await tx.lessonProgress.count({ where: { userId, lessonId: { in: moduleLessonIds }, completed: true } });
  if (done === moduleLessonIds.length) await give("module", moduleId);
  return earned;
}

/** A student's shelf: earned items in order, plus the next empty places. */
export async function shelfFor(userId: string) {
  const items = await prisma.studentCollectible.findMany({ where: { userId }, orderBy: { earnedAt: "asc" }, include: { collectible: true } });
  return items.map((i) => ({ key: i.collectibleKey, kind: i.collectible.kind, title: i.collectible.title, latinName: i.collectible.latinName, artKey: i.collectible.artKey, earnedAt: i.earnedAt }));
}
