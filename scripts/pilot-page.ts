/**
 * Writes design/pilot/history-of-homeopathy.html: a standalone reading
 * edition of the pilot letters (for sharing as a link and for comments).
 *   npx ts-node --transpile-only --project tsconfig.verify.json scripts/pilot-page.ts
 */
import * as fs from "fs";
import * as path from "path";
import { HISTORY_OF_HOMEOPATHY } from "../prisma/curriculum/pilot/history-of-homeopathy";

const TITLES = [
  ["Hahnemann's Crisis", "Why the best physician of his era quit medicine"],
  ["The Cinchona Experiment", "The day homeopathy was born"],
  ["The Golden Age", "How homeopathy conquered 19th-century medicine"],
  ["Constantine Hering", "And American homeopathy"],
  ["James Tyler Kent", "The man who systematised everything"],
  ["The Modern Masters", "Vithoulkas, Sankaran, Scholten"],
];
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paras = (s: string) => s.split(/\n\s*\n/).map((p) => `<p>${esc(p.trim())}</p>`).join("");

const letters = HISTORY_OF_HOMEOPATHY.map((l, i) => {
  const [t, sub] = TITLES[i];
  let body = `<p class="salute">Dear reader,</p>${paras(l.letterIntro)}`;
  let close = "";
  let exam = "";
  for (const c of l.cards) {
    if (c.type === "hook") body += paras(c.body);
    if (c.type === "teaching" || c.type === "deeper") body += `<h3>${esc(c.title)}</h3>${paras(c.body)}`;
    if (c.type === "principle") body += `<p class="principle"><span>The principle</span>${esc(c.text)}</p>`;
    if (c.type === "quote") body += `<p class="voice">${esc(c.title)}</p><blockquote>${/paraphrase/i.test(c.source) ? esc(c.quote) : `“${esc(c.quote)}”`}<cite>${esc(c.source)}</cite></blockquote>${paras(c.context)}`;
    if (c.type === "clinical") body += `<div class="case"><h4>A case to think about</h4><p>${esc(c.scenario)}</p></div>${paras(c.body)}`;
    if (c.type === "objectives") close += `<h3>What to carry away</h3><ul>${c.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    if (c.type === "vocabulary") close += `<h4 class="words">Words to know</h4><dl>${c.terms.map((x) => `<div><dt>${esc(x.name)}</dt><dd>${esc(x.definition)}</dd></div>`).join("")}</dl>`;
    if (c.type === "reflection") exam = `<details><summary>Write back, and the examination</summary><p class="wb"><strong>Write back:</strong> ${esc(c.prompt)}</p><ol class="exam">${c.quizQuestions.map((q) => `<li><p>${esc(q.q)}</p><ul>${q.opts.map((o, k) => `<li${k === q.correct.charCodeAt(0) - 97 ? ' class="right"' : ""}>${esc(o)}</li>`).join("")}</ul><p class="why">${esc(q.explanation)}</p></li>`).join("")}</ol></details>`;
  }
  return `<article class="letter" id="letter-${i + 1}" aria-labelledby="t${i + 1}">
  <div class="head"><span>Lesson letter No. ${String(i + 1).padStart(2, "0")}</span><span>Course 301.1 · History of Homeopathy</span></div>
  <h2 id="t${i + 1}">${esc(t)}</h2><p class="sub">${esc(sub)}</p>
  <div class="text">${body}<aside class="margin" aria-label="Printed notes in the margin">${l.printedNotes.map((n) => `<p>${esc(n)}</p>`).join("")}</aside></div>
  <section class="close">${close}</section>${exam}
</article>`;
}).join("\n");

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>History of Homeopathy · pilot letters</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>
/* VOICE: calm, warm, sure; a teacher's letters, read slowly.
   IDEA: a bound set of lesson letters from a correspondence school.
   PICTURE: the paper letters themselves on the Academy's night-green desk.
   COLOUR and TYPE: ANW brand (ink green, parchment, gold, copper); EB Garamond, IBM Plex Mono for typed labels.
   LAYOUT: a contents row, then six letters, each with its margin notes beside the text. */
:root{color-scheme:light dark;--night:#0b1510;--paper:#fbf7ec;--ink:#1d2a22;--muted:#4f5a4f;--faint:#6b6a5c;--gold:#d9b565;--copper:#8a4422;--rule:#d9cdb0}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--night);color:#f2ecdc;font:19px/1.65 "EB Garamond",Georgia,serif;overflow-x:clip}
.band{padding:clamp(28px,4vw,64px) max(5vw,16px)}
header.band{max-width:1000px;margin:0 auto;padding-bottom:12px}
header h1{font-weight:400;font-size:clamp(34px,5vw,52px);line-height:1.05;margin:8px 0 12px;text-wrap:balance}
header p{color:#c4c9bc;max-width:44em;margin:0 0 10px}
.typed{font-family:"IBM Plex Mono",monospace;font-size:12px;letter-spacing:.14em;color:var(--gold)}
nav.scroll{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
nav.scroll a{flex:none;color:#f2ecdc;text-decoration:none;border:1px solid rgba(217,181,101,.35);padding:8px 12px;font-size:16px;min-height:44px;display:inline-flex;align-items:center}
nav.scroll a:hover,nav.scroll a:focus-visible{border-color:var(--gold)}
main{max-width:1000px;margin:0 auto;padding:0 max(5vw,16px) 80px;display:grid;gap:44px}
.letter{background:var(--paper);color:var(--ink);padding:clamp(24px,5vw,60px);box-shadow:0 20px 44px -22px #000;scroll-margin-top:16px}
.head{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font:500 11.5px/1.4 "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--faint);padding-bottom:14px;border-bottom:3px double rgba(91,74,54,.5)}
.letter h2{font-weight:400;font-size:clamp(32px,4.5vw,46px);line-height:1.05;margin:24px 0 6px}
.sub{font-style:italic;color:var(--muted);font-size:21px;margin:0 0 26px}
.text{display:grid;grid-template-columns:minmax(0,1fr) 190px;column-gap:40px;align-items:start}
.text>*{grid-column:1}
.text .margin{grid-column:2;grid-row:1 / span 4;font-style:italic;color:var(--muted);font-size:17px;line-height:1.35;border-left:1px solid var(--rule);padding-left:14px}
.text .margin p{margin:0 0 16px}
p{margin:0 0 1em}
.salute{font-style:italic}
h3{font-weight:400;font-size:25px;margin:30px 0 10px}
.principle{margin:30px 0;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);text-align:center;font-style:italic;font-size:24px;line-height:1.35}
.principle span,.voice{display:block;font:500 11px "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--copper);font-style:normal;margin-bottom:10px}
.voice{margin:26px 0 8px}
blockquote{margin:0 0 18px;padding:4px 0 4px 20px;border-left:2px solid #a8582e;font-style:italic;font-size:21px;line-height:1.5}
cite{display:block;font:normal 12px/1.4 "IBM Plex Mono",monospace;color:var(--faint);margin-top:10px}
.case{background:rgba(168,88,46,.06);border:1px solid rgba(168,88,46,.25);padding:16px 20px;margin:28px 0 16px}
.case h4,.words{font:500 11.5px "IBM Plex Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--copper);margin:0 0 8px}
.case p{margin:0}
.close{margin-top:34px;padding-top:6px;border-top:3px double rgba(91,74,54,.45)}
.close ul{padding-left:1.2em}.close li{margin-bottom:6px}
.words{margin-top:22px}
dl{display:grid;gap:8px;margin:0}dt{font-weight:500}dd{margin:0;color:var(--muted)}
details{margin-top:28px;border-top:1px solid var(--rule);padding-top:14px}
summary{cursor:pointer;color:var(--copper);font:500 12px "IBM Plex Mono",monospace;letter-spacing:.12em;text-transform:uppercase;min-height:44px;display:flex;align-items:center}
.exam{padding-left:1.2em}.exam>li{margin-bottom:16px}.exam ul{list-style:upper-alpha;margin:4px 0}.exam .right{font-weight:500;color:#2e5a36}.why{color:var(--faint);font-size:16px;font-style:italic}
footer{max-width:1000px;margin:0 auto;padding:0 max(5vw,16px) 60px;color:#9aa597;font-size:16px}
@media(max-width:760px){.text{grid-template-columns:minmax(0,1fr)}.text .margin{grid-column:1;grid-row:auto;border-left:0;padding-left:0;border-top:1px solid var(--rule);padding-top:12px;margin-top:8px}}
@media print{body{background:#fff}.letter{box-shadow:none}}
</style></head><body>
<header class="band">
  <div class="typed">Academy of Natural Wellness · School of Homeopathic Studies</div>
  <h1>History of Homeopathy: the six letters</h1>
  <p>A pilot rewrite for review: each letter opens on a real moment, draws its lesson from it, names a principle, and says plainly where the evidence is contested. Quotes from historical figures are public-domain translations; modern voices are paraphrased with the book and year.</p>
  <nav class="scroll" aria-label="Letters">${TITLES.map(([t], i) => `<a href="#letter-${i + 1}">${i + 1}. ${esc(t)}</a>`).join("")}</nav>
</header>
<main>
${letters}
</main>
<footer>Draft for review, written for Orel. Edits can be made in the Office (Courses → History of Homeopathy → a lesson).</footer>
</body></html>`;

fs.writeFileSync(path.join(process.cwd(), "design", "pilot", "history-of-homeopathy.html"), html);
console.log("written", html.length);
