/**
 * Lesson prose is written by faculty in the Office as HTML with light tokens:
 *   [[D:2]]        evidence mark (D R T I C) opening reference 2
 *   {{key|label}}  vocabulary term
 *   «key|text»     annotated phrase in an original-language text
 * renderLessonHtml expands the tokens and passes the result through an
 * allowlist sanitiser before it reaches the page.
 */

const TAGS = new Set(["p", "i", "b", "em", "strong", "br", "blockquote", "cite", "ul", "ol", "li", "div", "span", "h2", "h3", "h4", "dl", "dt", "dd",
  "table", "thead", "tbody", "tr", "th", "td", "figure", "figcaption", "img", "a", "label", "textarea", "button", "small", "sup", "sub", "svg", "path", "kbd"]);
const ATTRS = new Set(["class", "id", "role", "tabindex", "hidden", "lang", "for", "placeholder", "type", "alt", "width", "height", "loading", "title",
  "href", "target", "rel", "src", "style", "viewbox", "d", "fill", "stroke", "stroke-width", "aria-hidden"]);

const MARK = /\[\[([DRTIC]):(\d*)\]\]/g;
const TERM = /\{\{([a-z0-9]+)\|([\s\S]*?)\}\}/g;
const ANN = /«([a-z0-9]+)\|([\s\S]*?)»/g;

export function expandTokens(s: string): string {
  return s
    .replace(MARK, (_, ev, ref) => `<button class="ev" data-ev="${ev}" data-ref="${ref}">${ev}</button>`)
    .replace(TERM, (_, k, label) => `<span class="term" role="button" tabindex="0" data-term="${k}">${label}</span>`)
    .replace(ANN, (_, k, t) => `<span class="ann" role="button" tabindex="0" data-ann="${k}" aria-expanded="false">${t}</span>`);
}

function cleanAttrs(raw: string): string {
  const out: string[] = [];
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) {
    const name = m[1].toLowerCase();
    let val = m[2] ?? "";
    if (val.startsWith('"') || val.startsWith("'")) val = val.slice(1, -1);
    const ok = ATTRS.has(name) || name.startsWith("data-") || name.startsWith("aria-");
    if (!ok || name.startsWith("on")) continue;
    if (name === "href" && !/^(https:\/\/|http:\/\/|#|\/)/i.test(val)) continue;
    if (name === "src" && !/^(https:\/\/|\/)/i.test(val)) continue;
    if (name === "style" && /url\s*\(|expression|javascript:/i.test(val)) continue;
    out.push(m[2] === undefined ? name : `${name}="${val.replace(/"/g, "&quot;")}"`);
  }
  return out.length ? " " + out.join(" ") : "";
}

export function sanitizeHtml(s: string): string {
  return s
    .replace(/<(script|style|iframe|object|embed|template)[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g, (_, close: string, tag: string, attrs: string) => {
      const t = tag.toLowerCase();
      if (!TAGS.has(t)) return "";
      if (close) return `</${t}>`;
      const selfClose = /\/\s*$/.test(attrs);
      return `<${t}${cleanAttrs(attrs.replace(/\/\s*$/, ""))}${selfClose ? " /" : ""}>`;
    });
}

export function renderLessonHtml(s: string): string {
  return sanitizeHtml(expandTokens(s));
}
