# Integration of the approved lesson standard

*Status, 2 December 2026: integrated and tested end to end in the local environment. Not deployed.*

## How it works

| Piece | Where |
|---|---|
| **Lesson document** (format `anw-lesson/1`), stored in `Lesson.content`. Card-format lessons keep their existing page. | `prisma/curriculum/anw/history-of-homeopathy-02.json`, generated from the approved benchmark by `scripts/anw/extract-benchmark.mjs` |
| Shared rules: requirements per part, blueprint draw, marking, word count | `lib/anw-lesson/logic.ts` |
| Token expansion (`[[D:2]]`, `{{key\|label}}`, `«key\|text»`) and an allowlist sanitiser | `lib/anw-lesson/html.ts` |
| Loading, client document (exam pool removed), standing, completion | `lib/anw-lesson/server.ts`, `lib/anw-lesson/context.ts` |
| Completion (shared with card-format lessons): progress, course %, Wellness Units, plate | `lib/lesson-completion.ts`; `/api/lessons/complete` now uses it |
| **New table** `LessonStudy`: notes, bookmarks, parts reached, practice, seminar | Migration `20261130000000_lesson_study` |
| `POST /api/anw/state` | Saves the study state, then checks completion |
| `POST /api/anw/exam` (`start` / `save` / `submit` / `abandon`) | Draws the paper on the server (stored in `QuizAttempt.answers`), sends options without the key, and marks on submission |
| `POST /api/anw/written` | Sends the written answer to the mentor queue (`AssignmentSubmission`), then checks completion |
| Lesson page | `components/anw-lesson/Workspace.tsx` mounts `engine.js` (the benchmark's behaviour, ported once by `scripts/anw/build-engine.mjs`, now maintained by hand). Styles are in `anw-lesson.css`, scoped to `.anw-lesson`. While the lesson is open, the dashboard frame is hidden. |
| Office | `/admin/lessons/[id]` shows an editor for `anw-lesson/1` lessons: title, subtitle, eight parts, lesson data (JSON), and the exam (JSON). Every save is validated by `lib/anw-lesson/validate.ts`. |
| Loader | `scripts/apply-anw-lesson.ts`. A dry run unless `--apply`, and it refuses non-local databases without an explicit flag. It also ensures the lesson's Quiz, written-answer Assignment and plate (Cinchona calisaya). |

## Tested locally (2 December 2026)

Tested as the seeded student Amara, the mentor Helen and the admin. Results:

- **The lesson page** renders inside the app, with the correct course, position and course list.
- **Study state** is saved to the account (every save returned 200). Documents opened, plate notes, three practice rounds, seminar work and the reflection were all found in `LessonStudy`.
- **Weak paper:** answering "A" to everything scored 2/9 and did not pass.
- **Correct paper:** 9/9, passed. The lesson did *not* complete without the written answer.
- **No answer key** was found in the page.
- **Written answer** (165 words) sent from the standing panel. The lesson completed at once: completion panel shown, Wellness Units awarded, course progress 33%, plate awarded.
- **Mentor loop:** the answer appeared on Helen's desk. Her reply appeared in Amara's standing panel ("Your mentor has replied…").
- **Office:** an edit that broke the blueprint was refused with a plain message; a valid save was accepted.
- Type-check and lint are clean.

**Not verified here:** the "read to the end" markers. They rely on the page scrolling, and the browser pane was hidden during the test, which pauses scrolling and visibility events. They worked in the benchmark; confirm with the pane visible.

## Remaining before production

1. Confirm the "read to the end" markers with a visible browser, on desktop and on a phone.
2. Run the existing journey and crawl tests (`npm run local:journeys`, `npm run local:crawl`) against the new page.
3. Scholar is still the prepared-notes preview. A live, source-restricted tutor is a separate piece of work.
4. Deployment needs Orel's go-ahead:
   - apply migration `20261130000000_lesson_study` to production through the normal migration process;
   - run the loader against production with `--i-have-founder-approval`;
   - deploy the code.
5. The content blockers in `PUBLICATION-BLOCKERS.md` (expert sign-offs, filmed lecture, three Founder decisions) still apply before students see Lesson II.
