/**
 * Shared scaffolding for ANW lesson documents (format anw-lesson/1).
 * Each lesson script supplies its content; this module supplies the standard frame,
 * so every lesson has the same parts, ids and interactions as the approved benchmark.
 */
import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve(import.meta.dirname, "..", "..", "..");
export const SIGNATURE = "Orel · Founder, Academy of Natural Wellness";
export const SECTIONS = [
  { id: "letter", title: "The Professor's Letter" }, { id: "objectives", title: "Learning Objectives" }, { id: "lecture", title: "The Lecture" },
  { id: "archives", title: "Academy Archives" }, { id: "laboratory", title: "Study Laboratory" }, { id: "seminar", title: "Case Seminar" },
  { id: "notebook", title: "Student's Notebook", noProgress: true }, { id: "examination", title: "The Examination" },
];

export const letterPart = (paras) => `<div class="sechead"><span class="typed">The Professor's Letter</span></div>
  <h2 class="sr" id="h-letter">The Professor's Letter</h2>
  <p class="salute">Dear Student,</p>
  ${paras.map((p, i) => `<p${i === 0 ? ' class="lead"' : ""}>${p}</p>`).join("\n  ")}
  <p class="sign">With every good wish for your studies,<span>${SIGNATURE}</span></p>
  <div class="sentinel" data-for="letter"></div>`;

export const objectivesPart = (items, plan) => `<div class="sechead"><span class="typed">Learning Objectives</span></div>
  <h2 class="st" id="h-obj">What you will be able to do</h2>
  <p>By the end of this lesson you should be able to:</p>
  <ol class="obj">
    ${items.map((x) => `<li>${x}</li>`).join("\n    ")}
  </ol>
  <div class="panel">
    <h4>How the lesson is arranged</h4>
    <table class="plan"><tbody>
      ${plan.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("\n      ")}
    </tbody></table>
  </div>
  <p>Five marks beside a statement tell you what kind of claim it is. [[D:]] <b>Documented</b>: a primary source records it, which shows that it was said, not that it was true. [[R:]] <b>Research</b>: supported by identifiable research. [[T:]] <b>Tradition</b>: handed down, not recorded at the time. [[I:]] <b>Interpretation</b>: a historian's reading. [[C:]] <b>Contested</b>: the evidence is disputed or incomplete. Select a mark to see its source. Words with a dotted underline open a short definition.</p>
  <div class="sentinel" data-for="objectives"></div>`;

export const DEFAULT_PLAN = [
  ["The Professor's Letter and these objectives", "10 min"],
  ["The Lecture, in seven parts (and the filmed lecture, when available)", "40 min"],
  ["Academy Archives: the documents", "25 min"],
  ["Study Laboratory: practice exercises, not graded", "25 min"],
  ["Case Seminar", "20 min"],
  ["The Examination: nine questions, and a written answer for your mentor", "40 min"],
];

/** parts: [{ id: "p1", title, body (HTML), now? }] */
export const lecturePart = (heading, parts, closingHtml, reflectionPrompt) => `<div class="sechead"><span class="typed">The Lecture</span></div>
  <h2 class="st" id="h-lec">${heading}</h2>
  <div class="video" role="img" aria-label="Placeholder for the filmed lecture">
    <div><div class="play" aria-hidden="true"><svg width="22" height="24" viewBox="0 0 22 24"><path d="M3 2l17 10L3 22z" fill="none" stroke="#d8bd84" stroke-width="1.6"/></svg></div>
    <p>The filmed lecture is in production.</p>
    <small>About 20 minutes · with captions and transcript · the written lecture below is complete</small></div>
  </div>
  <p class="ed">The written lecture is the authoritative text. The film follows its structure.</p>
${parts.map((p, i) => `
  <h3 id="p${i + 1}"><span class="num">${["I", "II", "III", "IV", "V", "VI", "VII", "VIII"][i]}</span>${p.title}</h3>
  ${p.body}${p.now ? `\n  <p class="now"><span>In our time</span>${p.now}</p>` : ""}`).join("\n")}
  ${closingHtml}
  <div class="panel">
    <h4>Your reflection</h4>
    <label for="refl-lecture" class="sr">Your reflection on the lecture</label>
    <p style="font-size:17px;margin:0 0 8px">${reflectionPrompt}</p>
    <textarea id="refl-lecture" data-reflect="lecture"></textarea><span class="saved" data-saved="lecture"></span>
  </div>
  <div class="sentinel" data-for="lecture"></div>`;

export const twocol = (yesTitle, yes, noTitle, no) => `<div class="twocol">
    <div class="yes"><h4>${yesTitle}</h4><ul>${yes.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="no"><h4>${noTitle}</h4><ul>${no.map((x) => `<li>${x}</li>`).join("")}</ul></div>
  </div>`;

/** prov: { source, form, status }, lookFor: [], body: HTML (text, blockquote, commentary) */
export const archiveDoc = ({ id, year, title, small, prov, lookFor, body }) => `
  <div class="doc" data-doc="${id}"><button aria-expanded="false"><span class="yr">${year}</span><span class="dt">${title}<small>${small}</small></span><span class="chev" aria-hidden="true">›</span></button>
    <div class="body" hidden>
      <dl class="prov"><dt>Source</dt><dd>${prov.source}</dd><dt>Form here</dt><dd>${prov.form}</dd><dt>Status</dt><dd>${prov.status}</dd></dl>
      ${lookFor?.length ? `<p><b>What to look for</b></p>\n      <ul class="look">${lookFor.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
      ${body}
    </div></div>`;

export const archivesPart = (docs) => `<div class="sechead"><span class="typed">Academy Archives</span></div>
  <h2 class="st" id="h-arc">The documents</h2>
  <p>Each item carries its provenance: where it comes from, its status, and what you may do with it. Open each in turn. "What to look for" tells you what the document can teach you; the commentary follows the text, so read the text first.</p>
${docs.join("\n")}
  <div class="sentinel" data-for="archives"></div>`;

export const laboratoryPart = (exercises) => {
  const keys = Object.keys(exercises);
  return `<div class="sechead"><span class="typed">Study Laboratory</span></div>
  <h2 class="st" id="h-lab">Working with the evidence</h2>
  <p>Practice, not graded. Five cards at a time; each answer explains itself.</p>
  <div class="seg" role="tablist" aria-label="Exercises" id="labTabs">
    ${keys.map((k, i) => `<button role="tab" data-lab="${k}" aria-selected="${i === 0}"><span class="n">${i + 1}</span>${exercises[k].tab}<span class="sc" data-sc="${k}"></span></button>`).join("\n    ")}
  </div>
  ${keys.map((k, i) => `<div class="labpane" id="lab-${k}" role="tabpanel"${i ? " hidden" : ""}></div>`).join("\n  ")}
  <div class="sentinel" data-for="laboratory"></div>`;
};

/** s: { intro, c1: { title, reminder, notes: [] }, c2: { title, why, scenario, writePrompt } } */
export const seminarPart = (s) => `<div class="sechead"><span class="typed">Case Seminar</span></div>
  <h2 class="st" id="h-sem">Two cases</h2>
  <p class="intro">${s.intro}</p>

  <div class="casecard">
    <p class="kicker">Case 1 · about 10 minutes</p>
    <h3>${s.c1.title}</h3>
    <div class="remind"><b>Quick reminder</b>${s.c1.reminder} <button class="linkbtn" data-go="archives">Reread it in the Archives</button></div>
    <ol class="steps">
      <li><b>Match.</b> Three people read the same evidence. Under each, tap the evidence that person leans on, then check.</li>
      <li><b>Write.</b> Add your own reading in a sentence or two.</li>
    </ol>
    <p class="hintline" style="margin-top:8px">The three voices are composites written for this seminar, not quotations.</p>
    <div id="readers"></div>
    <div style="margin-top:22px">
      <p class="kicker">Step 2</p>
      <p style="margin:0 0 8px">Now you are the fourth reader. What would you point out that none of them does?</p>
      <label for="sem1" class="sr">Your reading</label>
      <textarea id="sem1" data-reflect="seminar1" placeholder="As a fourth reader, I would point out that…"></textarea><span class="saved" data-saved="seminar1"></span>
      <div class="row"><button class="btn ghost" id="sem1show" aria-expanded="false" aria-controls="sem1notes">Compare with the seminar notes</button></div>
      <div class="notes-reveal" id="sem1notes" hidden>
        <b>Strong fourth readings often take one of these angles</b>
        <ul>${s.c1.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
      </div>
    </div>
  </div>

  <div class="casecard">
  <p class="kicker">Case 2 · about 5 minutes</p>
  <h3>${s.c2.title}</h3>
  <p class="why-here">${s.c2.why}</p>
  <div class="panel" style="margin-top:8px"><p style="margin:0">${s.c2.scenario}</p></div>
  <div id="case2"></div>
  <label for="sem2" class="sr">Your response to Case 2</label>
  <p style="margin:18px 0 8px"><b>In your own words.</b> ${s.c2.writePrompt}</p>
  <textarea id="sem2" data-reflect="seminar2" placeholder="Saved as you type."></textarea><span class="saved" data-saved="seminar2"></span>
  </div>
  <div class="sentinel" data-for="seminar"></div>`;

export const notebookPart = (lessonNo) => `<div class="sechead"><span class="typed">Student's Notebook</span></div>
  <h2 class="st" id="h-nb">Your notebook for Lesson ${lessonNo}</h2>
  <p>Everything you've written and marked in this lesson.</p>
  <div id="nb"></div>
  <div class="nbactions"><button class="linkbtn" id="nbExport">Download as text</button><button class="linkbtn" id="nbClear" style="color:var(--muted)">Clear my data for this lesson</button></div>`;

export const examinationPart = (lessonNo) => `<div class="sechead"><span class="typed">The Examination</span></div>
  <h2 class="st" id="h-exam">Lesson ${lessonNo} examination</h2>
  <div id="exam"></div>`;

export const SLOTS = [["q12"], ["q5", "q6"], ["q11"], ["q7", "q8"], ["q9", "q13"], ["q10"], ["q3", "q4", "q16"], ["q1", "q2", "q14"], ["q15"]];
export const LEVELS = ["Distinction", "Secure", "Developing", "Not yet"];
export const MASTERY = "Mastery is “Secure” or better on all four criteria.";

export const PRINTED_DEFAULT = {
  letter: ["The letter sets the question. Read it again after the Examination."],
  objectives: ["Every objective is tested; each paper covers all five."],
  laboratory: ["Getting a practice answer wrong costs nothing. Read the explanation."],
  seminar: ["A good seminar answer names the evidence each position uses."],
  examination: ["Every paper covers all five objectives. A retake gives you a different paper."],
};

export function writeLesson(file, doc) {
  const out = path.join(ROOT, "prisma", "curriculum", "anw", file);
  fs.writeFileSync(out, JSON.stringify({ format: "anw-lesson/1", ...doc }, null, 1));
  console.log("written", path.relative(ROOT, out));
}
