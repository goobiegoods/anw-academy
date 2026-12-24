/**
 * Arrival, enhanced. Plain browser JavaScript, no framework, so the same code
 * runs in the app (via ArrivalEnhance) and in a static preview.
 * Everything here is progressive: without it, every step still works as a
 * normal form and the letter reads as one page.
 *
 *  - [data-pager]: on phones, the letter is set as pages you turn (swipe,
 *    arrows or the dots), like an open letter, instead of one long scroll.
 *  - [data-quiz]: on phones, one question at a time; choosing an answer turns
 *    to the next question by itself.
 *  - [data-pace]: the pace slider says what each pace means as you move it.
 */
export function enhanceArrival(root) {
  const doc = root.ownerDocument || document;
  const win = doc.defaultView || window;
  const phone = () => win.matchMedia("(max-width: 720px)").matches;
  const cleanups = [];
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); cleanups.push(() => el.removeEventListener(ev, fn, opt)); };

  const store = (() => { try { return win.sessionStorage; } catch { return null; } })();
  const still = win.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- the gate opens once per visit ---------- */
  root.querySelectorAll(".gate").forEach((g) => {
    if (still || (store && store.getItem("anw-gate"))) g.remove();
    else if (store) store.setItem("anw-gate", "1");
  });

  /* ---------- the sealed envelope: break the seal to open the first letter ---------- */
  root.querySelectorAll("[data-envelope]").forEach((sec) => {
    const stage = sec.querySelector(".env-stage");
    const seal = sec.querySelector(".env-seal");
    if (!stage || !seal || still || (store && store.getItem("anw-letter-opened"))) return;
    stage.hidden = false;
    sec.classList.add("sealed");
    on(seal, "click", () => {
      if (sec.classList.contains("opening")) return;
      sec.classList.add("opening");
      if (store) store.setItem("anw-letter-opened", "1");
      win.setTimeout(() => {
        sec.classList.remove("sealed", "opening");
        stage.hidden = true;
        sec.classList.add("opened");
        sec.dispatchEvent(new CustomEvent("arrival:opened", { bubbles: true }));
        const h = sec.querySelector("h1, [data-pager-mount] h1");
        if (h && h.focus) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
        sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 1900);
    });
    cleanups.push(() => { sec.classList.remove("sealed", "opening"); stage.hidden = true; });
  });

  /* ---------- the pace slider ---------- */
  root.querySelectorAll("[data-pace]").forEach((wrap) => {
    const input = wrap.querySelector("input[type=range]");
    const out = wrap.querySelector("[data-pace-out]");
    let info = [];
    try { info = JSON.parse(wrap.getAttribute("data-pace") || "[]"); } catch {}
    if (!input || !out || !info.length) return;
    const paint = () => {
      const i = Math.max(0, Math.min(info.length - 1, Number(input.value) - 1));
      const d = info[i];
      out.innerHTML = "";
      const b = doc.createElement("b"); b.textContent = d.label;
      const s = doc.createElement("span"); s.textContent = `${d.hours} · your diploma by ${d.diploma}`;
      out.append(b, s);
      input.style.setProperty("--fill", `${(i / (info.length - 1)) * 100}%`);
      wrap.setAttribute("data-level", String(i + 1));
    };
    on(input, "input", paint);
    paint();
  });

  /* ---------- one question at a time (phones) ---------- */
  root.querySelectorAll("[data-quiz]").forEach((quiz) => {
    const qs = Array.from(quiz.querySelectorAll("[data-q]"));
    const submit = quiz.querySelector("[data-quiz-submit]");
    if (qs.length < 2) return;
    let at = 0, timer = 0;
    const counter = doc.createElement("p");
    counter.className = "quiz-count";
    counter.setAttribute("aria-live", "polite");
    const nav = doc.createElement("div");
    nav.className = "quiz-nav";
    const back = doc.createElement("button"); back.type = "button"; back.className = "btn btn--ghost"; back.textContent = "Back";
    const next = doc.createElement("button"); next.type = "button"; next.className = "btn btn--gold"; next.textContent = "Next";
    nav.append(back, next);
    const answered = (q) => !!q.querySelector("input[type=radio]:checked") || !!q.querySelector("input[type=range]");
    const show = (i, dir) => {
      at = Math.max(0, Math.min(qs.length - 1, i));
      const live = phone();
      quiz.classList.toggle("quiz-on", live);
      qs.forEach((q, k) => {
        q.hidden = live && k !== at;
        q.classList.remove("q-in-left", "q-in-right");
        if (live && k === at && dir) { void q.offsetWidth; q.classList.add(dir > 0 ? "q-in-right" : "q-in-left"); }
      });
      counter.textContent = `Question ${at + 1} of ${qs.length}`;
      counter.hidden = !live;
      nav.hidden = !live;
      back.style.visibility = at === 0 ? "hidden" : "visible";
      const last = at === qs.length - 1;
      next.hidden = last;
      next.disabled = !answered(qs[at]);
      if (submit) submit.parentElement.hidden = live && !last;
    };
    qs[0].before(counter);
    (submit ? submit.parentElement : quiz).before(nav);
    on(back, "click", () => show(at - 1, -1));
    on(next, "click", () => show(at + 1, 1));
    qs.forEach((q, k) => on(q, "change", (e) => {
      if (!phone()) return;
      next.disabled = !answered(q);
      if (e.target && e.target.type === "radio" && k < qs.length - 1) {
        win.clearTimeout(timer);
        timer = win.setTimeout(() => show(k + 1, 1), 420);
      }
      if (k === qs.length - 1 && submit) submit.parentElement.hidden = false;
    }));
    show(0, 0);
    const mq = win.matchMedia("(max-width: 720px)");
    const re = () => show(at, 0);
    mq.addEventListener("change", re);
    cleanups.push(() => mq.removeEventListener("change", re), () => { counter.remove(); nav.remove(); qs.forEach((q) => { q.hidden = false; }); quiz.classList.remove("quiz-on"); if (submit) submit.parentElement.hidden = false; });
  });

  /* ---------- the letter, as pages to turn (phones) ---------- */
  root.querySelectorAll("[data-pager]").forEach((paper) => {
    const source = paper.querySelector("[data-pager-source]");
    const mount = paper.querySelector("[data-pager-mount]");
    if (!source || !mount) return;
    const blocks = () => {
      const out = [];
      Array.from(source.children).forEach((el) => {
        if (el.classList.contains("body")) out.push(...Array.from(el.children));
        else out.push(el);
      });
      return out;
    };
    let pages = [], at = 0;
    const build = () => {
      mount.innerHTML = "";
      if (!phone()) { source.hidden = false; mount.hidden = true; paper.classList.remove("paged"); return; }
      paper.classList.add("paged");
      source.hidden = true;
      mount.hidden = false;
      const track = doc.createElement("div");
      track.className = "op-track";
      track.setAttribute("tabindex", "0");
      track.setAttribute("aria-label", "The letter. Swipe or use the arrows to turn the page.");
      mount.append(track);
      const newPage = () => { const p = doc.createElement("div"); p.className = "op-page letter"; const b = doc.createElement("div"); b.className = "body"; p.append(b); track.append(p); return b; };
      let body = newPage();
      for (const el of blocks()) {
        const c = el.cloneNode(true);
        body.append(c);
        const page = body.parentElement;
        if (page.scrollHeight > page.clientHeight + 2 && body.children.length > 1) {
          c.remove();
          body = newPage();
          body.append(c);
        }
      }
      pages = Array.from(track.children);
      pages.forEach((p, i) => {
        p.setAttribute("role", "group");
        p.setAttribute("aria-roledescription", "page");
        p.setAttribute("aria-label", `Page ${i + 1} of ${pages.length}`);
        const n = doc.createElement("span"); n.className = "op-num"; n.textContent = `${i + 1} / ${pages.length}`; p.append(n);
      });
      const bar = doc.createElement("div");
      bar.className = "op-bar";
      const prev = doc.createElement("button"); prev.type = "button"; prev.className = "op-btn"; prev.setAttribute("aria-label", "Previous page"); prev.textContent = "‹";
      const nextB = doc.createElement("button"); nextB.type = "button"; nextB.className = "op-btn"; nextB.setAttribute("aria-label", "Next page"); nextB.textContent = "›";
      const dots = doc.createElement("div"); dots.className = "op-dots";
      pages.forEach((_, i) => { const d = doc.createElement("button"); d.type = "button"; d.setAttribute("aria-label", `Page ${i + 1}`); on(d, "click", () => go(i)); dots.append(d); });
      const hint = doc.createElement("p"); hint.className = "op-hint"; hint.textContent = "Swipe to turn the page";
      bar.append(prev, dots, nextB);
      mount.append(bar, hint);
      const paint = () => {
        Array.from(dots.children).forEach((d, i) => d.setAttribute("aria-current", i === at ? "true" : "false"));
        prev.disabled = at === 0;
        nextB.disabled = at === pages.length - 1;
        if (at > 0) hint.hidden = true;
      };
      const go = (i) => { at = Math.max(0, Math.min(pages.length - 1, i)); track.scrollTo({ left: pages[at].offsetLeft - track.offsetLeft, behavior: "smooth" }); paint(); };
      on(prev, "click", () => go(at - 1));
      on(nextB, "click", () => go(at + 1));
      on(track, "keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); } });
      let t = 0;
      on(track, "scroll", () => { win.clearTimeout(t); t = win.setTimeout(() => { const w = track.clientWidth || 1; at = Math.round(track.scrollLeft / w); paint(); }, 60); }, { passive: true });
      paint();
    };
    /* Measure only when the letter can be seen (it waits behind the envelope). */
    const visible = () => paper.offsetParent !== null || paper.getClientRects().length > 0;
    if (visible()) build();
    on(root, "arrival:opened", () => build());
    let w = win.innerWidth, rt = 0;
    on(win, "resize", () => { if (Math.abs(win.innerWidth - w) < 40) return; w = win.innerWidth; win.clearTimeout(rt); rt = win.setTimeout(build, 200); });
    cleanups.push(() => { mount.innerHTML = ""; mount.hidden = true; source.hidden = false; paper.classList.remove("paged"); });
  });

  return () => cleanups.forEach((f) => f());
}
