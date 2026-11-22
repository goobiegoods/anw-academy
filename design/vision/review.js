/* Design-review chrome. Lets Orel see each screen at every time of day and
   reveal where the hinges plug in. This file never ships to the app. */
(function () {
  const pages = [
    ["index.html", "Home"], ["study.html", "Study"], ["lesson.html", "Lesson"],
    ["reading-room.html", "Reading Room"], ["campus.html", "Campus"],
  ];
  const here = location.pathname.split("/").pop() || "index.html";
  const tods = ["auto", "dawn", "day", "dusk", "night"];
  const bar = document.createElement("div");
  bar.className = "review";
  bar.setAttribute("role", "toolbar");
  bar.setAttribute("aria-label", "Design review controls (preview only)");
  const current = (() => { try { return sessionStorage.getItem("anw-tod") || "auto"; } catch (e) { return "auto"; } })();
  bar.innerHTML =
    `<b>VISION</b>` +
    pages.map(([href, name]) => `<a href="${href}" style="color:${href === here ? "#f0d58c" : "inherit"};text-decoration:none;padding:6px 7px">${name}</a>`).join("") +
    `<span class="sep"></span><span class="lbl">LIGHT</span>` +
    tods.map((t) => `<button type="button" data-tod="${t}" aria-pressed="${t === current}">${t}</button>`).join("") +
    `<span class="sep"></span><button type="button" data-hinges aria-pressed="false">Show hinges</button>`;
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(bar));
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tod) {
      bar.querySelectorAll("[data-tod]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const t = b.dataset.tod;
      if (t === "auto") { try { sessionStorage.removeItem("anw-tod"); } catch (e) {} window.ANW && ANW.setTodAll(ANW.timeOfDay()); }
      else window.ANW && ANW.setTodAll(t);
    }
    if (b.hasAttribute("data-hinges")) {
      const on = document.body.classList.toggle("show-hinges");
      b.setAttribute("aria-pressed", String(on));
    }
  });
})();
