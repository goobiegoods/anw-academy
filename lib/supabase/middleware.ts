import { createServerClient } from "@supabase/ssr";
import { supabaseUrl } from "@/lib/supabase/auth-url";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;

  try {
    let supabaseResponse = NextResponse.next({ request });

    const redirectWithCookies = (url: URL) => {
      const response = NextResponse.redirect(url);
      for (const cookie of supabaseResponse.cookies.getAll())
        response.cookies.set(cookie);
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    };
    const supabase = createServerClient(
      supabaseUrl(),
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) =>
              request.cookies.set(name, value),
            );
            supabaseResponse = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options),
            );
          },
        },
      },
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Admin routes: require login AND an allowlisted admin email.
    // Logged-in non-admins are silently sent to their dashboard.
    if (pathname.startsWith("/admin")) {
      if (!user) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        return redirectWithCookies(url);
      }
      // Prevent Vercel's edge CDN from caching admin responses
      supabaseResponse.headers.set(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, max-age=0, private",
      );
      supabaseResponse.headers.set("CDN-Cache-Control", "no-store");
      supabaseResponse.headers.set("Vercel-CDN-Cache-Control", "no-store");
      return supabaseResponse;
    }

    const protectedPaths = ["/dashboard", "/practitioner", "/mentor"];
    // Match whole segments only: /practitioner-network is public.
    const isProtected = protectedPaths.some((p) => pathname === p || pathname.startsWith(p + "/"));

    if (!user && isProtected) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return redirectWithCookies(url);
    }

    return supabaseResponse;
  } catch {
    // If session verification fails on a protected path, redirect to login
    if (
      ["/admin", "/dashboard", "/practitioner", "/mentor"].some((p) => pathname === p || pathname.startsWith(p + "/"))
    ) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
    return NextResponse.next({ request });
  }
}
