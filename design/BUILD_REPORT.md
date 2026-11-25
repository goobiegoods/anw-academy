# ANW Academy · Build report

**Status: finished.** Every phase in `design/BUILD_PLAN.md` is built and committed on `anw-revamp-overnight-2026-11-20` in `C:\Users\18185\anw-academy-revamp`. Nothing is pushed, and `main` was not touched. Nothing ran against the production database.

Everything below was checked on a throwaway local database with realistic sample data:
- **Journeys:** 17 journey steps performed for real (`npm run local:journeys`). All pass.
- **Links:** every link followed as each of seven kinds of person (`npm run local:crawl`), about 1,100 pages. No broken pages.
- **Build:** `next build` passes. Type-check is clean. Lint has 0 errors.
- **Upgrade path:** tested on a copy-shaped database (`npm run test:upgrade`).

---

## 1. Try it yourself (no code)

1. In a terminal: `npm --prefix C:\Users\18185\anw-academy-revamp run local:seed` (about 2 minutes, only the first time or to start fresh).
2. Then `npm --prefix C:\Users\18185\anw-academy-revamp run local` and open http://localhost:3000.
3. The sign-ins are in `C:\Users\18185\anw-academy-revamp\.local\ACCOUNTS.md`. They are new each time you seed.
   - The Office: your own email.
   - A mentor: Helen Marsh.
   - Students at different stages: Ruth (mid-course), Amara (her letter is waiting for Helen), Joan (a graduate with a diploma in the register), Sam (accepted, not yet enrolled).
   - A practitioner: Leah.

This local copy uses its own database and its own stand-in for sign-in. It can't see or change the live Academy (see §5).

---

## 2. What works, journey by journey

**Visitor: home → schools → apply → sign up → pay**
- The homepage opens on the garden at the visitor's own hour. Homeopathy comes first, with its real courses. Then the prospectus, how we teach, a returned letter, the live register with lookup, your letter (marked DRAFT) and the close.
- Every school has its page and its course of study. Anyone can read the opening of a first lesson letter at `/first-letter`.
- **Apply** sends the application to the Office.
- **Accept:** each application has an acceptance letter with a personal sign-up link (name and email filled in). You copy it into an email, or open it in your email program.
- **Sign up:** a new student lands in a Study that says "Choose your first course".
- **Enrol:** without online payment set up, the course page offers "Ask the Registrar to enrol me". The request arrives in *Messages & requests*, and you enrol them from *Students*. With Stripe keys and a price on the course, the same button takes them to Stripe checkout instead.

**Student: Study → lesson letter → lecture → write back → mentor reply → examination → diploma → register**
- **The Study:** a window on the garden, the letter waiting on the desk, the latest returned letter, the shelf of pressed plates and wax seals, the Reading Room, the next evening lecture, progress toward the diploma, a study circle, and Scholar.
- **The lesson letter:**
  - course-folder tabs, with later letters sealed until the one before is finished;
  - the letter on paper, with printed notes in the margin and the mentor's latest note;
  - one lecture player that saves the student's place, and plays recordings, YouTube/Vimeo and live lectures;
  - **write back**, straight from the letter;
  - the **examination** (three questions, marked on the server). Passing **presses that lesson's plate** and, at the end of a module, **strikes its seal**.
- **Letters:** a returned letter shows the mentor's notes numbered beside the passages they mark, with the reply and signature.
- **Also:** course examinations (midterm and final) work as before. A graduate's diploma shows "on the record" and can be downloaded as a **signed portable copy**. That copy checks out against the Academy's published key at `/.well-known/did.json`.
- **The public register** (`/verify`) lists diplomas and looks one up by certificate number or student number.

**Mentor: queue → read → margin notes → return** (`/mentor`; mentors are sent there when they sign in)
- **The queue:** letters from the mentor's own students, plus letters from students who have no mentor yet, oldest first.
- **Opening a letter** claims it for 30 minutes, so two mentors don't answer it at once.
- **Margin notes:** select any passage to write a note beside it.
- **Sending it back:** "Send it back with my notes" returns it and awards the wellness units once. "Ask … to revise" sends it back for another try.
- A mentor can't answer another mentor's student. Administrators can answer any letter.

**Practitioner:** the Practitioner's desk, clients and sessions, directory profile, continuing education and resources all work. The public practitioner directory no longer forces a sign-in.

---

## 3. What you can change in the Office (`/admin`) and where

| You want to change… | Where in the Office |
|---|---|
| Any words on the site: homepage, your founder's letter (and its DRAFT stamp), tuition wording, admissions text, the acceptance letter, Reading Room lines, the garden's lines, footer, motto, disclaimer, the "M." note | **Words on the site** (grouped tabs; "Still to fill in" lists every [PLACEHOLDER] left) |
| Turn a feature on or off: plates and seals, the Mentor's desk, margin notes, evening lectures, the lecture archive, study circles, portable diplomas, the garden, live presence, the Commons, Spanish | **Switches** (for everyone, for some roles, for a percentage, or only for named people to try) |
| A school: its name, line, description, numeral, order, "at the heart", shown or hidden, **and its plot in the garden** | **Schools & the garden** (a new school appears on the homepage, in the prospectus and as a cottage in the garden at once) |
| Courses: description, level, hours, draft or published, **tuition wording and the Stripe price** | **Courses, letters & lessons**, then a course |
| Modules, the letters students write back, new lesson letters | the same course page |
| A lesson letter: title, opening, printed margin notes, recording, every section, **the examination questions** | **Courses** → a course → a lesson |
| Evening lectures (schedule, live link, mark given, add the recording), the archive, calendar events | **Lectures & calendar** |
| Which plant each lesson's plate shows, and its names | **Plates & seals** |
| Study circles: create, change, close, remove members | **Study circles** |
| Mentors: make someone a mentor, assign students, see what's waiting | **Mentors** |
| Diplomas: revoke (with a reason), restore, issue a portable copy | **The register** (diplomas are conferred in **Certifications**, as before) |
| Applications and acceptance letters | **Admissions**, then "Open · acceptance letter" |
| Students, enrolments, letters awaiting review, messages, faculty, announcements, discussions, analytics | as before, now inside the Office |

Every save shows "Saved". The site shows the change on its next page view. When something can't be saved (for example, a garden plot already taken), the Office says why in plain words.

---

## 4. Built in this run (commits since the vision)

1. Migrations baseline, hinge schema, local environment and seed.
2. Phase 1 (foundation), Phase 2 (scene system), Phase 3 (public pages), Phase 4 (student pages).
3. **Phase 6:** the Office (every editor) and the Mentor's desk.
4. **Safety:** the local sign-in stand-in can only run locally (§5).
5. **Phase 5:** caching (§6).
6. **Phase 7:** the journeys and crawl scripts, plus fixes found by running them:
   - the header wrapped at medium widths;
   - a school with no courses showed a 404;
   - duplicate keys in Office tables;
   - stale cached schools after a reseed;
   - lint errors;
   - production upgrade tooling: the backfill and the upgrade test.

**One design deviation, on purpose:** `ARCHITECTURE.md` proposed separate `Letter` and `CorrespondenceThread` tables. Instead, a student's letter *is* the existing write-back submission, with margin notes and claiming added. This keeps the existing review and wellness-unit logic in one place and needed one table fewer.

---

## 5. How I made sure the local sign-in can never run in production

The local stand-in hands out unsigned tokens, so it must be impossible to use outside a developer's own machine. There are three independent locks.

1. **The app refuses it.** Every place the app reads the Supabase address (browser, server, middleware, faculty photo upload) goes through one guard, `lib/supabase/auth-url.ts`. A local (loopback) address is refused:
   - on Vercel, in production or preview, even if someone sets the local flag;
   - on any server that doesn't have `ANW_LOCAL_MODE=1`;
   - in any browser that isn't itself on `localhost`.

   A refusal fails closed: no one is signed in.
2. **Only the launcher sets local mode.** `scripts/local/dev.mjs` is the only thing that sets `ANW_LOCAL_MODE=1`. It refuses to start on Vercel, with `NODE_ENV=production`, on a CI or deploy machine, outside the repository, or with an unknown mode. It listens on 127.0.0.1 only.
3. **The local data tools refuse real databases.** The seed only writes to the local database address, and the crawl and journey scripts only talk to localhost.

`npm run test:local-guard` runs 12 checks proving each rule above, including starting the launcher under production-like settings and confirming it refuses.

---

## 6. Caching (Phase 5), in plain terms

- **Shared reads are cached.** The three things every page reads (site words, switches, schools) are now kept in Next's data cache, refreshed hourly. Any Office save clears them at once, so a page view no longer asks the database for them.
- **The 44 `force-dynamic` lines are gone.** They did nothing useful: every page sits behind a sign-in check. Removing them exposed one real risk: a page could have been pre-built as "nobody signed in". The sign-in check now tells Next explicitly that it depends on the visitor, so that can't happen. The production build confirms every signed-in page is rendered per visitor.
- **Not done yet:** Next's newer "Cache Components" mode, which would serve public pages as an instant static shell. It needs every layout's sign-in check moved into a loading boundary. It's a good next step, but not needed to launch.

---

## 7. What's left (honest list)

- **Your words:** everything listed under *Words on the site → Still to fill in*: your founder's letter, tuition, the registrar's email, the mentor reply time, the usual lecture time and the admissions reply time.
- **Lecture recordings:** add them in *Lectures & calendar* or on each lesson. Until then players say "Recording to follow".
- **Not built (by design, switch present):** walking the garden in 3D, and the Commons as a place (its plot is reserved in the garden). Spanish has the data model and the switch, but no translation editor in the Office yet.
- **Older pages kept as they were:** Atlas, academic plan, case studies, capstone, wellness units, library, student life, and the older Office screens (Overview, Students, Reviews, Certifications, Faculty, Support, Analytics). They work and sit inside the new frames, but haven't had a page-by-page redesign.
- **Automatic emails** (acceptance letters, "your letter has come back") need an email service (below). Until then you send acceptance letters by copy or "Open in my email".

---

## 8. What you need to provide or run

**Accounts and keys** (set as environment variables on the live site, e.g. in Vercel):

| What | Why | How |
|---|---|---|
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Online tuition payment | From your Stripe account. Then put each course's Stripe price in the Office (*Courses* → a course → Tuition). |
| `ANW_CREDENTIAL_SIGNING_KEY` | Signed portable diplomas | Generate once: `node -e "console.log(require('crypto').generateKeyPairSync('ed25519').privateKey.export({type:'pkcs8',format:'pem'}))"` and keep it secret. |
| `ANW_PUBLIC_ORIGIN` | The site's own address for diploma links and acceptance letters | e.g. `https://your-domain` |
| Supabase Realtime (switch on in the Supabase dashboard) | Live presence in the Reading Room | Then turn on *Live presence* in Switches. |
| An email service (e.g. Resend) | Sending acceptance letters and reply notices automatically | Not built yet; needs your account first. |

**Putting it live** (do this yourself, against a copy of the live database first):

```powershell
npx prisma migrate resolve --applied 0_baseline
```
This tells Prisma the live database already matches the starting point.

```powershell
npx prisma migrate deploy
```
This adds the new tables and fields. Existing data is kept, as tested by `npm run test:upgrade`.

```powershell
npm run backfill:hinges
```
This is a dry run: it shows what it would add (plates, seals, letter links, the schools' places in the garden, switches).

```powershell
npm run backfill:hinges -- --apply
```
This writes those additions. It's safe to run twice.

Each needs `DATABASE_URL` set to the database you mean. Take a backup first.

**Checks you can run any time:** `npm run test:local-guard`, `npm run test:upgrade`, and, with the local copy running, `npm run local:journeys` and `npm run local:crawl`.
