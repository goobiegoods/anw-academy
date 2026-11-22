# ANW Academy · Front-end architecture

*Stage 1 proposal. Nothing here is built in the app yet. `design/vision/` is the quality bar, and `design/vision/scene.js` is a framework-free reference for the scene system described below. Backend additions are **proposals only** (§7). Orel approves them separately.*

Checked against this repository: Next.js **16.4.5** (App Router, Turbopack, `proxy.ts`), React 19.2, Tailwind 4 (still using `@config "../tailwind.config.ts"`), Prisma 7 with `prisma db push` (no migrations folder), and Supabase Auth. I read the bundled Next docs (`node_modules/next/dist/docs/`) for caching (`cacheComponents`, `use cache`, `cacheLife`, `cacheTag`/`updateTag`), the `force-dynamic` and `runtime` migration notes, and `next/dynamic`.

---

## 1. Principles

1. **World around, paper within.** Scenes are ink and light. Anything read for more than a sentence sits on paper.
2. **Data drives drawing.** Schools, places, seats, collectibles and lectures come from data. A new school or a new language is a data change.
3. **Every hinge ships its interface on day one.** Each hinge gets its component slot, its TypeScript interface and its flag now. The first release fills it with a placeholder that is honest about being one.
4. **Slow, and it stops.** Motion is slow, pauses offscreen, and stops entirely under `prefers-reduced-motion` or Save-Data.
5. **Static where it can be.** Public pages are prerendered and cached. Student pages are a static shell with personal parts streamed in.

---

## 2. Design system

### 2.1 Tokens (`app/globals.css`, Tailwind 4 `@theme`)

Move the tokens from `tailwind.config.ts` into a CSS-first `@theme` block. The reference values are in `design/vision/anw.css` (`:root`).

| Group | Tokens | Notes |
|---|---|---|
| Brand (locked) | `ink #122018`, `night #0B1510`, `parchment #F7F2E4`, `gold #D9B565`, `copper #A8582E` | Unchanged. |
| Surfaces | `night-raised`, `night-soft`, `paper`, `paper-aged`, `paper-rule` | `paper` is the only reading surface. |
| Text pairs | `on-night`, `on-night-muted`, `on-night-faint`, `on-paper`, `on-paper-muted`, `on-paper-faint` | Every pair is ≥ 4.5:1. Never put muted on muted. |
| Type | `--f-print` EB Garamond · `--f-typed` IBM Plex Mono · `--f-signed` Pinyon Script | **Space Grotesk is removed.** Admin keeps working through the existing `playfair`→Garamond alias. |
| Scale | `t-xs 12`, `t-sm 14`, `t-base 19` (reading), `t-md 22`, `t-lg 30`, `t-xl 44`, `t-2xl clamp(44–80)` | Reading text is never below 17px on a phone. |
| Space | 4px base: `s-1 … s-10` (4 → 128) | |
| Motion | `slow 1.2s`, `ease cubic-bezier(.22,.61,.36,1)` and the keyframe vocabulary `breath, fade, sway, rise, drift, firefly, pendulum, steam, page, write, tail, bob, ripple` | Only opacity and transform animate. |
| Light | the `data-tod` lighting tables in `design/vision/scene.css` | See §3.3. |

Fonts load through `next/font/google`, which self-hosts them with no layout shift. The overnight branch used a `<link>` only because its sandbox had no network.

### 2.2 Components (`components/ds/`)

The overnight `components/anw/*` folder becomes `components/ds/*`, one component per file, with a story-like demo page at `/dev/ds` behind the `dev.ds` flag.

| Family | Components |
|---|---|
| Brand | `Seal` (sizes xs–xl, `orbit` prop for the slow numeral ring), `Motto` |
| Type | `Eyebrow` (typed), `Display`, `Lede`, `Hand` (mentor ink), `Signature` |
| Actions | `Button` (gold / ghost / ink), `LinkArrow`, `IconButton` (≥ 44px) |
| Paper | `Paper` (plain / aged / ruled, `fold`), `LetterHead`, `DoubleRule`, `MarginNote` (printed / mentor), `Stamp` (DRAFT / SPECIMEN / RETURNED), `Envelope` |
| Records | `LedgerTable`, `CourseFolderTabs` (open / sealed / returned), `ProgressPath` |
| Collection | `Plate` (herbarium), `WaxSeal`, `Shelf` |
| Media | `LecturePlayer` (§4.7) |
| World | `SceneStage`, `PresenceStrip`, `PlaceCard`, `TimeOfDayLine` (§3) |

Rules for other builders: use tokens and never raw hex; no rounded corners above 3px; no drop shadows on the night except under paper; one gold button per view; long text only on `Paper`; new motion uses the existing keyframes or gets reviewed.

---

## 3. Scene system

### 3.1 Shape

```ts
// lib/world/types.ts
export type TimeOfDay = "dawn" | "day" | "dusk" | "night";

export interface SceneSpec {
  id: string;                       // "campus" | "reading-room" | …
  size: { w: number; h: number };   // drawing units
  cameras: Record<string, Camera>;  // "full", "hero", "hero-narrow", "study-window"
  places: Place[];                  // interactive locations
  plots?: Plot[];                   // empty sites a new school can take (§4.8)
  seats?: Seat[];                   // where presence figures sit
  layers: LayerRef[];               // ordered parts with props: sky, hills, buildings, life…
  ambient?: AmbientSpec;            // fireflies, mist, motes, walkers (density per device class)
}
export interface Camera { x: number; y: number; w: number; h: number; fit: "meet" | "slice" }
export interface Place { key: string; kind: "school" | "room" | "reserved"; schoolSlug?: string;
  anchor: { x: number; y: number }; part: PartRef; label: LocalizedText; sub: LocalizedText }
export interface Seat { id: string; x: number; y: number; table?: string }
```

Parts (`components/world/parts/*.tsx`) are pure SVG functions such as `Oak`, `Willow`, `Cottage`, `LibraryCottage`, `Glasshouse`, `Pavilion`, `Wall`, `Pond`, `Bookcase`, `Pendant`, `Table`, `Seated`, `Standing`, `Cat` and `Plate`. They paint only with `s-*` classes, never with literal colours for light.

### 3.2 Rendering

- **Server-rendered SVG.** `SceneStage` is a Server Component that renders the spec to inline SVG. No parts hydrate.
- **One small client island** (`SceneControls`, about 3 KB) handles place selection, keyboard focus, offscreen pausing (IntersectionObserver toggles `.is-paused`) and presence updates.
- **Below-the-fold scenes** load with `next/dynamic`, and use `content-visibility: auto` until near.
- **Cameras** let one drawing serve many screens. In the vision files the homepage hero, the Study window and the Campus page are the same garden.
- **Measured** (vision files, desktop): campus 24 KB gzip, 1,923 nodes, 101 animated; Reading Room 11 KB gzip, 903 nodes, 59 animated.
- **Budget per scene:** ≤ 30 KB gzip and ≤ 2,500 nodes. On phones (`ambient.density = "low"`) there are ≤ 120 animated nodes and the meadow tufts are halved.

### 3.3 Lighting (time of day)

- An inline `<script>` in the root layout, run before paint, sets `<html data-tod>` from the visitor's local clock: dawn 5:00–7:30, day 7:30–17:00, dusk 17:00–20:00, night otherwise. This avoids both a hydration mismatch and a flash, the same pattern theme scripts use.
- The lighting tables become `:root[data-tod=…]` CSS variables. A minute timer updates the attribute, and colours ease over 2.4 s like weather.
- A student can pin a light in their profile ("Always evening"). This is stored client-side first and moves to `StudentProfile.preferences` later.
- **Later 3D or explorable world.** The same `SceneSpec` places, cameras and lighting table feed a WebGL renderer (`components/world/three/*`, behind `world.3d`). The lighting table maps to the sun position, sky colour and lamp intensity, and places become walkable targets. Nothing else in the app changes.

### 3.4 Accessibility and degradation

The SVG has `role="img"` with a written description. Places are real links that work by keyboard, with a list mirror beside the scene. Under `prefers-reduced-motion` all animation stops and walkers, motes and fireflies are hidden. With Save-Data or a slow connection the stage serves one still frame. Without JavaScript the server SVG still shows at the default light (dusk).

---

## 4. The hinges

Each hinge lists where it plugs in, its interface, what ships in the first release and what comes later, and its flag. Flags are described in §5.

### 4.1 Walkable Campus world · `world.explore`, `world.3d`
- **Plugs in:** `app/(student)/dashboard/campus`, `…/reading-room`, a new public `app/(public)/garden` (static and cached, so visitors can look in), and the homepage hero.
- **Interface:** `SceneSpec` (§3.1) and `SceneStage({ spec, camera, presence?, lit? })`.
- **Now:** the 2D painted sanctuary at four lights, places, a list mirror, and a lamp lit per finished lesson.
- **Later:** pan and zoom between cameras, interiors per school (the glasshouse inside), then the 3D renderer behind `world.3d`.

### 4.2 Live presence · `presence.live`
- **Plugs in:** `PresenceStrip` (the Study and the Reading Room header), the seats in the Reading Room scene, and the "In the Reading Room" card.
- **Interface:**
  ```ts
  interface PresenceProvider {
    snapshot(room: RoomKey): Promise<RoomPresence>;
    subscribe(room: RoomKey, cb: (p: RoomPresence) => void): () => void;
    announce(room: RoomKey, me: { seat?: string; activity?: ActivityKey }): void;
  }
  type RoomPresence = { room: RoomKey; count: number | null; illustrative: boolean;
    people: { id: string; seat: string; activity: ActivityKey; displayName: string | null; schoolSlug: string | null }[] };
  ```
- **Now:** `PlaceholderPresence` returns deterministic figures with `illustrative: true`, and the UI labels them that way ("For now the people at the tables are drawn").
- **Later:** `SupabaseRealtimePresence` uses one Presence channel per room shard (`room:reading-room:t1…tN`, about 40 people per shard). Only the student's seat and activity are broadcast, with no database writes per heartbeat. Visibility is the student's choice: hidden, anonymous or named. Counts are aggregated and cached for 30 s.

### 4.3 Collectibles · `collection`
- **Plugs in:** the `Shelf` in the Study, `/dashboard/collection`, the sealed-plate card at the foot of each lesson, and the lit windows on the Campus.
- **Interface:** `Collectible { key, kind: "plate" | "seal", title, latinName?, artKey, source: { type: "lesson" | "module" | "course", id } }` and `StudentCollectible { collectibleKey, earnedAt, sourceId }`.
- **Now:** the shelf is derived from `LessonProgress` (one plate per completed lesson) and an `artKey → drawing` map. It needs no new table.
- **Later:** a curated catalogue table, so each lesson presses a specific plant and each module's seal is struck. It is awarded inside the existing completion path (`app/api/lessons/complete/route.ts`), idempotent through a unique (user, collectible) key.

### 4.4 Verifiable credentials · `credentials.portable`
- **Plugs in:** the diploma view (`/dashboard/certifications/[id]/diploma`), the public register (`/verify`, `/verify/[code]`), and the homepage register lookup.
- **Interface:** one view model every surface reads:
  ```ts
  type CredentialRecord = { number: string; holderName: string; award: string; school: string;
    conferredAt: string; status: "conferred" | "revoked"; issuer: "Academy of Natural Wellness";
    portable?: { format: "vc-2.0" | "openbadges-3.0"; url: string } };
  ```
- **Now:** this maps from `StudentCertification` and `certificateNumber`, so what students see doesn't change.
- **Later:** a W3C Verifiable Credential 2.0 / Open Badges 3.0 document signed with the Academy's key, served at `/verify/[code]/credential.json`, with `/.well-known/did.json` and a status list for revocation. One extra button, "Download portable credential", appears behind the flag.

### 4.5 Mentor correspondence · `mentor.queue`, `mentor.margin`
- **Plugs in:** "A letter has come back" in the Study, the margin column of the lesson letter, Write back at the foot of each lesson, Letters in the nav, and a new **`app/(mentor)/mentor`** queue (the `MENTOR` role already exists).
- **Interface:**
  ```ts
  type Letter = { id: string; threadId: string; direction: "out" | "back"; lessonId?: string;
    body: string; status: "draft" | "sent" | "in-queue" | "returned"; sentAt?: string; returnedAt?: string;
    notes: MarginNote[] };
  type MarginNote = { id: string; anchor: { quote: string; start: number; end: number }; body: string; author: "mentor" | "printed"; at: string };
  ```
- **Now:** an adapter turns `AssignmentSubmission.content/feedback/reviewedAt` into `Letter`s, so feedback already shows as a returned letter. Printed margin notes are authored in lesson content.
- **Later:** threads per student and mentor, anchored margin notes, and a mentor queue. The queue is sorted by waiting time and paginated by cursor, a mentor claims a letter, and claims lock for 30 minutes. Each mentor has a capacity, and the admin rebalances students between mentors. Mentors get an email digest, not one email per letter.

### 4.6 Community · `community.circles`, `community.commons`
- **Plugs in:** "Together" in the student nav (shown when the flag is on), the reserved **Commons** plot already in the garden spec, noticeboard cards in the Reading Room, and the Study circle card.
- **Interface:** `StudyCircle { id, schoolSlug, title, schedule, capacity, seatsLeft }` and `Event { id, kind: "lecture" | "circle" | "commons", startsAt, placeKey, lectureId? }`.
- **Now:** placeholders ("[N] places left") and the reserved plot. The existing `Discussion`/`DiscussionPost` stay as they are.
- **Later:** circles with membership, the Commons as a place whose boards are the existing discussions, and events on the academic calendar.

### 4.7 Lectures, live and recorded · `lectures.live`
- **Plugs in:** `LecturePlayer` in every lesson letter, the Study deck, the evening-lecture card, and a new `/dashboard/lectures` archive.
- **Interface:**
  ```ts
  type LectureSource =
    | { kind: "recorded"; src: string; durationSec?: number; transcriptUrl?: string }
    | { kind: "live"; streamUrl: string; startsAt: string; becomes?: { recordedSrc: string } };
  <LecturePlayer source={…} resumeAt={positionSec} onProgress={…} />
  ```
- **Now:** `Lesson.videoUrl` maps to `{ kind: "recorded" }` through the existing vetted media path (`lib/teaching-video.ts`).
- **Later:** a `Lecture` table, a live provider, and saved positions. When a live lecture ends it becomes a recorded entry in the archive, with the same player and the same row.

### 4.8 Languages, and new schools without code · `i18n.<locale>`
- **Languages:** interface copy moves into `messages/<locale>.json` behind a tiny server `t()` helper. Content translations live in the database (§7), and a missing translation falls back to English. English stays at unprefixed URLs. Other locales get a `[lang]` segment once a second language is approved, with `proxy.ts` choosing the locale from a cookie or `Accept-Language`. In the first release the selector shows only English.
- **Schools:** the presentation fields now hard-coded in `components/anw/schools.ts` (numeral, catalogue number, sigil, garden place, line) move onto `School`. The campus spec builds its places from `School` rows. A new school takes the next free **plot** (`plots[]` in the spec: an empty cottage site, the far orchard, the meadow edge), so it appears in the garden with no code change.

---

## 5. Feature flags

`lib/flags.ts` keeps a typed registry. Each flag has a default, an optional environment override, an optional database row (§7), and audience rules (role, percentage by a hash of the user ID, allowlist). Flags are resolved on the server with `use cache` + `cacheTag("flags")`, and an admin toggle calls `updateTag("flags")`. Client components receive resolved booleans only.

Flags at launch: `world.explore`, `world.3d`, `presence.live`, `collection`, `credentials.portable`, `mentor.queue`, `mentor.margin`, `community.circles`, `community.commons`, `lectures.live`, `i18n.es` and `dev.ds`.

---

## 6. Scale

- **Rendering and caching.** Turn on `cacheComponents: true` and `partialPrefetching: true`, the documented pair in this Next version.
  - Public pages (home, schools, garden, faculty, calendar) become cached UI with `use cache`, `cacheLife("days")` and `cacheTag("catalog")`, invalidated by admin edits through `updateTag`.
  - `export const dynamic = "force-dynamic"` is removed. It is on the homepage today and on 57 files in all (33 of them in the public and student areas). `export const runtime = "nodejs"` in `app/api/ai-tutor/route.ts` must also go, because Cache Components forbids the `runtime` export.
  - Student pages become a static shell (rail, window, empty paper) with each personal section in its own `<Suspense>`.
- **Queries.** Every list is paginated by cursor (letters, the register, the archive, the mentor queue). Count what's needed, and never load whole progress tables. Index proposals are in §7.
- **Per-student cost.** Presence costs no database writes. Collectibles are one row per earned item. Scenes are identical HTML for everyone apart from a few lit windows, so they cache.
- **Weight.** Targets on a mid-range Android over 4G: hero SVG ≤ 30 KB gzip, JS for a public page ≤ 90 KB gzip including the framework, LCP < 2.5 s, CLS < 0.05. Plates are SVG. Faculty photos use `next/image` with `sizes`.
- **Degrading gracefully.** Low-power devices get low density, Save-Data gets a still frame, reduced motion gets stillness, and no JavaScript still shows the painting.

---

## 7. Backend additions the hinges need (proposals only)

| # | Addition | Why |
|---|---|---|
| 1 | `School` fields: `numeral`, `catalogueNo`, `sigil`, `placeKey`, `tagline`, `heart Boolean` | New schools appear in the prospectus and the garden without code (hinge 8). |
| 2 | `FeatureFlag(key PK, enabled, rolloutPercent, roles[], allowlist[], updatedAt)` | Switch hinges on gradually, without a redeploy (§5). |
| 3 | `Collectible(key PK, kind, title, latinName, artKey, sourceType, sourceId)` and `StudentCollectible(userId, collectibleKey, sourceId, earnedAt, @@unique[userId, collectibleKey])` | A curated plate per lesson and a seal per module, kept forever (hinge 3). |
| 4 | `MentorAssignment(mentorId, studentId, schoolId, capacity, active)` | Many students per mentor, rebalanced by the admin (hinge 5). |
| 5 | `CorrespondenceThread(id, studentId, mentorId, courseId)`, `Letter(id, threadId, authorId, direction, lessonId?, assignmentId?, body, status, sentAt, returnedAt, claimedBy?, claimedUntil?)`, `MarginNote(id, letterId, start, end, quote, body, authorId, createdAt)` | Letters out and back, anchored notes, and a claimable mentor queue (hinge 5). |
| 6 | `Lecture(id, title, facultyId, schoolId, lessonId?, kind, status, scheduledAt, mediaUrl, streamUrl, durationSec, transcriptUrl)` and `LectureProgress(userId, lectureId, positionSec, updatedAt)` | One archive for live and recorded lectures, and "you stopped at 12:40" (hinge 7). |
| 7 | `StudyCircle`, `CircleMembership`, `Event(kind, startsAt, placeKey, lectureId?)` | Circles, evening lectures and the Commons (hinge 6). |
| 8 | `IssuedCredential(id, studentCertificationId, format, document Json, issuedAt, revokedAt)` and an Academy signing key held in the KMS / Supabase Vault | Portable verifiable diplomas without changing the register (hinge 4). |
| 9 | `LessonTranslation(lessonId, locale, title, content, objectives[], keyTerms[])` and `SchoolTranslation`, `CourseTranslation` likewise | Content in more languages, with English fallback (hinge 8). |
| 10 | `StudentProfile.preferences Json` (pinned light, presence visibility, locale) | Personal light, privacy for presence, language (hinges 1, 2, 8). |
| 11 | Real-time: Supabase Realtime Presence channels `room:<key>:<shard>`, plus an RLS policy allowing only signed-in students | Live presence without database load (hinge 2). |
| 12 | Endpoints: `GET /verify/[code]/credential.json`, `GET /.well-known/did.json`, `POST /api/letters`, `PATCH /api/letters/[id]` (claim / return), `GET /api/mentor/queue?cursor=`, `GET /api/lectures?cursor=`, `POST /api/lectures/[id]/progress` | The interfaces above. Each is a thin layer over existing auth and request policy. |
| 13 | Indexes: `LessonProgress @@index([userId, completedAt])`, `AssignmentSubmission @@index([status, submittedAt])`, `DiscussionPost @@index([discussionId, createdAt])`, `Letter @@index([status, sentAt])` | Keeps the Study, the register and the mentor queue fast at thousands of students. |
| 14 | Adopt `prisma migrate` (a baseline from the current database) before any of the above | `db push` against production with no migration history is the largest risk to every addition here. |
