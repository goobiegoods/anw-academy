"use client";
import { useEffect } from "react";
import { attachWalk } from "@/lib/garden/walk-client";

/**
 * The garden walk's only client code. The walk itself is server-rendered
 * markup (lib/garden/walk.ts) inside #rootId; this attaches the walking,
 * the plant sheet, the basket and the plan to it, and detaches on leave.
 */
export default function GardenWalkClient({ rootId }: { rootId: string }) {
  useEffect(() => {
    const el = document.getElementById(rootId)?.querySelector<HTMLElement>("[data-gw]");
    return el ? attachWalk(el) : undefined;
  }, [rootId]);
  return null;
}
