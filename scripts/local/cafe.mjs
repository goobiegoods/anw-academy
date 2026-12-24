/**
 * The Café, checked against the local app and database.
 * Run after `npm run local:seed` with `npm run local` running:
 *   node scripts/local/cafe.mjs
 * Local only.
 */
import fs from "node:fs";
import assert from "node:assert/strict";
import pg from "pg";

const BASE = "http://localhost:3000", AUTH = "http://127.0.0.1:54330";
const db = new pg.Pool({ connectionString: "postgresql://postgres:postgres@127.0.0.1:54329/postgres", max: 2 });
const q = async (sql, args = []) => (await db.query(sql, args)).rows;
const accounts = Object.fromEntries(fs.readFileSync(".local/ACCOUNTS.md", "utf8").split("\n").filter((l) => l.startsWith("| ") && l.includes("@")).map((l) => l.split("|").map((x) => x.trim())).map(([, , e, p]) => [e, p]));
const jar = (s) => `sb-127-auth-token=base64-${Buffer.from(JSON.stringify(s)).toString("base64url")}`;
async function signIn(email) {
  const r = await fetch(`${AUTH}/auth/v1/token?grant_type=password`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password: accounts[email] }) });
  assert.equal(r.ok, true, `sign-in ${email}`);
  return jar(await r.json());
}
const get = async (path, cookie) => { const r = await fetch(BASE + path, { headers: cookie ? { cookie } : {}, redirect: "manual" }); return { status: r.status, text: (await r.text()).replace(/<!-- -->/g, ""), location: r.headers.get("location") }; };
let failed = 0;
const ok = async (name, fn) => { try { await fn(); console.log(`PASS ${name}`); } catch (e) { failed++; console.log(`FAIL ${name}\n     ${String(e.message).slice(0, 400)}`); } };

const home = await get("/cafe");
const slugs = [...new Set([...home.text.matchAll(/href="\/cafe\/([a-z0-9-]+)"/g)].map((m) => m[1]).filter((s) => !["pantry", "blend"].includes(s)))];

await ok("the Café opens, with its counter, eight rungs and every cup", async () => {
  assert.equal(home.status, 200);
  assert.ok(home.text.includes("The ladder of extraction"));
  assert.equal((home.text.match(/class="cafe-rung"/g) || []).length, 8);
  assert.ok((home.text.match(/class="cafe-jar"/g) || []).length >= 30, "jars on the shelves");
  assert.ok(slugs.length >= 30, `cups linked: ${slugs.length}`);
});

await ok("every cup's recipe card opens with method, safety, lessons and garden", async () => {
  for (const s of slugs) {
    const r = await get(`/cafe/${s}`);
    assert.equal(r.status, 200, s);
    for (const needle of ["Why this cup", "Method", "Before you make it", "Pregnancy and nursing", "Children", "Medicines", "Where it&#x27;s taught", "Where it grows", "Your tasting note"]) assert.ok(r.text.includes(needle), `${s}: ${needle}`);
    assert.ok(!/undefined|\[object Object\]|NaN/.test(r.text.replace(/<script[\s\S]*?<\/script>/g, "")), `${s}: stray value`);
    assert.ok(!/doctor|pharmacist|pediatrician|clinician|prescriber|detox|cleanse/i.test(r.text.replace(/<script[\s\S]*?<\/script>/g, "")), `${s}: banned word`);
  }
});

await ok("the pantry and the blending table open", async () => {
  const p = await get("/cafe/pantry");
  assert.equal(p.status, 200);
  assert.ok((p.text.match(/class="cafe-herb"/g) || []).length >= 30);
  const b = await get("/cafe/blend");
  assert.equal(b.status, 200);
  assert.ok(b.text.includes("Take down up to 4 jars"));
});

const formFields = (form) => {
  const fd = new FormData();
  for (const m of form.matchAll(/<input[^>]*type="hidden"[^>]*>/g)) {
    const name = m[0].match(/name="([^"]+)"/)?.[1]; const value = m[0].match(/value="([^"]*)"/)?.[1] ?? "";
    if (name) fd.append(name, value.replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
  }
  return fd;
};

await ok("Admin › The Café saves Orel's measures; a cup shows them and a time gives brewing a timer", async () => {
  await q(`DELETE FROM "SiteCopy" WHERE key LIKE 'cafe.m.%'`);
  const admin = await signIn("orelfitch@gmail.com");
  const page = await get("/admin/cafe", admin);
  assert.equal(page.status, 200, `admin status ${page.status} ${page.location}`);
  assert.ok(page.text.includes("Written so far"));
  const form = page.text.match(/<form[^>]*id="ginger-simmered"[\s\S]*?<\/form>/)?.[0];
  assert.ok(form, "cup form");
  const fd = formFields(form);
  fd.append("m:cafe.m.ginger-simmered.simmering-time-for-ginger", "15 minutes");
  fd.append("m:cafe.m.ginger-simmered.water-per-cup", "one mug");
  const r = await fetch(BASE + "/admin/cafe", { method: "POST", body: fd, headers: { cookie: admin, origin: BASE }, redirect: "manual" });
  assert.ok([200, 303].includes(r.status), `post ${r.status}`);
  const rows = await q(`SELECT value FROM "SiteCopy" WHERE key = 'cafe.m.ginger-simmered.simmering-time-for-ginger'`);
  assert.equal(rows[0]?.value, "15 minutes");
  const after = await get("/cafe/ginger-simmered");
  assert.ok(after.text.includes('class="cafe-measure">15 minutes'), "filled measure shows");
  assert.ok(after.text.includes("one mug"));
  assert.ok(/\\?"minutes\\?":15/.test(after.text), "timer minutes passed to brewing mode");
  const student = await get("/admin/cafe", await signIn("ruth@anw.local"));
  assert.notEqual(student.status, 200, "students can't open it");
  await q(`DELETE FROM "SiteCopy" WHERE key LIKE 'cafe.m.%'`);
});

await ok("a Café lesson link opens the lesson for a student", async () => {
  const cookie = await signIn("tomas@anw.local");
  const r = await get("/cafe/lesson/materia-medica-i-the-foundational-herbs/5", cookie);
  assert.ok([302, 307, 308].includes(r.status), `status ${r.status}`);
  assert.match(r.location || "", /\/dashboard\/courses\/materia-medica-i-the-foundational-herbs\/lessons\/[0-9a-f-]+$/);
  const bad = await get("/cafe/lesson/..%2Fadmin/1", cookie);
  assert.ok((bad.location || "").endsWith("/cafe"), "odd slugs go back to the Café");
});

await ok("students see the Café in their Study menu", async () => {
  const r = await get("/dashboard", await signIn("tomas@anw.local"));
  assert.equal(r.status, 200);
  assert.ok(r.text.includes('href="/cafe"'));
});

await ok("the Café switch in Admin › Switches turns it off and on", async () => {
  const admin = await signIn("orelfitch@gmail.com");
  const flip = async (on) => {
    const page = await get("/admin/switches", admin);
    const form = [...page.text.matchAll(/<form[\s\S]*?<\/form>/g)].map((m) => m[0]).find((f) => /name="key"[^>]*value="cafe"|value="cafe"[^>]*name="key"/.test(f));
    assert.ok(form, "switch form");
    const fd = formFields(form);
    if (on) fd.append("enabled", "on");
    fd.append("rolloutPercent", "100");
    const r = await fetch(BASE + "/admin/switches", { method: "POST", body: fd, headers: { cookie: admin, origin: BASE }, redirect: "manual" });
    assert.ok([200, 303].includes(r.status), `post ${r.status}`);
  };
  await flip(false);
  const off = await get("/cafe");
  await flip(true);
  const on = await get("/cafe");
  assert.equal(off.status, 404, "off");
  assert.equal(on.status, 200, "on again");
});

await db.end();
console.log(failed ? `\n${failed} failed` : "\nAll Café checks passed.");
process.exit(failed ? 1 : 0);
