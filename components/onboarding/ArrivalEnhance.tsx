"use client";
import { useEffect } from "react";
// Plain JS shared with the static preview; see the file for what it does.
import { enhanceArrival } from "./arrival-enhance.js";

/** Turns on the arrival's paged letter, one-question-at-a-time and pace slider. */
export default function ArrivalEnhance({ step }: { step: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".arrival");
    if (!root) return;
    return enhanceArrival(root);
  }, [step]);
  return null;
}
