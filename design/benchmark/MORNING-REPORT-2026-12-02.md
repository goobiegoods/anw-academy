# Morning report, 2 December 2026

For Orel. This covers the overnight work on branch `anw-revamp-overnight-2026-11-20` in the revamp worktree. Everything was done locally: nothing was pushed or deployed, and the live Academy and the production database were not touched.

## What is done

**Two complete courses at the approved Lesson II standard: 12 lessons.**

| Course | Lessons | Status |
|---|---|---|
| 301.1 History of Homeopathy | I Hahnemann's crisis · II Cinchona (the benchmark) · III The golden age · IV Hering · V Kent · VI The modern masters, and the evidence | Complete |
| 301.2 Core Homeopathic Philosophy | I The vital force · II The law of similars · III The single remedy · IV Potency · V The minimum dose · VI Suppression and cure | Complete |

Every lesson has all of the following:
- the Professor's Letter, signed "Orel · Founder";
- objectives, and a seven-part lecture with evidence marks on every claim;
- the archives, with provenance for each document;
- three practice exercises;
- a two-case seminar;
- the notebook;
- a nine-question server-marked examination drawn from a pool of 16, plus a written answer that goes to the mentor's desk;
- a research dossier in `design/benchmark/` listing each claim with its source and status.

## What has been verified

- **Lesson checker** (`scripts/anw/check-lessons.ts`): all 12 lessons pass. That covers structure, exam coverage across many draws, answer balance, references, glossary terms and banned phrases.
- **In the app (local):** all 12 lessons open as an enrolled student, greet her by first name, show every section, and show no console errors.
- **Journey tests:** all pass. I updated one journey because the first History lesson is now in the new format. It now studies the lesson, sits the server-marked paper (full marks), sends the written answer, and checks that the lesson completes and a plate is pressed.
- **Typecheck:** clean.

## Small platform changes made overnight

- The lesson sanitiser now allows `<sup>` and `<sub>`, so powers of ten display correctly in Potency.
- The lesson loader places lessons by module and position, and fails loudly if a lesson can't be placed.

## Needs you

1. **Your signature.** It reads "Orel · Founder, Academy of Natural Wellness". Should it be your full name?
2. **Old lesson titles.** The loader keeps each lesson's existing title. Several of those titles clash with the new voice, for example:
   - "The Vital Force — The Intelligence Behind Healing"
   - "Potency — The Paradox That Confounds Science"
   - "The Minimum Dose — Less Is More, and Here Is Why"
   - "The Day Homeopathy Was Born"

   **Done (2 Dec, on your go-ahead):** all 12 now carry the lesson's own title, in the curriculum source (`prisma/curriculum/homeopathy.ts`) and in the local database. The loader now sets the lesson, exam and written-answer titles from each document, so a future production load will rename them too.
3. **Banned phrase in a course not yet rebuilt.** Homeopathy & Evidence has a lesson titled "The Placebo Is Not Nothing". It should be renamed when that course is rebuilt.
4. **Expert sign-off.**
   - A clinician should review the warning-sign list in Philosophy Lesson V and the safety lines in Lessons IV–VI: low potencies, worsening, and suppression.
   - A historian should review the to-verify items below.
5. **Filmed lectures.** Every lesson shows "in production".
6. **Deployment.** Nothing goes to production without your go-ahead. The loader refuses non-local databases unless it is given `--i-have-founder-approval`.

## To verify before publication

These were skipped under the one-minute rule. Each item is listed in its lesson's dossier.

**History of Homeopathy**
- I: the 1808 letter against the 1829 reprint and page images; the 1792 Leopold II articles; the dates of the 1797, 1801 and 1805 essays; the source of the 1790 quotation in Haehl.
- II: as listed in the Lesson II dossier, including the wording of Holmes's 1860 address.
- III: the wording of the 1855 Medical Council report; the 1854 cholera mortality figures (Leary 1994, Dean 2016); Hansard 1855; the AMA's 1847 consultation clause; Hahnemann's 1831 camphor advice.
- IV: Knerr's *Life of Hering* (1940); Hering's 1831 snake-venom article; the 1845 preface; the Allentown academy.
- V: Kent's Philadelphia Post-Graduate School; Treuherz on Swedenborg; Hughes's dates; the earliest telling of the Lucy Kent story.
- VI: the exact wording of the Linde 1997 and Mathie 2014 conclusions; the NHMRC's "61 conditions"; a published internal critique of Sankaran and Scholten; current regulation.

**Core Homeopathic Philosophy**
- The exact Boericke wording of every quoted *Organon* paragraph: §§2, 6, 9, 11, 26, 273, 275, and the paragraphs on primary and secondary action, cowpox, repetition and local treatment.
- I: the Ramberg (2000) citation.
- II: the *Places in Man* passage and the Loeb volume.
- III: the 1797 essay's title and volume; the double-remedy episode; a history of combination products.
- IV: Hahnemann's 30C recommendation; a named early critic; the wording of the FDA statements.
- VI: Hering's 1845 wording; a review article on the atopic march.

## Suggested next steps

1. Rename the old lesson titles (see "Needs you", item 2).
2. Build the next course at the same standard. The Materia Medica Tradition follows naturally.
3. A historian's pass over the to-verify lists, then a clinician's pass over the safety lines.
