/**
 * Local link crawler: signs in as each test account (via the local auth
 * stand-in), follows every same-site link from that person's start pages,
 * and reports pages that fail. Local only.
 *
 *   node scripts/local/crawl.mjs [who ...]      who = visitor admin mentor student practitioner graduate newcomer
 */
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.CRAWL_BASE || "http://localhost:3000";
const AUTH = "http://127.0.0.1:54330";
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(BASE)) throw new Error("The crawler only runs against a local server.");
const accounts = Object.fromEntries(
  fs.readFileSync(path.resolve(".local/ACCOUNTS.md"), "utf8").split("\n").filter((l) => l.startsWith("| ") && l.includes("@")).map((l) => l.split("|").map((x) => x.trim())).map(([, who, email, pw]) => [email, pw]),
);
const PEOPLE = {
  visitor: { email: null, start: ["/", "/schools", "/garden", "/verify", "/admissions", "/first-letter", "/login", "/register"] },
  admin: { email: "orelfitch@gmail.com", start: ["/admin"] },
  mentor: { email: "helen.mentor@anw.local", start: ["/mentor"] },
  student: { email: "ruth@anw.local", start: ["/dashboard"] },
  graduate: { email: "joan@anw.local", start: ["/dashboard", "/dashboard/certifications"] },
  newcomer: { email: "sam@anw.local", start: ["/dashboard"] },
  practitioner: { email: "leah@anw.local", start: ["/practitioner"] },
};

async function cookieFor(email) {
  if (!email) return "";
  const r = await fetch(`${AUTH}/auth/v1/token?grant_type=password`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: accounts[email] }) });
  if (!r.ok) throw new Error(`Sign-in failed for ${email}: ${r.status}`);
  const session = await r.json();
  return `sb-127-auth-token=base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`;
}

const SKIP = [/^\/api\//, /\/credential\.json$/, /^\/_next\//, /signout|logout/i, /\.(pdf|png|jpg|svg|ico)$/];
async function crawl(who) {
  const { email, start } = PEOPLE[who];
  const cookie = await cookieFor(email);
  const seen = new Set(), queue = [...start], problems = [];
  let count = 0;
  while (queue.length && count < Number(process.env.CRAWL_MAX || 400)) {
    const p = queue.shift();
    if (seen.has(p)) continue;
    seen.add(p);
    if (SKIP.some((re) => re.test(p))) continue;
    count++;
    let r, text = "";
    try {
      r = await fetch(BASE + p, { headers: cookie ? { cookie } : {}, redirect: "manual" });
      text = r.headers.get("content-type")?.includes("text/html") ? await r.text() : "";
    } catch (e) { problems.push(`${p} → fetch failed: ${e.message}`); continue; }
    if (r.status >= 300 && r.status < 400) {
      const loc = r.headers.get("location") || "";
      const u = new URL(loc, BASE);
      if (u.origin === BASE && !seen.has(u.pathname + u.search)) queue.push(u.pathname + u.search);
      continue;
    }
    if (r.status >= 400 && !(r.status === 404 && /notFound-expected/.test(p))) problems.push(`${p} → ${r.status}`);
    if (/Internal Server Error|Application error|Unhandled Runtime Error/.test(text)) problems.push(`${p} → error text in page`);
    for (const m of text.matchAll(/href="([^"#]*)(#[^"]*)?"/g)) {
      let h = m[1].replace(/&amp;/g, "&");
      if (!h || h.startsWith("mailto:") || h.startsWith("tel:")) continue;
      try { const u = new URL(h, BASE + p); if (u.origin !== BASE) continue; h = u.pathname + u.search; } catch { continue; }
      if (!seen.has(h) && !h.includes("?saved=") && !h.includes("error=")) queue.push(h);
    }
  }
  return { who, pages: count, problems };
}

const whos = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PEOPLE);
let bad = 0;
for (const who of whos) {
  const res = await crawl(who);
  bad += res.problems.length;
  console.log(`\n${who}: ${res.pages} pages, ${res.problems.length} problems`);
  for (const p of res.problems) console.log("  " + p);
}
process.exit(bad ? 1 : 0);
