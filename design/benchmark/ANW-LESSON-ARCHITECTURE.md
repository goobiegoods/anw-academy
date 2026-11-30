# ANW lesson architecture: scaling the benchmark across the Academy

This is how the Lesson II benchmark becomes a repeatable product. A lesson is **data** (one structured document); the experience is a **fixed set of components** that render it. Faculty write lessons in the Office; the app does the rest.

## 1. The lesson document

One lesson is one JSON document (stored in `Lesson.content`, versioned). The benchmark's in-page constants (`SECTIONS`, `TIMELINE`, `VOCAB`, `REFS`, `ANNOT`, `PLATE_NOTES`, `EXERCISES`, `READERS`, `POOL`, `SLOTS`, `OBJ`, `WRITTEN`, `REQS`, `SCHOLAR_KB`) map one-to-one onto it.

```ts
type Lesson = {
  meta: { course: string; school: string; number: number; title: string; subtitle: string;
          question: string; minutes: Record<PartId, number>; plateId: string; signatory: string };
  letter: { salutation: "Dear Student" | "name"; paragraphs: Rich[]; signoff: string };
  objectives: { id: 1|2|3|4|5; text: string }[];
  lecture: { videoUrl?: string; transcriptUrl?: string;
             parts: { id: string; title: string; paragraphs: Rich[]; inOurTime?: string }[];
             reflection: { prompt: string; minWords: number } };
  archives: { id: string; year: string; title: string; subtitle: string;
              provenance: { source: string; form: string; status: string; licence: string; link?: string };
              lookFor: string[]; original?: { lang: string; text: Rich; annotations: Record<string,string> };
              translation?: Rich; image?: AssetRef; commentary: Rich; key?: boolean }[];
  timeline: { year: string; title: string; text: string; mark: Mark; ref: number; anchor?: string; key?: boolean }[];
  vocabulary: Record<string, { term: string; definition: string }>;
  references: { id: number; citation: string; status: string; link?: string }[];
  laboratory: { plate?: { image: AssetRef; drawing?: AssetRef; hotspots: { n: number; x: number; y: number; title: string; text: string }[] };
                decks: { id: string; title: string; lede: string; categories: string[];
                         items: { text: string; answer: number; why: string }[] }[] };
  seminar: { intro: string;
             cases: ({ kind: "evidence-match"; reminder: Rich; readers: { who: string; says: string; uses: number[]; note: string }[];
                       evidence: string[]; insight: string; writePrompt: string; notes: Rich[] }
                   | { kind: "practice-mcq"; why: string; scenario: Rich; question: string; options: string[]; answer: number; why2: string; writePrompt?: string })[] };
  examination: { pass: number; slots: string[][];
                 pool: { id: string; kind: string; objectives: number[]; q: string; source?: string;
                         type?: "mc" | "order"; options: string[] /* correct first */; why: string }[];
                 written: { prompt: string; minWords: number; levels: string[];
                            rubric: { criterion: string; descriptors: string[] }[]; mastery: string } };
  margin: Record<PartId, string[]>;            // printed margin notes
  scholar: { explain: Record<PartId, string>; kb: { keys: string[]; answer: string; cites: number[] }[] };
  requirements?: Partial<Record<PartId, Requirement[]>>;   // defaults below
};
type Mark = "D" | "R" | "T" | "I" | "C";
type Rich = string;   // paragraph text with inline marks [[D:2]] and terms {{term:proving|provings}}
```

**Inline markup** keeps prose editable as prose:
- `[[D:2]]` renders an evidence mark that opens reference 2.
- `{{term:proving|provings}}` renders a term with its popover.
- `«…»` renders an annotated phrase in an original-language text.

**Default requirements**, which a lesson may override:

| Part | Studied when |
|---|---|
| Letter, Objectives | End reached |
| Lecture | End reached, and the reflection meets its minimum word count |
| Archives | The key document opened, and at least three in all |
| Laboratory | Every deck finished once, and every hotspot read |
| Seminar | Every case attempted |
| Examination | Pass mark reached, and the written answer sent |

## 2. Components (the fixed renderer)

| Component | Renders |
|---|---|
| `LessonShell` | Header, prototype/production banner, three-pane layout, sheets on small screens, reading and focus modes, keyboard shortcuts |
| `CourseNav` | Lessons and parts, with visited/studied dots and the progress bar |
| `Masthead` | Course and lesson kicker, timeline strip and card, title and plate (compact after the letter) |
| `Letter`, `Objectives`, `Lecture` | Prose with marks and terms, the video slot, "In our time" notes, the reflection |
| `ArchiveDoc` | Provenance, What to look for, annotated original, translation, commentary |
| `Plate`, `CardDeck`, `PillTabs` | Laboratory |
| `EvidenceMatch`, `PracticeMcq` | Seminar |
| `Notebook` | Tiles, filters, grouped entries, practice and exam bars, export |
| `Companion` | Margin (printed and own notes), Words, Sources (marks legend and references), Scholar |
| `ExamIntro`, `ExamPaper`, `ExamReview`, `ExamResult`, `Standing`, `Rubric` | Examination |
| `Requirements`, `CompletionPanel` | Standing and the plate award |

These live in `components/lesson/*` and reuse the existing letter styles (`components/letters/letter.css`) and Office UI.

## 3. Data and services in the app

| Concern | Production design | Existing app hook |
|---|---|---|
| Lesson content | `Lesson.content` holds the document above; `Lesson.version` | `lib/lesson-types.ts` (extend the card union into this schema) |
| Editing | Office lesson editor, organised by part, with a live preview of each component | `app/(admin)/admin/lessons/[id]` |
| Progress | `LessonPartProgress(userId, lessonId, part, visitedAt, studiedAt)`, `LessonCompletion` | Today's lesson progress tables |
| Notes | `MarginNote(userId, lessonId, part, quote, text)`, `Bookmark`, `Reflection` | New tables |
| Practice | `PracticeRound(userId, lessonId, deck, score, at)` | New |
| Examination | `ExamAttempt(userId, lessonId, questionIds, permutations, answers, score, submittedAt)`. Drawing and marking happen on the server; the client never receives the answer key | `selectFinalQuizQuestions` becomes a blueprint draw; `gradeLessonFinal` marks; `/api/lessons/complete` |
| Written answer | `WrittenSubmission(userId, lessonId, text, sentAt)`; `MentorMark(submissionId, mentorId, levels[4], reply, markedAt)` | The mentor letter flow: `app/(mentor)`, `components/mentor/MentorLetter.tsx` |
| Collection | `CollectionItem(userId, plateId, lessonId, awardedAt)`. Plates, documents and annotations grow into the Student's Collection | The existing plates and collection |
| Scholar | `POST /api/scholar {lessonId, part, question, mode}`, answered from the lesson's own document and dossier only, with citations. It refuses exam questions while an attempt is open, and dosing or treatment questions. Logged for review | `@anthropic-ai/sdk` is already a dependency |
| Media | Plate and portrait assets with provenance records; video with captions and transcript | Supabase storage |

## 4. Scaling across schools

The nine parts and the standing model are fixed. Their content type flexes by school:

| School type | Archives become | Laboratory decks | Seminar cases |
|---|---|---|---|
| History-led (e.g. History of Homeopathy) | Primary documents | Source and evidence reasoning | Readers of a source; the claim today |
| Materia medica, herbal and TCM | Monographs, plates, classical texts | Identification, differentiation, safety categories | Case taking and differentiation, referral where meaningful |
| Functional Wellness | Studies and guidelines | Reading a study, mechanisms | Client scenarios with scope of practice |
| Practice Building and Entrepreneurship | Exemplars and contracts | Decisions and pricing | Business cases |

The evidence marks apply everywhere. In practice schools, **R** (research) and **C** (contested) carry most of the weight.

## 5. Production line and effort

For each lesson:
1. Dossier: 1–2 days.
2. Draft: 1 day.
3. Verification: 0.5–1 day.
4. Expert review: external.
5. Assessment review: 0.5 day.
6. Founder approval.
7. Office entry: 0.5 day with the editor.

AI drafts and checks; humans verify and sign off. The schema makes every lesson's completeness checkable automatically: missing provenance, unmarked claims, blueprint gaps and the word-count thresholds are all validated before a lesson can be submitted for approval.
