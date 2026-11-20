"use client";

import { useState } from "react";
import { Printer, Share2 } from "lucide-react";

/**
 * Print + share buttons for official documents (transcript, diploma).
 * Hidden when printing.
 */
export default function DocumentActions({
  printLabel,
  shareUrl,
  shareLabel = "Share Verification Link",
}: {
  printLabel: string;
  shareUrl: string;
  shareLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      const absolute = shareUrl.startsWith("http")
        ? shareUrl
        : `${window.location.origin}${shareUrl}`;
      await navigator.clipboard.writeText(absolute);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard unavailable — fall back to a prompt
      window.prompt("Copy this verification link:", shareUrl);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 print:hidden">
      <button
        onClick={handleShare}
        className="flex min-h-[46px] flex-[1_1_auto] items-center justify-center gap-2 bg-gold px-5 font-mono text-[12px] uppercase tracking-[0.14em] text-night transition-colors hover:bg-gold-light"
      >
        <Share2 size={15} aria-hidden="true" />
        <span aria-live="polite">{copied ? "Link copied ✓" : shareLabel}</span>
      </button>
      <button
        onClick={() => window.print()}
        className="flex min-h-[46px] flex-[1_1_auto] items-center justify-center gap-2 border border-parchment/35 px-5 font-mono text-[12px] uppercase tracking-[0.14em] text-parchment transition-colors hover:border-parchment/60"
      >
        <Printer size={15} aria-hidden="true" />
        {printLabel}
      </button>
    </div>
  );
}
