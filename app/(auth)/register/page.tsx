"use client";

import Link from "next/link";
import AcademySeal from "@/components/ui/academy-seal";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    // Prefill from the acceptance-letter link once the page is in the browser (the page itself is static).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (q.get("email") || q.get("name")) setForm((f) => ({ ...f, name: q.get("name") ?? f.name, email: q.get("email") ?? f.email }));
  }, []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [show, setShow] = useState(false);
  const invited = !!form.email && !!form.name && typeof window !== "undefined" && new URLSearchParams(window.location.search).has("email");

  const handleRegister = async (e: React.FormEvent) => {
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
    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { name: form.name },
        emailRedirectTo: `${window.location.origin}/api/auth/callback?next=/dashboard/welcome`,
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    if (!data.session) {
      setConfirmationSent(true);
      setLoading(false);
      return;
    }

    // Create the Academy record only after Supabase has verified the identity.
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, name: form.name }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(
          result?.error || "We could not create your Academy profile.",
        );
      }
    } catch {
      setError(
        "Your sign-in was created, but your Academy profile could not be completed. Please try signing in again or contact support.",
      );
      setLoading(false);
      return;
    }

    router.push("/dashboard/welcome");
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2 mb-4">
          <AcademySeal size="md" variant="gold" />
        </Link>
        <div aria-hidden="true" className="mx-auto mb-3 grid max-w-[260px] grid-cols-6 gap-1.5">
          {Array.from({ length: 6 }, (_, i) => <span key={i} className="h-[3px] rounded-sm" style={{ background: i === 0 ? "linear-gradient(90deg,#a8873f,#f0d58c)" : "rgba(217,181,101,.18)", boxShadow: i === 0 ? "0 0 10px rgba(240,213,140,.6)" : "none" }} />)}
        </div>
        <p className="m-0 text-[15px] text-gold">Your account, then two minutes to your first letter</p>
        <h1 className="mt-2 font-display text-[clamp(32px,8vw,40px)] font-normal leading-tight text-parchment">
          {invited ? `Welcome, ${form.name.split(" ")[0]}.` : "Create your account"}
        </h1>
        <p className="mt-2 text-parchment/75">
          {invited ? "Your place is waiting. Choose a password and you'll step straight into the Academy." : "One minute here, then about two more to your first letter."}
        </p>
      </div>

      <div className="anw-paper border border-parchment-fold p-8 shadow-letter">
        {confirmationSent ? (
          <div className="text-center" role="status">
            <p className="font-display text-xl font-medium text-ink">
              Check your email
            </p>
            <p className="text-sm text-sepia mt-3 leading-relaxed">
              We sent a confirmation link to <strong>{form.email}</strong>. Open
              it on this device and you&apos;ll step straight into the Academy.
            </p>
            <p className="text-xs text-sepia mt-3 leading-relaxed">
              Nothing there after a few minutes? Check your spam or promotions folder, or write to the Registrar.
            </p>
            <Link
              href="/login"
              className="inline-block mt-6 text-sm font-semibold text-copper-deep hover:underline"
            >
              Return to sign in
            </Link>
          </div>
        ) : (
          <>
            <form onSubmit={handleRegister} className="space-y-4">
              {error && (
                <div className="border border-copper bg-copper/10 text-copper-deep px-4 py-3 text-sm">
                  {error}
                </div>
              )}
              <div>
                <label
                  className="block text-sm font-medium text-ink mb-1.5"
                  htmlFor="name"
                >
                  Full Name
                </label>
                <input
                  required
                  id="name"
                  autoComplete="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none bg-parchment-paper text-ink focus:border-copper-deep focus:outline-none focus:ring-1 focus:ring-copper-deep"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-ink mb-1.5"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  required
                  id="email"
                  autoComplete="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                <div className="relative">
                <input
                  required
                  id="password"
                  autoComplete="new-password"
                  type={show ? "text" : "password"}
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full border border-parchment-rule px-4 py-2.5 text-sm focus:outline-none bg-parchment-paper text-ink focus:border-copper-deep focus:outline-none focus:ring-1 focus:ring-copper-deep"
                  placeholder="At least 8 characters"
                  minLength={8}
                  aria-describedby="pw-hint"
                />
                <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-1 top-1/2 -translate-y-1/2 min-h-10 px-3 text-xs font-semibold uppercase tracking-wider text-copper-deep" aria-pressed={show} aria-controls="password">
                  {show ? "Hide" : "Show"}
                </button>
                </div>
                <p id="pw-hint" className="mt-1.5 text-xs text-sepia">{form.password.length >= 8 ? "✓ Long enough" : `${Math.max(0, 8 - form.password.length)} more characters`}</p>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-12 bg-ink text-white font-semibold py-3 hover:bg-ink transition-colors disabled:opacity-60 mt-2"
              >
                {loading ? "Opening the gate…" : "Create my account"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-sepia">
              Not applied yet?{" "}
              <Link href="/admissions" className="text-copper-deep font-medium hover:underline">Apply first</Link>
              <span aria-hidden="true"> · </span>
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-copper-deep font-medium hover:underline"
              >
                Sign in
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
