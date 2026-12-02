/* ---------- Examination: drawn and marked on the server (/api/anw/exam) ---------- */
function renderExam() {
  const s = S(), el = $("#exam"), cur = s.exam.current, done = s.exam.attempts, last = done[done.length - 1];
  if (cur) return renderPaper(cur);
  let h = "";
  if (s.completedAt) h += `<div class="complete"><div><img data-img="koehler" alt="${esc(ctx.doc.meta.plateCaption || "")}" width="642" height="900"></div><div><h3>This lesson is complete</h3><p>Every part completed, the paper passed and your written answer sent. ${esc(ctx.doc.meta.plateCaption || "The lesson's plate")} has been added to your collection.</p></div></div>`;
  if (last && s.exam.view === "result") { el.innerHTML = h + renderResult(last); fillImages(el); return; }
  const best = done.length ? Math.max(...done.map(a => a.score)) : null;
  h += `<div class="exhero"><p class="kicker">${done.length ? `Best so far: ${best} of ${NQ}${best >= PASS ? " · passed" : ""}` : "When you're ready"}</p>
    <h3>Nine questions, one at a time</h3>
    <div class="exfacts"><div><b>${NQ}</b><span>questions</span></div><div><b>~20</b><span>minutes</span></div><div><b>${PASS}</b><span>to pass</span></div><div><b>1</b><span>short written answer</span></div></div>
    <ul class="exnotes"><li>Every paper covers all five of the lesson's objectives.</li><li>Answers save as you go, and you can step back to change them. Side panels are hidden until you submit.</li><li>Every answer is explained once you submit. Retake whenever you like; each paper is new.</li><li>The written answer goes to your mentor. The lesson is complete once you have passed the paper and sent it.</li></ul>
    <div class="row" style="margin:0"><button class="btn brass big" id="examStart">${done.length ? "Take a new paper" : "Begin"}</button>${last ? `<button class="btn ghost" id="examLast">My last result</button>` : ""}</div></div>
  ${done.length || s.written ? standingHTML() : ""}`;
  el.innerHTML = h; fillImages(el);
}
function standingHTML() {
  const s = S(), done = s.exam.attempts, best = done.length ? Math.max(...done.map(a => a.score)) : null;
  const draft = s.written ? "" : (s.reflect.written || "");
  const w = s.written;
  const replied = w && w.feedback;
  return `<div class="standing" aria-label="Your standing in this lesson">
    <div class="srow"><span class="sl">Examination</span><span class="sv ${best !== null && best >= PASS ? "ok" : ""}">${best === null ? "Not yet taken." : best >= PASS ? `Passed · best paper ${best} of ${NQ}` : `Best paper ${best} of ${NQ} · ${PASS} needed to pass`}</span></div>
    <div class="srow"><span class="sl">Written answer</span><div class="sv ${w ? "ok" : ""}">${w ? `Sent to your mentor · ${when(w.at)} · ${w.words} words` : `Not sent yet. ${WRITTEN.q}<label for="wr2" class="sr">Your written answer</label><textarea id="wr2">${esc(draft)}</textarea><div class="row" style="justify-content:space-between"><span class="saved" id="wr2Count">${WORDS(draft)} words</span><button class="btn" id="sendWritten" ${WORDS(draft) < MINW ? "disabled" : ""}>Send to my mentor</button></div>`}</div></div>
    <div class="srow"><span class="sl">Mentor's assessment</span><span class="sv">${replied ? `Your mentor has replied${w.reviewedAt ? ` · ${when(w.reviewedAt)}` : ""}.<span class="nbitem" style="display:block;margin-top:8px">${esc(w.feedback).replace(/\n/g, "<br>")}</span>` : w ? "Awaiting your mentor." : "After you send your written answer."} <span class="hintline" style="display:block;margin:4px 0 0">Your mentor marks the answer against the rubric and writes back. The reply appears here and in your letters.</span></span></div>
  </div>`;
}
function examAnswered(cur, qq) { return qq.type === "order" ? !!cur.order[qq.id] : cur.ans[qq.id] !== undefined; }
function renderPaper(cur) {
  const n = cur.qs.length, pos = Math.min(cur.pos || 0, n + 1);
  const dots = cur.qs.map((qq,i) => `<button type="button" data-qgo="${i}" data-qid="${qq.id}" class="${i === pos ? "cur" : ""} ${examAnswered(cur, qq) ? "ans" : ""}" aria-label="Question ${i+1}${examAnswered(cur, qq) ? ", answered" : ""}">${i+1}</button>`).join("")
    + `<button type="button" data-qgo="${n}" class="${pos === n ? "cur" : ""} ${WORDS(cur.written) >= MINW ? "ans" : ""}" aria-label="Written answer">W</button><button type="button" data-qgo="${n+1}" class="${pos === n+1 ? "cur" : ""}" aria-label="Review and submit">✓</button>`;
  let body;
  if (pos < n) {
    const qq = cur.qs[pos]; let inner;
    if (qq.type === "order") { const ord = cur.order[qq.id] || qq.options.map((_, k) => k);
      inner = `<p class="hintline">Use the arrows to reorder. Earliest at the top.</p><ol class="order" data-order="${qq.id}">${ord.map((oi,k) => `<li><span class="l">${k+1}</span><span>${qq.options[oi]}</span><span class="mv"><button type="button" data-mv="${qq.id}:${k}:-1" aria-label="Move “${esc(qq.options[oi])}” up" ${k === 0 ? "disabled" : ""}>↑</button><button type="button" data-mv="${qq.id}:${k}:1" aria-label="Move “${esc(qq.options[oi])}” down" ${k === ord.length - 1 ? "disabled" : ""}>↓</button></span></li>`).join("")}</ol>`; }
    else inner = `${qq.src ? `<p class="qsrc" lang="de">${qq.src}</p>` : ""}<div class="opts" role="radiogroup" aria-label="Answers">${qq.options.map((o,k) => `<label><input type="radio" name="${qq.id}" value="${k}" ${cur.ans[qq.id] === k ? "checked" : ""}><span class="l">${LET[k]}</span><span>${o}</span></label>`).join("")}</div>`;
    body = `<div class="exq"><p class="kicker">Question ${pos+1} of ${n} · ${qq.kind}</p><h3 class="qq">${qq.q}</h3>${inner}</div>`;
  } else if (pos === n) {
    body = `<div class="exq"><p class="kicker">Written answer · read by your mentor</p><h3 class="qq">${WRITTEN.q}</h3><label for="wr" class="sr">Your written answer</label><textarea id="wr" style="min-height:220px">${esc(cur.written)}</textarea><span class="saved" id="wrCount"></span><p class="hintline" style="margin-top:10px">At least ${MINW} words; aim for 150 to 250. It goes to your mentor when you submit the paper. If you are not ready, you can submit the paper now and send this afterwards, but the lesson is complete only once it is sent.</p><details class="beyond" style="margin-top:6px"><summary>How your mentor will mark it</summary>${rubricHTML()}</details></div>`;
  } else {
    const un = cur.qs.filter(q => !examAnswered(cur, q)).length;
    body = `<div class="exq"><p class="kicker">Review</p><h3 class="qq">${un ? `${un} question${un > 1 ? "s" : ""} still open` : "Everything answered"}</h3><p class="hintline">Tap a number to revisit it. Feedback comes after you submit.</p><div class="revgrid">${cur.qs.map((q,i) => `<button type="button" data-qgo="${i}" class="${examAnswered(cur, q) ? "ans" : "no"}">${i+1}</button>`).join("")}<button type="button" data-qgo="${n}" class="${WORDS(cur.written) >= MINW ? "ans" : "no"}">W</button></div><button class="btn brass big" type="submit">Submit the paper</button></div>`;
  }
  const nav = `<div class="exnav">${pos > 0 ? `<button type="button" class="btn ghost" data-qnav="-1">← Back</button>` : `<button type="button" class="linkbtn aside" id="examAbandon">Set this paper aside</button>`}${pos < n+1 ? `<button type="button" class="btn" data-qnav="1">${pos === n ? "Review" : "Next"} →</button>` : ""}</div>`;
  $("#exam").innerHTML = `<form id="paper" novalidate><div class="exprog"><div class="exbar"><i style="width:${Math.round(pos/(n+1)*100)}%"></i></div><div class="exdots" role="group" aria-label="Questions">${dots}</div></div>${body}${nav}</form>`;
  wordCount();
}
function examGo(i) {
  const cur = S().exam.current; if (!cur) return;
  cur.pos = Math.max(0, Math.min(cur.qs.length + 1, i)); renderPaper(cur);
  const top = $("#exam").getBoundingClientRect().top; if (top < 60) window.scrollBy({top: top - 80});
  ($("#exam .exq input:checked") || $("#exam .exq input") || $("#exam .exq textarea") || $("#exam [data-qnav='1']"))?.focus({preventScroll:true});
}
function wordCount() { const n = WORDS($("#wr")?.value); if ($("#wrCount")) $("#wrCount").textContent = `${n} words${n < MINW ? ` · ${MINW - n} more to send` : " · ready to send"}`; }
let examSaveT = null;
function saveExamSoon() {
  clearTimeout(examSaveT);
  examSaveT = setTimeout(() => { const c = S().exam.current; if (!c) return;
    api("/api/anw/exam", {action:"save", lessonId:ctx.lessonId, attemptId:c.attemptId, answers:c.ans, order:c.order, written:c.written}).catch(() => toast("Your answers could not be saved. Check your connection.")); }, 800);
}
async function startExam() {
  try {
    const r = await api("/api/anw/exam", {action:"start", lessonId:ctx.lessonId});
    S().exam.current = {attemptId:r.attemptId, qs:r.paper, ans:r.answers || {}, order:r.order || {}, written:r.written || S().reflect.written || "", pos:0};
    S().exam.view = null; syncFocus(); renderExam(); window.scrollTo({top:0});
  } catch (e) { toast(e.message); }
}
async function abandonExam() {
  if (!confirm("Set this paper aside? It will not be submitted or scored, and a new paper will be drawn next time.")) return;
  const c = S().exam.current; clearTimeout(examSaveT);
  try { await api("/api/anw/exam", {action:"abandon", lessonId:ctx.lessonId, attemptId:c.attemptId}); } catch {}
  S().exam.current = null; syncFocus(); renderExam();
}
async function submitPaper() {
  const s = S(), cur = s.exam.current;
  const unanswered = cur.qs.filter(q => q.type !== "order" && cur.ans[q.id] === undefined).length;
  if (unanswered && !confirm(`${unanswered} question${unanswered > 1 ? "s are" : " is"} unanswered. Submit anyway?`)) return;
  clearTimeout(examSaveT);
  try {
    const r = await api("/api/anw/exam", {action:"submit", lessonId:ctx.lessonId, attemptId:cur.attemptId, answers:cur.ans, order:cur.order, written:cur.written});
    s.reflect.written = cur.written;
    s.exam.attempts.push({submitted:true, score:r.score, total:r.total, results:r.results, at:r.at, written:cur.written});
    s.exam.current = null; s.exam.view = "result"; s.standing = r.standing;
    if (r.writtenSent) s.written = {at:Date.now(), words:WORDS(cur.written)};
    Store.save(); refresh(); syncFocus(); renderExam(); window.scrollTo({top:0}); $("#main").focus({preventScroll:true});
    onCompletion(r);
  } catch (e) { toast(e.message); }
}
async function sendWritten() {
  const v = $("#wr2").value;
  if (WORDS(v) < MINW) return toast(`At least ${MINW} words, please`);
  try {
    const r = await api("/api/anw/written", {lessonId:ctx.lessonId, text:v});
    S().written = {at:r.at, words:r.words}; S().reflect.written = v; S().standing = {...S().standing, writtenSent:true};
    Store.save(); refresh(); renderExam(); toast("Sent to your mentor");
    onCompletion(r);
  } catch (e) { toast(e.message); }
}
function renderResult(a) {
  const n = a.total, passed = a.score >= PASS, wrong = n - a.score, f = S().exam.rvf || "all";
  const C = 2 * Math.PI * 52;
  const ring = `<svg class="ring" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#e4d8bd" stroke-width="8"/><circle cx="60" cy="60" r="52" fill="none" stroke="${passed ? "#3d6646" : "#8f6f33"}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C * a.score / n).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/><text x="60" y="70" text-anchor="middle">${a.score}/${n}</text></svg>`;
  let h = `<div class="exresult">${ring}<div><p class="kicker" style="color:${passed ? "var(--ok)" : "var(--brass)"}">${passed ? "Passed" : "Not yet passed"}</p><h3>${passed ? (wrong ? "You've met the standard." : "A clean paper.") : `${PASS} of ${n} needed to pass.`}</h3>
    <p style="color:var(--ink2);margin:0 0 16px">${passed ? (wrong ? `Look over the ${wrong} you missed below; each explanation is short.` : "The explanations below are still worth a glance.") : "Open the ones you missed below, reread those parts of the lecture, then take a fresh paper."}</p>
    <div class="row" style="margin:0"><button class="btn" id="examStart">New paper</button><button class="btn ghost" id="examBack">Done</button></div></div></div>
  ${standingHTML()}
  <div class="seg" style="margin-top:26px" role="group" aria-label="Show">${[["all","All answers"],["no",`Mistakes (${wrong})`]].map(([k,l]) => `<button data-rvf="${k}" aria-selected="${f === k}">${l}</button>`).join("")}</div><div class="rvlist">`;
  h += (a.results || []).map((r, i) => { if (f === "no" && r.ok) return "";
    return `<details class="rv ${r.ok ? "ok" : "no"}" ${r.ok ? "" : "open"}><summary><span class="mk" aria-label="${r.ok ? "correct" : "incorrect"}">${r.ok ? "✓" : "✕"}</span><span>${r.q}</span><span class="rk">Q${i+1}</span></summary><div class="rb">${r.src ? `<p class="qsrc" lang="de">${r.src}</p>` : ""}${r.ok ? `<div class="ca"><span>Your answer</span><span>${r.your}</span></div>` : `<div class="ya"><span>Your answer</span><span>${r.your}</span></div><div class="ca"><span>Correct</span><span>${r.correct}</span></div>`}<div class="why ${r.ok ? "ok" : "no"}">${r.why}</div></div></details>`; }).join("");
  if (f === "all") h += `<details class="rv"><summary><span class="mk" style="background:var(--brass)">¶</span><span>Your written answer, for your mentor</span><span class="rk">W</span></summary><div class="rb"><div class="nbitem">${a.written ? esc(a.written).replace(/\n/g,"<br>") : '<span class="empty">No answer written.</span>'}</div><p style="font-size:16px">Your mentor marks this against four criteria and writes back. Until then, check your own answer against them:</p>${rubricHTML()}</div></details>`;
  return h + "</div>";
}
