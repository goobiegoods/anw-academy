"use client";

import Link from "next/link";
import AcademySeal from "@/components/ui/academy-seal";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);
  useEffect(() => {
    const e = new URLSearchParams(window.location.search).get("error");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (e) setError(e === "academy-profile" ? "You're signed in, but your Academy record couldn't be opened. Please sign in again; if it happens twice, write to the Registrar." : "That link has expired or was already used. Sign in below, or ask for a new link.");
  }, []);

  const sendReset = async () => {
    setError("");
    if (!email) { setError("Type your email address above, then press Forgot your password again."); return; }
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) { setError("Password reset is unavailable on this preview."); return; }
    const { error: e } = await createClient().auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/api/auth/callback?next=/reset-password` });
    if (e) { setError(e.message); return; }
    setResetSent(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      setError(
        "Student sign-in is unavailable on this preview until an isolated Academy backend is connected.",
      );
      setLoading(false);
      return;
    }
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    // Role-based redirect: ADMIN → /admin, PRACTITIONER → /practitioner, STUDENT → /dashboard
    let destination = "/dashboard";
    try {
      const res = await fetch("/api/auth/role", { method: "POST" });
      if (res.ok) {
        const { role } = await res.json();
        if (role === "ADMIN") destination = "/admin";
        else if (role === "PRACTITIONER") destination = "/practitioner";
        else if (role === "MENTOR") destination = "/mentor";
      }
    } catch {
      // Fall back to student dashboard
    }
    router.push(destination);
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2 mb-4">
          <AcademySeal size="md" variant="gold" />
        </Link>
        <h1 className="font-display text-[40px] font-normal text-parchment">
          Welcome back
        </h1>
        <p className="mt-2 text-parchment/75">
          Sign in to The Academy of Natural Wellness
        </p>
      </div>

      <div className="anw-paper border border-parchment-fold p-8 shadow-letter">
        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="border border-copper bg-copper/10 text-copper-deep px-4 py-3 text-sm">
              {error}
            </div>
          )}
          <div>
            <label
              className="block text-sm font-medium text-ink mb-1.5"
              htmlFor="email"
            >
              Email address
            </label>
            <input
              required
              id="email"
              autoComplete="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none bg-parchment-paper text-ink focus:border-copper-deep focus:outline-none focus:ring-1 focus:ring-copper-deep"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-ink mb-1.5"
              htmlFor="password"
            >
              Password
            </label>
            <input
              required
              id="password"
              autoComplete="current-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none bg-parchment-paper text-ink focus:border-copper-deep focus:outline-none focus:ring-1 focus:ring-copper-deep"
              placeholder="••••••••"
            />
          </div>
          <div className="flex justify-end -mt-1">
            <button type="button" onClick={sendReset} className="min-h-10 text-sm font-medium text-copper-deep hover:underline">Forgot your password?</button>
          </div>
          {resetSent ? <p role="status" className="text-sm text-sepia">If {email} has an account, a link to choose a new password is on its way.</p> : null}
          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-12 bg-ink text-white font-semibold py-3 hover:bg-ink transition-colors disabled:opacity-60 mt-2"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-sepia">
          New here?{" "}
          <Link
            href="/admissions"
            className="text-copper-deep font-medium hover:underline"
          >
            Apply to ANW
          </Link>
          <span className="block mt-2">
            Already accepted?{" "}
            <Link href="/register" className="text-copper-deep font-medium hover:underline">Create your account</Link>
          </span>
        </div>
      </div>
    </div>
  );
}
