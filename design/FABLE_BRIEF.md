# ANW Academy: Overnight UI Revamp Brief

The founder (Orel) has approved this direction and is asleep. Work through the night and decide for yourself. Stop only when a choice can't be undone.

## The objective
Revamp the **presentation layer** of ANW Academy into the world shown in `design/canvas/`. Keep the bones. Replace the skin and the copy.

The target quality is "incredibly credible," premium and peaceful. It should feel like a real, old, serious school of traditional medicine. Think of a 1980s correspondence school (lectures, lesson letters, a mentor who writes back, an examination, a diploma on a public ledger) living inside a calm, illustrated night campus.

The founder rated the current mockups 7.5/10. Your job is to take them to 10.

## Direction (locked): the combination
- **Soul (from Direction B):** how ANW teaches. Lectures in full, lesson letters, mentor correspondence with notes in the margins, examinations, and the Public Ledger for diplomas.
- **World (from Direction A):** the night palette and the illustrated, living scenes (Reading Room, Campus).
- Public marketing pages: use Direction A's dark homepage (`Main.dc.html`) as the primary look. Weave in B's elements: the lesson-letter and typewriter textures, the founder letter, the catalogue rows, the ledger table and the enrolment coupon.
- Student pages: A's Study layout (`A-Study.dc.html`), with B's lesson letter (`B-Lesson.dc.html`) as the lesson page.

## Founder feedback you MUST apply
1. **Voice:** the copy must sound like Michelle, the founder's late mentor, a homeopath with many years of practice. She was calm, plain-spoken, warm and sure of herself, and never salesy. Avoid try-hard lines like "by lamplight" or "where no one can quietly change it." The current copy in `Main.dc.html` is the approved tone; match it. Homeopathy should feel central, because it's what people most want to learn.
2. **Campus scene:** the current `A-Campus.dc.html` map "reminds me of White House / Masonic, needs to be more peaceful." Redesign it as a **sanctuary**:
   - Organic, not monumental. No temple columns, domes or symmetric power layout.
   - Instead: a walled herb garden, a glasshouse/greenhouse, stone cottages with warm windows, a library cottage, a pond with reflections, willows and old oaks, and winding gravel paths with soft lanterns.
   - Soft dusk or moonlight, mist, fireflies. Students walking slowly and sitting on benches.
   - Keep the six schools as six places in the garden and the Reading Room at the heart.
3. **Reading Room scene** (`A-ReadingRoom.dc.html`): the founder loved it. Keep it, refine it, and make it even richer and more alive.
4. **Small touches of something deeper:** slow orbits, faded numerals, breathing glows and drifting motes. Keep them subtle, and always honour `prefers-reduced-motion`.

## Hard rules
- **Do NOT change:** the Prisma schema, auth, API routes, server actions, data queries, access control, admin logic, Scholar/AI tutor logic or verification logic. Pages keep their data. Only the JSX/markup, styling, components and copy change.
- **Do NOT touch `app/(admin)/**`** beyond whatever shared-component changes naturally flow into it. Admin must keep working.
- Locked brand: ink green `#122018`, parchment `#F7F2E4`, gold `#D9B565`, copper `#A8582E`. Fonts: EB Garamond (display), Space Grotesk (UI), IBM Plex Mono (labels/typewriter), Pinyon Script (signatures and margin notes only). Motto: *Natura Sanat · Sapientia Docet*. Seal: `components/ui/academy-seal.tsx`.
- No invented facts or statistics. Unknown facts become visible `[PLACEHOLDER]`s (tuition, names, dates, counts). The founder's letter stays a clearly marked draft.
- Accessibility: real buttons, links and labels, 4.5:1 contrast, ≥44px touch targets, works at phone width.
- **This is NOT the Next.js you know** (see AGENTS.md). Read `node_modules/next/dist/docs/` before writing code.
- Commit locally after every phase with clear messages on branch `anw-revamp-overnight-2026-11-20`. Never push, and never touch `main` or `master`.

## Phases (commit after each)
1. **Foundation:** design tokens (Tailwind theme / CSS variables), fonts, and shared primitives: buttons, eyebrow labels, section headers, cards, plates, the seal with its orbit animation, the lesson-letter paper, the cassette/lecture player, the ledger table, and the motion utilities.
2. **Public pages:** `app/(public)/**`. Homepage first, then schools (index + `[slug]`), admissions, programs, about/*, faculty, the verify pages (as the Public Ledger) and academic calendar. Shared public header/footer.
3. **Student pages:** dashboard (= My Study), courses, the lesson page (= lesson letter + lecture player + mentor margin notes + write back), assignments, certifications/diploma (= the B-Ledger look), transcript, ai-tutor (= Scholar), and the student layout/nav.
4. **Living scenes:** a new `Reading Room` page in the student area (e.g. `/dashboard/reading-room`) and a `Campus` page (e.g. `/dashboard/campus`), built as React components (inline SVG + CSS animation, no heavy 3D libraries). Apply the sanctuary redesign. Add both to the student nav. Use real data for counts where it already exists; otherwise use placeholders.
5. **Practitioner pages:** a light reskin of `app/(practitioner)/**` to match.
6. **Quality pass:** run `npm run lint` and `npm run build`. Fix everything you broke and note anything that was already broken. If the build can't run here (no DB/env, or no network for fonts), say exactly why and make sure type-checking (`npx tsc --noEmit`) passes. Then re-read every changed page against the canvas and the voice rules, and fix gaps.

## Hand-off
When done, write `design/OVERNIGHT_REPORT.md` covering what changed per phase, what you decided and why, anything not finished, anything that needs the founder, and every placeholder he must fill.
