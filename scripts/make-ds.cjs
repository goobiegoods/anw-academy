const fs = require("fs");
const [anwCss, sceneCss, out] = process.argv.slice(2);
let a = fs.readFileSync(anwCss, "utf8").replace(/\r\n/g, "\n");
let s = fs.readFileSync(sceneCss, "utf8").replace(/\r\n/g, "\n");

// Drop the review chrome (never ships).
a = a.slice(0, a.indexOf("/* ---------- Review chrome"));

// Scope element-level rules to .ds-root so admin and older screens are untouched.
const scoped = [
  ["*, *::before, *::after { box-sizing: border-box; }\n", ""],
  ["html { -webkit-text-size-adjust: 100%; }\n", ""],
  ["body {", ".ds-root {"],
  ["img, svg { display: block; max-width: 100%; }", ".ds-root img, .ds-root svg { display: block; max-width: 100%; }"],
  ["a { color: var(--gold-light);", ".ds-root a { color: var(--gold-light);"],
  ["a:hover { color: #fff1c6; }", ".ds-root a:hover { color: #fff1c6; }"],
  [":focus-visible { outline: 2px solid var(--gold-light); outline-offset: 3px; }", ".ds-root :focus-visible { outline: 2px solid var(--gold-light); outline-offset: 3px; }"],
  ["button { font: inherit; color: inherit; }", ".ds-root button { font: inherit; color: inherit; }"],
  ["::selection {", ".ds-root ::selection {"],
  ["h1, h2, h3, h4 {", ".ds-root :is(h1, h2, h3, h4) {"],
  ["p { margin: 0 0 1em; }", ".ds-root p { margin: 0 0 1em; }"],
];
for (const [from, to] of scoped) {
  if (!a.includes(from)) throw new Error("missing " + from);
  a = a.replace(from, to);
}
// :root token block -> keep at :root
// Scene lighting: apply wherever data-tod is set (html, or a single scene).
s = s.replace(/\.scene\[data-tod="(\w+)"\]/g, '[data-tod="$1"]');

const header = `/* Generated from design/vision/anw.css + scene.css (Stage 1 vision).
   Design-system tokens and components. Element rules are scoped to .ds-root.
   Edit the vision files and regenerate with scripts/make-ds.cjs, or edit here. */\n`;
fs.writeFileSync(out, header + a + "\n" + s);
console.log("wrote", out);
