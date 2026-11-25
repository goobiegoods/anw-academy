/**
 * The Supabase Auth address, with one safety rule: a loopback address (the
 * local sign-in stand-in from scripts/local/dev.mjs) is refused everywhere
 * except a deliberate local run.
 *
 * - On Vercel (production or preview) it is always refused.
 * - On the server it needs ANW_LOCAL_MODE=1, which only scripts/local/dev.mjs
 *   sets, alongside NODE_ENV not being "production" for the dev server.
 * - In the browser it needs the page itself to be served from localhost.
 *
 * Any refusal throws, so sign-in fails closed rather than trusting the
 * stand-in's unsigned tokens.
 */
export function isLoopbackUrl(url: string): boolean {
  try {
    const h = new URL(url).hostname.toLowerCase();
    return h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h === "::1" || h.endsWith(".localhost") || /^127\./.test(h) || h === "0.0.0.0";
  } catch {
    return false;
  }
}

export function localAuthAllowed(env: Record<string, string | undefined> = process.env, pageHost?: string | null): boolean {
  if (env.VERCEL || env.VERCEL_ENV === "production" || env.VERCEL_ENV === "preview") return false;
  if (pageHost !== undefined && pageHost !== null) return ["localhost", "127.0.0.1", "[::1]", "::1"].includes(pageHost.toLowerCase());
  return env.ANW_LOCAL_MODE === "1";
}

export function supabaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  if (isLoopbackUrl(url)) {
    const pageHost = typeof window === "undefined" ? undefined : window.location.hostname;
    if (!localAuthAllowed(process.env, pageHost)) {
      throw new Error("Refusing a local sign-in address outside local mode. NEXT_PUBLIC_SUPABASE_URL must be the real Supabase project.");
    }
  }
  return url;
}
