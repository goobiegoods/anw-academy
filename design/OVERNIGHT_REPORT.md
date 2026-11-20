# Overnight report: ANW Academy UI revamp

Branch: `anw-revamp-overnight-2026-11-20` (local only, not pushed). Base: `a4a499f`.
Scope: presentation and copy only. No changes to the Prisma schema, auth, API routes, server actions, existing data queries, access control, admin logic, Scholar logic or verification logic.

## What changed, by phase

### Phase 1: Foundation (`e024a9d`)
- **Tokens** (`tailwind.config.ts`): `ink`, `night` (+ raised/deep/soft), `parchment` (+ paper/aged/vellum/fold/rule/tab), `gold` (+ light/deep), `copper` (+ deep), `moss`, `sepia`. Font families: `display` EB Garamond, `sans` Space Grotesk, `mono` IBM Plex Mono, `script` Pinyon Script. `playfair` now points to Garamond, so the admin console moves to the new type without code changes. The legacy colour keys are kept.
- **globals.css**: brand variables; surfaces (`anw-night`, `anw-starfield`, `anw-lamplight`, `anw-paper`, `anw-desk`, `anw-ruled`, `anw-typed`); slow motion utilities (orbit, breath, faded numerals, motes, flicker, sway, ripple, fireflies, steam, pendulum, cassette reels). Under `prefers-reduced-motion` every `anw-*` animation stops, and purely moving elements (motes, fireflies, walkers, steam) are hidden. I checked this in the browser: zero animated elements with reduced motion on.
- **Fonts**: loaded with a stylesheet `<link>` (plus an `@import` fallback), not `next/font/google`, so the build never needs to download fonts. This was deliberate, because the network here only reaches package registries.
- **Seal** (`components/ui/academy-seal.tsx`): redrawn in the brand palette, with the same API plus new `paper` and `foil` variants, an `xs` size and a `decorative` flag. Added `OrbitSeal`, the hero seal with the slowly orbiting school numerals.
- **Primitives** (`components/anw/`): Button / ButtonLink / TextLink, Eyebrow, SectionHeader, PageHero, TickerBand, Panel, RuledGrid, Stamp, MarginNote, LetterPaper, Plate (herbarium), Figure, Motes, LedgerTable, CassettePlayer (the lecture deck, which plays the same vetted media as before), SchoolSigil, and school presentation data (numerals, catalogue numbers, approved one-line copy).

### Phase 2: Public pages (`c18f6a8`)
- New header and footer for the public site. The footer carries the motto, "When you're ready, begin." and the educational disclaimer, which is kept. Added a skip link.
- **Homepage** follows the `Main.dc.html` voice and order, with B's elements woven in: orbit-seal hero, the six schools, a **Homeopathy at the heart** section (the real course list on lesson-letter paper, with margin notes), the **new sanctuary Campus scene**, How We Teach plus "How the course arrives", the **founder letter, stamped DRAFT**, the diploma card, a **specimen** Register of Graduates, real faculty when the database has them, and a clip-and-send coupon that opens admissions with the chosen school preselected.
- Schools index (prospectus plus catalogue rows), school pages (course-of-study sheets), admissions (typed "Form A-1" with the same POST payload; labels are now wired to inputs), programs, about/*, faculty and faculty profile, verify (the Public Ledger) and verify result (a ledger entry), academic calendar, practitioner network.

### Phase 3: Student pages (`b6d62ca`)
- **Layout**: the A-Study rail, grouped Study / Correspondence / Records, with a Reading Room card, a dark mobile header and an accessible drawer. The scenes, the lesson letter and the diploma render full-bleed.
- **My Study** (`/dashboard`): greeting, current lecture card, a constellation of lessons drawn from real progress, the founder's desk letter (the existing rotating quote), notices, current studies, Atlas, the six schools, a Scholar question box (it uses the existing `?question=` prefill), herbarium plates (one per completed lesson), "next on the desk", instructors and recently completed lessons.
- **Lesson page** (B-Lesson): course-folder tabs (returned / OPEN / SEALED), the letter on paper with a typed header and double rule, the cassette lecture deck, Garamond body text, a mentor margin column, the examination at the foot, the write-back card and the contents. The completion API, quiz rotation and lock logic are untouched.
- **Letters & Coursework**: paper write-back letters with returned notes in the margin (same `/api/assignments` calls).
- **Diplomas** and **the diploma** in the B-Ledger look, with a ledger entry and share/print actions. The **transcript** is now a paper record. **Scholar** keeps one gold voice.
- The other student screens (atlas, plan, exams, forum, case studies, capstone, profile, billing, wellness units, library, student life, course folder) were recoloured to the night palette at the class level. Logic is untouched.

### Phase 4: Living scenes (`ee6028c`)
- **`/dashboard/reading-room`** (new): the scene the founder loved, ported and enriched. Seeded bookcases, the moon and a drifting cloud in the arched window, plants on the sill, the sleeping cat breathing, a long-case clock with a slow pendulum, framed plates, steaming tea, turning pages, writers, the ladder, a passer-by, an empty chair kept for you, and motes in the moonbeam.
- **`/dashboard/campus`** (new): the **sanctuary redesign**. There are no columns, domes or symmetric power layout. Instead it has a walled herb garden (I) with a sundial, a pond pavilion (II) with a willow and the moon in the water, a glasshouse (III), a physic cottage (IV), a consulting cottage (V), an orchard house (VI), and the library-cottage Reading Room at the heart, joined by winding gravel paths with breathing lanterns, oaks, mist, fireflies, students walking slowly and others sitting on benches. Places can be chosen by pointer, keyboard or list. Lit windows show real per-school lesson progress. The Vault shows real plates and conferred diplomas.
- Both scenes are linked in the student nav. The same Campus scene appears on the homepage.

### Phase 5: Practitioner and sign-in (`093ff6e`)
- The practitioner layout is now "The Practitioner's Desk": a night rail with paper work surfaces, so forms and client records stay light and readable. Pages were recoloured to the paper palette.
- Login and register: starfield background, seal and paper card.

### Phase 6: Quality pass (this commit)
- Voice and claims sweep, the last rounded corners squared, the reduced-motion check, and mobile checks of the study and lesson letter.

## Decisions and why
- **No "on-chain" or "no one can change it" claims.** The code implements a database register with certificate numbers (`/verify/[code]`), so credentials are described as "entered in the Academy's public register under its own number". This also respects the founder's note against "where no one can quietly change it".
- **Homeopathy made central** without inventing demand statistics: it has a "Heart of the Academy" label in the schools grid, a dedicated section with the real course list, and the coupon defaults to it.
- **The founder letter** on the homepage is the B draft, lightly retuned and clearly stamped DRAFT, with a placeholder for his own words. The existing `/about/founder` letter text was kept word for word, because it is his.
- **Mentor margin notes**: there is no per-lesson mentor-note data, so the lesson margin shows an honest empty state. Real mentor feedback (`AssignmentSubmission.feedback`) appears in the margin of Letters & Coursework.
- **Presence counts** ("studying now", "on campus", "at the tables tonight") have no data source, so they are visible placeholders.
- **The "Good evening" greeting** became "Welcome back, {name}." This avoids a wrong time of day from server time.
- **Lesson duration**: the old lesson page showed course hours × 60 as "min" for each lesson. That number was misleading, so I dropped it in favour of level and WU.
- **Dead buttons removed**: the "Download Study Guide / View References / Related Cases" buttons in the lesson jump-nav did nothing.
- **The secondary student pages were recoloured, not redesigned.** I used scripted, class-level conversion (logic untouched) so every page matches the night palette. They deserve individual design passes later (see below).
- **Practitioner work surfaces are paper, not night**, to keep dense forms readable.

## Verification
- `npm run lint`: **0 errors** and only pre-existing warnings, all unused variables or expressions in scripts/, prisma/, admin, `CaseStudyForm` and `resources/page.tsx`. The baseline had 24 warnings; my work removed one in `LessonCourseSidebar` and introduced none.
- `npx tsc --noEmit`: **fails before and after, for the same reason only.** The Prisma client cannot be generated here: `prisma generate` must download engine checksums from `binaries.prisma.sh`, which the network proxy blocks with a 403. As a result `@prisma/client` exports nothing, and every Prisma-derived value cascades into implicit-any errors. The baseline at `a4a499f` had 279 such errors. Now there are 301, and every added one is the same cascade kind (TS7006, or one TS2339 on a Prisma-typed Map) in callbacks over Prisma results. There are **no new error kinds**. I could not confirm a clean type-check without the generated client; please run `npx prisma generate && npx tsc --noEmit` on a networked machine.
- `npm run build`: fails at `prisma generate` (same 403). `npx next build` gets to **"✓ Compiled successfully"**, then fails at "Running TypeScript" with the same Prisma-client cascade.
- Visual review: public pages rendered locally through `next dev` against the versioned catalog. For student components I used temporary preview routes that were never committed, plus a throwaway local stub of `.prisma/client` in `node_modules` so pages could render. Google Fonts are blocked here, so screenshots used fallback fonts.

## Not finished / for a next pass
- The secondary student pages (Atlas, exams/ExamRunner, forum, case studies, capstone, profile, billing, wellness units, library, student life, the course folder) are recoloured but not individually redesigned in the letter/ledger language.
- The lesson-page "write back" links to Letters & Coursework rather than posting inline, because no per-lesson write-back API exists.
- The homepage campus copy links nowhere public. A public preview of the campus would need a new public route.
- Admin was not reskinned (as the brief says). It inherits the Garamond/Plex fonts and the refreshed seal.

## Needs the founder
- **A pre-existing access bug, not changed (it's auth/middleware):** `lib/supabase/middleware.ts` protects anything that `startsWith("/practitioner")`, so the public **`/practitioner-network`** directory redirects signed-out visitors to `/login`.
- Approve or replace the DRAFT homepage founder letter, and provide his signature.
- Confirm the homepage claims carried over from the approved mockup: "lectures in full", and "a mentor who reads your work" for every course.
- Decide whether catalogue numbers (No. 101 to 601) and hall numerals are adopted officially. They are presentational and derived from school order.
- The "LECTURE IN FULL" label on the My Study card assumes a lecture exists. Lessons without `videoUrl` show "Recording to follow" on the deck.

## Every placeholder to fill
| Where | Placeholder |
|---|---|
| Homepage coupon | `Tuition: [PLACEHOLDER: tuition]` |
| Admissions page | `Tuition: [PLACEHOLDER: tuition and payment terms]` |
| Homepage founder letter | `[DATE]`, `[Founder's signature]`, `[PLACEHOLDER: the founder's own words before publication]` (the letter is stamped DRAFT) |
| Homepage diploma card | `DIPLOMA · ENTRY [No.]`, `[Graduate Name]`, `CONFERRED [DATE]`, `/verify/[Certificate No.]` (specimen) |
| Homepage register (stamped SPECIMEN) | `[No.]`, `[Graduate Name]` ×2, `[Certificate No.]` ×2 |
| Reading Room | `[N] STUDYING NOW`; "At the tables tonight" rows `[Student] · …`; `[PLACEHOLDER: live presence of other students is not built yet]` |
| Campus | `[N] ON CAMPUS`; `[N]` studying now in the Reading Room panel |
| Academic calendar | Office hours `Schedule [TBD]` for each faculty member |

## Housekeeping notes
- `AGENTS.md` was rewritten by `next dev` (Next 16's agent-rules generator, `node_modules/next/dist/server/lib/generate-agent-files.js`) and committed in Phase 1. The content is Next's own block.
- Nothing was pushed. No remotes were changed. `main`/`master` were not touched.
