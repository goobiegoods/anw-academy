# Integration of the approved lesson standard: status and next steps

*Paused on 30 November 2026 (usage limit reached).*

## Done

- `scripts/anw/extract-benchmark.mjs` converts the approved benchmark into a lesson document. Its output is `prisma/curriculum/anw/history-of-homeopathy-02.json`.
  - **Format:** `"anw-lesson/1"`.
  - **Contents:** the eight parts as HTML with inline tokens (`[[D:2]]` for marks, `{{key|label}}` for terms, `«key|text»` for annotations), plus all the lesson data.
  - **Exam pool:** under `exam`, server-only.
  - **Checked:** no leftover raw marks, terms or annotations; 34 marks, 12 terms, 8 annotations; a pool of 16 questions.
- The images are copied to `public/lessons/history-of-homeopathy/`.

## Decided design (reuses what the app already has)

| Need | Uses |
|---|---|
| Lesson content | `Lesson.content` holds the document. Old card-format lessons keep their current page (branch on `format`). |
| Per-student study state (parts reached, notes, bookmarks, practice, seminar) | **New table `LessonStudy`** (`userId`, `lessonId`, `state Json`, `updatedAt`, unique per user and lesson). New migration `prisma/migrations/20261130000000_lesson_study`. |
| Exam | A `Quiz` row per lesson, plus `QuizAttempt`. `questionIds` holds the drawn ids. `answers` (Json) holds `{draw:[{id,perm}], answers, order, written}`. Drawing and marking happen on the server; the browser never gets the key. |
| Written answer | An `Assignment` per lesson (`lessonId`), plus `AssignmentSubmission`, which goes into the existing mentor queue (claims, margin notes). The mentor's feedback appears in the student's standing panel. |
| Completion | Move the transaction in `app/api/lessons/complete/route.ts` (LessonProgress, enrollment %, Wellness Units, `awardForLessonInTransaction`) into `lib/lesson-completion.ts`. A new `tryCompleteAnwLesson` calls it only when every part is studied (shared requirements logic), the paper is passed and the written answer is sent. |

## Remaining steps

1. **Schema and migration:** add `LessonStudy`.
2. **`lib/anw-lesson/`:**
   - `schema.ts`: parse, an allowlist sanitiser, token expansion;
   - `logic.ts`: requirements, blueprint draw, marking, word count; shared by server and client;
   - `server.ts`: load the lesson, strip the exam pool, ensure its `Quiz` and `Assignment`.
3. **APIs:**
   - `POST /api/anw/state`
   - `POST /api/anw/exam` (`start` / `save` / `submit`)
   - `POST /api/anw/written`

   Each checks the student is enrolled and active, as the existing route does.
4. **UI:** `components/anw-lesson/engine.ts`, the benchmark's script turned into a module. It keeps the benchmark's markup and behaviour, with storage through the APIs instead of the browser. A thin `Workspace.tsx` client wrapper mounts it. The lesson page branches to it.
5. **Loader:** `scripts/apply-anw-lesson.ts`, a dry run unless `--apply`. It writes the document to Course `history-of-homeopathy`, module 1, lesson 2, and ensures the Quiz and Assignment.
6. **Office:** a JSON editor with validation for `anw-lesson/1` lessons, as a first version.
7. **Test locally** (`npm run local`) as a seeded student. Check the mentor (Helen) receives the written answer, and that completion awards the plate.

Rules as before: local only; migrations through `prisma/migrations`; never production; commit with explicit paths; don't push.
