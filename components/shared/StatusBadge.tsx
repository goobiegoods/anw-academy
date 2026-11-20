import { cn } from "@/lib/utils";

type Mood = "good" | "waiting" | "attention" | "quiet";

const MOODS: Record<string, Mood> = {
  active: "good",
  completed: "quiet",
  pending: "waiting",
  submitted: "waiting",
  under_review: "waiting",
  revision_requested: "attention",
  approved: "good",
  accepted: "good",
  rejected: "attention",
  waitlisted: "waiting",
  draft: "quiet",
  in_progress: "waiting",
  published: "good",
  not_started: "quiet",
};

const NIGHT: Record<Mood, string> = {
  good: "border-moss-lit/60 text-moss-lit",
  waiting: "border-gold/60 text-gold",
  attention: "border-[#E3A07A]/70 text-[#E3A07A]",
  quiet: "border-parchment/30 text-parchment/75",
};

const PAPER: Record<Mood, string> = {
  good: "border-moss-deep text-moss-deep",
  waiting: "border-ink/70 text-ink",
  attention: "border-copper-deep text-copper-deep",
  quiet: "border-sepia/70 text-sepia",
};

/** A small typed stamp for a record's status. */
export default function StatusBadge({
  status,
  className,
  tone = "night",
}: {
  status: string;
  className?: string;
  tone?: "night" | "paper";
}) {
  const mood = MOODS[status.toLowerCase()] ?? "quiet";
  const label = status.replace(/_/g, " ");
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em]",
        (tone === "paper" ? PAPER : NIGHT)[mood],
        className,
      )}
    >
      {label}
    </span>
  );
}
