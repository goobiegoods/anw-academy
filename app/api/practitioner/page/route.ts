import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePractitioner } from "@/lib/practitioner";
import { apiError, HttpError, readObject, textField } from "@/lib/http";
import { logEvent } from "@/lib/practice/core";
import { RESERVED_SLUGS, cleanSlug, isTheme, type PageService } from "@/lib/practice/page-themes";

// Save the practitioner's own public page.
export async function PUT(req: Request) {
  try {
    const { profile } = await requirePractitioner();
    const body = await readObject(req);
    const slug = cleanSlug(textField(body, "slug", 60, true));
    if (slug.length < 3 || RESERVED_SLUGS.has(slug)) throw new HttpError(400, "Choose a web address of at least 3 letters, such as your name.");
    const taken = await prisma.practitionerProfile.findFirst({ where: { pageSlug: slug, NOT: { id: profile.id } }, select: { id: true } });
    if (taken) throw new HttpError(409, "That web address is taken. Try adding your town.");
    const theme = textField(body, "theme", 20) || "garden";
    if (!isTheme(theme)) throw new HttpError(400, "Unknown look.");
    const raw = Array.isArray(body.services) ? body.services.slice(0, 8) : [];
    const s = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
    const services: PageService[] = raw
      .map((x) => { const r = (x && typeof x === "object" ? x : {}) as Record<string, unknown>; return { name: s(r.name, 80), length: s(r.length, 40), price: s(r.price, 40), blurb: s(r.blurb, 300) }; })
      .filter((x) => x.name);
    const publish = body.published === true;
    await prisma.practitionerProfile.update({
      where: { id: profile.id },
      data: {
        pageSlug: slug,
        pageTheme: theme,
        pageHeadline: textField(body, "headline", 140) || null,
        pageAbout: textField(body, "about", 3000) || null,
        pageServices: services,
        pageEnquiries: body.enquiries !== false,
        pagePublished: publish,
      },
    });
    await logEvent(profile.id, null, "practitioner", publish ? `Saved and opened their page at /with/${slug}` : "Saved their page (not open to visitors)");
    return NextResponse.json({ ok: true, path: `/with/${slug}` });
  } catch (error) {
    return apiError(error);
  }
}
