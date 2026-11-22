# ANW Academy · Build plan

*Follows Orel's approval of `VISION.md` and `ARCHITECTURE.md`. The base is branch `anw-revamp-overnight-2026-11-20`, which already has the overnight reskin. Each phase ends with a local commit, and nothing is pushed without Orel.*

**Unattended** means an agent can run the phase overnight from this plan alone. **Needs Orel** means there is a decision, an external account or a production database involved.

| Phase | What | Where in the app | Unattended? |
|---|---|---|---|
| 0 | Decisions | — | **Needs Orel** |
| 1 | Foundation: tokens, fonts, design-system components, flags | `app/globals.css`, `tailwind.config.ts` → `@theme`, `app/layout.tsx`, `components/ds/*`, `lib/flags.ts` | Yes |
| 2 | Scene system | `lib/world/*`, `components/world/*`; replaces `components/scenes/*` | Yes, with a screenshot checkpoint |
| 3 | Public pages | `app/(public)/page.tsx`, `schools/*`, `verify/*`, new `app/(public)/garden` | Yes |
| 4 | Student pages | `app/(student)/dashboard/page.tsx`, `courses/[slug]/lessons/[lessonId]`, `reading-room`, `campus`, new `collection`, `(student)/layout.tsx` | Yes |
| 5 | Caching migration (Cache Components) | `next.config.ts`, every route that exports `dynamic`, `app/api/ai-tutor/route.ts` | Yes, if a preview database is available for `next build` |
| 6 | Hinge backends, one at a time | `prisma/schema.prisma`, `app/api/*`, new `app/(mentor)` | **Needs Orel** (schema and production data) |
| 7 | Quality: accessibility, performance, visual regression | `scripts/`, Playwright | Yes |

## Phase 0 · Decisions (Orel)
Approve the blend and the four lights. Decide on the "M." discovery. Confirm Space Grotesk is retired. Fill the copy placeholders (founder letter, tuition, lecture times, mentor reply time). Approve the backend list in `ARCHITECTURE.md` §7, or a subset. Choose a live-lecture provider (only for hinge 7, and not needed for launch).

## Phase 1 · Foundation
- Move tokens to Tailwind 4 `@theme` in `globals.css`, and keep `tailwind.config.ts` only for the admin's legacy keys.
- Load fonts with `next/font/google`, and remove the `@import` of Google Fonts and Space Grotesk.
- Port the components listed in `ARCHITECTURE.md` §2.2 into `components/ds/`. `components/anw/index.ts` re-exports them so the existing pages keep compiling.
- Add `lib/flags.ts` with environment and default sources only. The database source waits for Phase 6.
- Add the `data-tod` pre-paint script to the root layout.
- **Done when** lint passes, `tsc --noEmit` is clean (run `prisma generate` first; it works here now that the network is open), and admin looks unchanged.

## Phase 2 · Scene system
- Add the `SceneSpec` types, the campus and Reading Room specs ported from `design/vision/scene.js`, the parts as TSX, `SceneStage` (server) and `SceneControls` (client), `PresenceProvider` with `PlaceholderPresence`, and `Plate` art.
- Delete `components/scenes/CampusMap.tsx`, `CampusScene.tsx` and `ReadingRoomScene.tsx` once nothing imports them.
- **Checkpoint:** Playwright screenshots of every scene at four lights × two widths, written to `design/vision/shots/`. If a scene looks wrong, stop and leave a note for Orel rather than guessing.

## Phase 3 · Public pages
- Homepage exactly as `design/vision/index.html`: the hero garden, homeopathy first, the catalogue, how it arrives, returned work, the register and lookup, the founder letter (DRAFT), and the close.
- The schools index and pages read the new presentation fields, falling back to `schools.ts` until Phase 6 adds the columns.
- Add a public `/garden` with the campus spec and the `full` camera, static.
- `/verify` and `/verify/[code]` read the `CredentialRecord` adapter.

## Phase 4 · Student pages
- **Study:** the window header, on your desk, a letter has come back (adapter over `AssignmentSubmission`), the collection shelf (derived from `LessonProgress`), presence (placeholder), the evening lecture (placeholder), progress toward the diploma, study circles (hidden until `community.circles` is on), and Scholar.
- **Lesson letter:** course-folder tabs, the letter, `LecturePlayer` (recorded), margin column, write back (links to the existing assignment flow until `mentor.margin`), the examination, and the sealed plate.
- Rebuild the Reading Room and the Campus on the scene system. Add a read-only `/dashboard/collection`.
- Group the student nav as Study / Correspondence / Records / Together, with Together behind its flag.
- The secondary pages the overnight run only recoloured (atlas, exams, forum, case studies, capstone, profile, billing, wellness units, library) get a paper pass each, in this order: exams, then profile and transcript, then the rest.

## Phase 5 · Caching migration
- Set `cacheComponents: true` and `partialPrefetching: true`.
- Remove the `dynamic` export from all 57 files that have it, and remove `runtime = "nodejs"` from `app/api/ai-tutor/route.ts`.
- Wrap request-time reads (cookies, the Supabase session) in `<Suspense>`.
- Add `use cache` + `cacheLife` + `cacheTag("catalog")` on catalogue reads, and `updateTag` in admin mutations.
- **Done when** `next build` passes and auth, admin and the practitioner pages still work in a click-through.

## Phase 6 · Hinge backends (one pull request each, in this order)
1. Adopt `prisma migrate` with a baseline from production. **Needs Orel**, run against a branch database first.
2. School presentation fields, `FeatureFlag`.
3. `Collectible` and `StudentCollectible`, awarded in `app/api/lessons/complete/route.ts`.
4. `Lecture` and `LectureProgress`, plus the archive page.
5. Mentor correspondence: tables, `/api/letters`, the `app/(mentor)` queue, margin notes.
6. Community: circles, events, the Commons.
7. Portable credentials: the signing key, the JSON endpoint, the DID document.
8. Live presence: Supabase Realtime, the privacy setting.
9. A second language once content exists.

## Phase 7 · Quality
- Run axe on every route, check 44px touch targets and the 4.5:1 contrast pairs.
- Run Lighthouse on a mid-range mobile profile against the budgets in `ARCHITECTURE.md` §6.
- Confirm reduced motion and Save-Data both give stillness.
- Run the Playwright visual baselines for the four lights.
- Run the existing `test:*` scripts.

## Risks
| Risk | Mitigation |
|---|---|
| Hand-drawn SVG quality drops as more builders add parts. | Every part lives in `components/world/parts` with screenshot baselines, and nothing ships without a visual diff. |
| Low-end phones stutter with many animated nodes. | Density classes, offscreen pausing, opacity and transform only, and a still frame on Save-Data. |
| A flash of the wrong light on load. | The pre-paint `data-tod` script, the same technique theme switchers use. |
| The Cache Components migration breaks auth-dependent pages. | Phase 5 is its own phase, with a build and click-through gate. |
| `db push` against production with no migration history. | Adopt migrations first (Phase 6.1), on a branch database. |
| Presence exposes students. | Opt-in visibility, no names by default, a signed-in-only RLS channel. |
| Homeopathy claims draw scrutiny. | Keep the curriculum's honest stance and the scope note on every lesson. Nothing claims treatment. |
| The "M." tribute is sensitive. | It ships only if Orel says so. |
| The overnight branch's `tsc` errors. | They came from the missing Prisma client, and `prisma generate` now works here. Phase 1 gate. |
