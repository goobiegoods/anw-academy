import { teachingVideo } from "@/lib/teaching-video";
import type { LectureSource } from "@/components/letters/LecturePlayer";

/** Map a Lecture row (or a lesson's legacy videoUrl) to what the player needs. */
export function lectureSource(l: { kind: string; mediaUrl: string | null; streamUrl: string | null; scheduledAt: Date | null; status: string } | null, legacyVideoUrl?: string | null): LectureSource {
  if (l?.kind === "live" && l.status !== "archived") {
    const stream = l.streamUrl ? teachingVideo(l.streamUrl) : null;
    return { kind: "live", streamSrc: stream?.src ?? null, startsAt: (l.scheduledAt ?? new Date()).toISOString() };
  }
  const url = l?.mediaUrl || legacyVideoUrl;
  const v = url ? teachingVideo(url) : null;
  if (!v) return { kind: "none" };
  return v.kind === "file" ? { kind: "file", src: v.src } : { kind: "embed", src: v.src };
}
