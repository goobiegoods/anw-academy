# Lesson II benchmark: functionality test report

**Date:** 30 November 2026.
**Build:** `lesson-02-cinchona.html` (final approval candidate).
**Method:** real browser (Chromium, the Claude desktop browser pane), served locally. Each result below was observed by running the page, not inferred from the source. The test code ran inside the live page and read its state and DOM.

## Results

| # | Area | Test | Result |
|---|---|---|---|
| 1 | Exam generation | 500 papers drawn: all nine question types on every paper | **Pass** (0 missing) |
| 2 | | All five objectives covered on every paper | **Pass** (0 uncovered) |
| 3 | | No duplicate questions on a paper | **Pass** (0) |
| 4 | | Correct answer's position balanced on every paper (8 multiple-choice questions: A–D two each); totals over 500 papers | **Pass**: 1,000 / 1,000 / 1,000 / 1,000 |
| 5 | | Sequence question never starts already in order | **Pass** |
| 6 | Progress | Fresh state: no part counts as studied | **Pass** |
| 7 | | Clicking Next no longer marks a part complete | **Pass** |
| 8 | | Lecture: reaching the end alone leaves it incomplete; adding a 25+ word reflection completes it | **Pass** |
| 9 | | Archives: two documents opened → incomplete; three, including the footnote → complete | **Pass** |
| 10 | | Laboratory: five plate annotations and a finished round in each of the three decks → complete | **Pass** |
| 11 | | Seminar: matching checked and Case 2 answered → complete | **Pass** |
| 12 | | Requirement panel shows the live state ("To complete this part" / "This part is complete") | **Pass** |
| 13 | Written answer | Paper passed without a written answer → examination part and lesson stay incomplete | **Pass** |
| 14 | | "Send to my mentor" disabled under 120 words; enabled at 120 | **Pass** |
| 15 | | Sending completes the lesson; completion panel and plate shown; standing panel reads "Passed · Sent to your mentor · Awaiting your mentor" | **Pass** |
| 16 | Exam UI | Focus mode on while a paper is open (panels, timeline and requirements hidden); off after submission | **Pass** |
| 17 | | One question at a time, jump dots, review grid, submit, score ring, mistakes filter | **Pass** (earlier round, re-run at tablet width) |
| 18 | Persistence | Reload: current part, reflection, exam attempts, practice scores, plate progress, written submission and completion all retained | **Pass** |
| 19 | Navigation | Keys N / P / B / R / [ / ] / "/" work, including when no element has focus | **Pass** (one robustness fix made during testing) |
| 20 | | Deep link (`#archives`) opens that part | **Pass** |
| 21 | Scholar | Refuses dosing questions; refuses exam questions while a paper is open | **Pass** |
| 22 | | A question about repetition gets the Jörg answer | **Pass** (keyword fix made during testing) |
| 23 | Accessibility | Every visible button or role=button has an accessible name; every image has alt text; every text field is labelled; no duplicate IDs; one h1; `lang="en"`; skip link | **Pass** (0 issues) |
| 24 | Layout: desktop 1440×900 | Three panes, letter and masthead, no overflow | **Pass** |
| 25 | Layout: tablet 768×1024 | One column, bottom bar, exam in focus mode | **Pass** after fix (focus mode had re-imposed the three-column grid) |
| 26 | Layout: phone 375×812 | No horizontal overflow; decks, seminar, exam and results readable | **Pass** after fix (completion plate was full-width) |
| 27 | Artifact viewer | The page run inside a sandboxed iframe (`allow-scripts`, no same-origin), as the artifact viewer does | **Pass**: navigation 8/8, lessons 6/6, seminar readers 3/3, no script errors |
| 28 | Swipe | Card swipe by pointer gestures (simulated touch events): next and previous | **Pass** (logic). Not yet confirmed by hand on a physical phone. |

## Not covered

- **Screen readers:** no NVDA or VoiceOver session was run, and no automated audit tool such as axe was used.
- **Contrast:** checked by eye against the palette only. Brass on ivory for small labels should be measured with a contrast tool.
- **Browsers:** Safari and Firefox were not tested; Chromium only.
- **Physical touch:** a real phone and tablet were not used.
- **Load and performance:** the page is 0.9 MB with embedded images and Google Fonts; not measured on a slow network.

## Defects found during testing, and fixed

1. The startup stopped (a broken `$$` selector) in v3. Fixed. All later changes use literal replacements only.
2. In the artifact viewer, `history.replaceState` throws. It is now guarded.
3. Focus mode broke the tablet layout.
4. Shortcuts failed when the event's target was the document itself.
5. Scholar mismatched the repetition question.
6. The completion plate was too large on phones.
