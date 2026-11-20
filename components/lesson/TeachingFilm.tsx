"use client";
import CassettePlayer from "@/components/anw/CassettePlayer";
import { teachingVideo } from "@/lib/teaching-video";

/** A filmed teaching, presented on the lecture deck. */
export default function TeachingFilm({ url, title }: { url: string; title: string }) {
  if (!teachingVideo(url)) return null;
  return (
    <CassettePlayer
      className="my-8"
      url={url}
      label="In the teaching room"
      title={title}
      note="Watching supports your study. Lesson completion is recorded through the assessment."
    />
  );
}
