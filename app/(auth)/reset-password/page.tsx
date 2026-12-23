"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AcademySeal from "@/components/ui/academy-seal";
import { createClient } from "@/lib/supabase/client";

/** Reached from the password-reset email (via /api/auth/callback). Sets a new password for the signed-in account. */
export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();
    if (!data.user) { setError("This reset link has expired. Ask for a new one from the sign-in page."); setBusy(false); return; }
    const { error: err } = await supabase.auth.updateUser({ password });
    if (err) { setError(err.message); setBusy(false); return; }
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2 mb-4"><AcademySeal size="md" variant="gold" /></Link>
        <h1 className="font-display text-[clamp(32px,8vw,40px)] font-normal text-parchment">Choose a new password</h1>
        <p className="mt-2 text-parchment/75">Then you&apos;ll go straight back to your Study.</p>
      </div>
      <div className="anw-paper border border-parchment-fold p-8 shadow-letter">
        <form onSubmit={save} className="space-y-4">
          {error ? <div role="alert" className="border border-copper bg-copper/10 text-copper-deep px-4 py-3 text-sm">{error}</div> : null}
          <div>
            <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="new-password">New password</label>
            <div className="relative">
              <input id="new-password" required minLength={8} autoComplete="new-password" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-parchment-rule px-4 py-2.5 text-sm bg-parchment-paper text-ink focus:border-copper-deep focus:outline-none focus:ring-1 focus:ring-copper-deep" placeholder="At least 8 characters" />
              <button type="button" onClick={() => setShow((v) => !v)} aria-pressed={show} aria-controls="new-password" className="absolute right-1 top-1/2 -translate-y-1/2 min-h-10 px-3 text-xs font-semibold uppercase tracking-wider text-copper-deep">{show ? "Hide" : "Show"}</button>
            </div>
          </div>
          <button type="submit" disabled={busy} className="w-full min-h-12 bg-ink text-white font-semibold py-3 disabled:opacity-60">{busy ? "Saving…" : "Save and continue"}</button>
        </form>
        <div className="mt-6 text-center text-sm text-sepia"><Link href="/login" className="text-copper-deep font-medium hover:underline">Back to sign in</Link></div>
      </div>
    </div>
  );
}
