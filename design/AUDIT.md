# Journey audit (before the build)

Audited on 2026-11-22 against branch `anw-revamp-overnight-2026-11-20` at `6a27dde`, by reading the routes, the API handlers and the Prisma schema. Each line is a gap found then. Each is closed by the build unless it says **needs Orel**. The closing report (`design/BUILD_REPORT.md`) ticks them off.

## Visitor: home → schools → apply / sign up → pay
| # | Gap | Fix |
|---|---|---|
| V1 | All homepage and page copy is hard-coded in TSX, including the founder letter, tuition and the placeholders. | A `SiteCopy` table plus a typed copy registry, edited in **Admin › Words on the site**. |
| V2 | School presentation (numeral, place in the garden, line) is hard-coded in `components/anw/schools.ts`, so a new school would have no place. | Fields on `School`, garden plots, edited in **Admin › Schools**. |
| V3 | `/api/applications` validates the chosen school against the static `lib/catalog.ts`, so a school added in the admin would be rejected. | Validate against the database. |
| V4 | Accepting an application changes a status and nothing else. The applicant never learns, and has no next step. | On acceptance, write an acceptance letter with a sign-up link the admin can copy. When an accepted applicant signs up with that email, their Study confirms their place. No email provider exists (**needs Orel**: an email account such as Resend, to send it automatically). |
| V5 | Pay: checkout needs `STRIPE_SECRET_KEY` and the `ANW_COURSE_PRICE_IDS` environment JSON, so tuition can't be edited. Without them, the course page offers no way to enrol at all. | `Course.stripePriceId` and `Course.tuitionLabel` edited in **Admin › Courses**, with the environment as fallback. The course page always shows how to enrol: pay when checkout is configured, otherwise "the Registrar will enrol you". Stripe keys **need Orel**. |
| V6 | The public `/practitioner-network` redirects signed-out visitors to `/login`, because the middleware matches `startsWith("/practitioner")`. | Match `/practitioner` and `/practitioner/…` only. |

## Student: Study → lesson letter → lecture → write back → mentor reply → exam → diploma → register
| # | Gap | Fix |
|---|---|---|
| S1 | The Study, the lesson page, the Reading Room and the Campus are the overnight reskin, not the approved vision. | Rebuilt on the design system and scene system. |
| S2 | Lectures are only `Lesson.videoUrl`. There is no lecture entity, no archive, no saved position, no live lectures. | `Lecture` and `LectureProgress`, one player, `/dashboard/lectures`. |
| S3 | Write back: assignments exist per module, but the lesson page only links away, and "rejected" is the word students see. | Inline write-back on the lesson letter (the module's letter), plus the statuses "with your mentor", "returned" and "please revise". |
| S4 | Mentor reply: feedback is one text field set by an admin. There are no margin notes and no mentor role surface. | `MarginNote`, a mentor queue, notes shown in the student's margin. |
| S5 | There are no collectibles. | `Collectible` and `StudentCollectible`, awarded on lesson and module completion, shown on the shelf and the collection page. |
| S6 | Diploma issue is manual only (Admin › Certifications › check and award). That is kept as the Registrar's act, but there is no register management, no revocation and no portable credential. | **Admin › The register**: confirm, revoke, issue a portable credential. |
| S7 | Presence, evening lectures and study circles don't exist. | Presence interface (placeholder now, Supabase Realtime behind a flag), `Event`, `StudyCircle`. |

## Mentor: queue → read → margin notes → return
| # | Gap | Fix |
|---|---|---|
| M1 | No mentor area exists. The `MENTOR` role is sent to the practitioner desk. | `app/(mentor)/mentor`: a queue of letters from my students, read, select text to add a margin note, write the reply, return or ask for a revision. |
| M2 | No mentor↔student assignment, no capacity, no claiming. | `MentorAssignment`, plus claim fields on the submission, managed in **Admin › Mentors**. |

## Admin
| # | Gap | Fix |
|---|---|---|
| A1 | Schools, courses and content are read-only lists. | Full editors: schools, courses, modules, lessons (letter and cards), letters (assignments), lectures. |
| A2 | Nothing for copy, flags, calendar, circles, collectibles, mentors or the register. | One screen each. |
| A3 | Admin uses the old look. | Reskinned in the paper-and-night system with a clear left rail. |

## Practitioner
| # | Gap | Fix |
|---|---|---|
| P1 | Pages work, but are only recoloured. Mentors are routed here. | Mentors get their own area. Practitioner pages are kept and checked in the click-through. |

## Platform
| # | Gap | Fix |
|---|---|---|
| X1 | No migrations, only `db push`. | Baseline migration plus one migration per change. |
| X2 | No local database or local auth for testing. Seeding writes to Supabase REST. | `npm run local` starts a disposable PGlite database, a local stand-in for Supabase Auth, and the app. `npm run local:seed` seeds realistic data. |
| X3 | `force-dynamic` in 57 files, and `runtime` in the AI tutor route. | Phase 5. |
