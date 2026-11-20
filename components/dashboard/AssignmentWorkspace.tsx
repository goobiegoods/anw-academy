"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StatusBadge from "@/components/shared/StatusBadge";

export type AssignmentWorkspaceItem = {
  id: string;
  title: string;
  prompt: string;
  course: string;
  school: string;
  wuValue: number;
  submission: { content: string; status: string; feedback: string | null } | null;
};

function AssignmentCard({ item }: { item: AssignmentWorkspaceItem }) {
  const router = useRouter();
  const [content, setContent] = useState(item.submission?.content ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const status = item.submission?.status ?? "not_started";
  const locked = status === "submitted" || status === "under_review" || status === "approved";

  async function save(action: "draft" | "submit") {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId: item.id, content, action }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error ?? "Coursework could not be saved.");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Coursework could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="anw-paper border border-parchment-fold p-[clamp(20px,4vw,40px)] shadow-letter">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-double border-ink pb-4 font-mono text-[11.5px] uppercase tracking-[0.14em] text-sepia">
        <span>Write back · {item.course}</span>
        <span className="flex items-center gap-3">
          <StatusBadge status={status} tone="paper" />
          <span className="text-copper-deep">{item.wuValue} WU after approval</span>
        </span>
      </div>
      <p className="m-0 mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">{item.school}</p>
      <h2 className="m-0 mt-1.5 font-display text-[28px] font-normal leading-tight text-ink">{item.title}</h2>
      <p className="m-0 mt-4 whitespace-pre-wrap font-display text-[19px] leading-[1.55] text-ink">{item.prompt}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
        <div>
          <label className="block font-mono text-[12px] uppercase tracking-[0.14em] text-ink" htmlFor={`assignment-${item.id}`}>
            Your letter
          </label>
          <textarea
            id={`assignment-${item.id}`}
            rows={9}
            value={content}
            disabled={locked || busy}
            onChange={(event) => setContent(event.target.value)}
            className="anw-ruled mt-2 w-full resize-y border border-parchment-rule px-4 py-0 font-mono text-[14px] text-ink placeholder:text-sepia/70 focus:border-copper-deep focus:outline-none disabled:opacity-75"
            placeholder="Dear mentor,"
          />
          {error && (
            <p role="alert" className="m-0 mt-3 font-mono text-[12.5px] text-copper-deep">
              {error}
            </p>
          )}
          {!locked && (
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => save("draft")}
                disabled={busy || content.trim().length === 0}
                className="min-h-12 border border-ink px-5 font-mono text-[12px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink/5 disabled:opacity-40"
              >
                Keep as draft
              </button>
              <button
                type="button"
                onClick={() => save("submit")}
                disabled={busy || content.trim().length < 50}
                className="min-h-12 bg-ink px-6 font-mono text-[12px] uppercase tracking-[0.16em] text-parchment transition-colors hover:bg-ink-lift disabled:opacity-40"
              >
                {busy ? "Posting…" : "Post to my mentor"}
              </button>
            </div>
          )}
          {!locked && (
            <p className="m-0 mt-3 font-mono text-[11.5px] text-sepia">At least 50 characters before posting. Drafts are kept here.</p>
          )}
        </div>
        <aside aria-label="Notes from your mentor" className="border-l border-copper/50 pl-5">
          <p className="m-0 font-mono text-[11px] uppercase tracking-[0.16em] text-copper-deep">
            {item.submission?.feedback ? "In the mail · Returned" : "Your mentor's notes"}
          </p>
          {item.submission?.feedback ? (
            <p className="m-0 mt-3 whitespace-pre-wrap font-display text-[18px] italic leading-[1.5] text-copper-deep">
              {item.submission.feedback}
            </p>
          ) : (
            <p className="m-0 mt-3 font-mono text-[12.5px] leading-[1.7] text-sepia">
              When your mentor returns this letter, their notes will appear here.
            </p>
          )}
        </aside>
      </div>
    </article>
  );
}

export default function AssignmentWorkspace({ items }: { items: AssignmentWorkspaceItem[] }) {
  if (items.length === 0)
    return (
      <div className="anw-paper border border-parchment-fold p-10 text-center shadow-letter">
        <h2 className="m-0 font-display text-[26px] font-normal text-ink">No letters are waiting for a reply.</h2>
        <p className="m-0 mt-2 font-mono text-[13px] text-sepia-deep">
          Written assignments appear here when they belong to one of your active courses.
        </p>
      </div>
    );
  return <div className="flex flex-col gap-8">{items.map((item) => <AssignmentCard key={item.id} item={item} />)}</div>;
}
