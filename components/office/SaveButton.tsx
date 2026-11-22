"use client";
import { useFormStatus } from "react-dom";

export default function SaveButton({ label = "Save" }: { label?: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" className="o-btn o-btn--ink" disabled={pending}>{pending ? "Saving…" : label}</button>;
}
