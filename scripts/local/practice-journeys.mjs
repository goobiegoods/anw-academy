/**
 * The Practitioner OS, done for real against the local app and database.
 * Run after `npm run local:seed` with `npm run local` running:
 *   node scripts/local/practice-journeys.mjs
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
const get = async (path, cookie) => { const r = await fetch(BASE + path, { headers: cookie ? { cookie } : {}, redirect: "manual" }); return { status: r.status, text: (await r.text()).replace(/<!-- -->/g, "") }; };
const send = async (path, body, cookie, method = "POST") => { const r = await fetch(BASE + path, { method, headers: { "Content-Type": "application/json", origin: BASE, ...(cookie ? { cookie } : {}) }, body: JSON.stringify(body) }); return { status: r.status, json: await r.json().catch(() => ({})) }; };
let failed = 0;
const ok = async (name, fn) => { try { await fn(); console.log(`PASS ${name}`); } catch (e) { failed++; console.log(`FAIL ${name}\n     ${String(e.message).slice(0, 400)}`); } };

const leah = await signIn("leah@anw.local");
let clientId, intakePath, portalPath, protocolId;

await ok("Today: greets Leah and shows the Apprentice's reminders", async () => {
  const r = await get("/practitioner", leah);
  assert.equal(r.status, 200);
  assert.match(r.text, /From the Apprentice/);
  assert.match(r.text, /Ada Okafor&#x27;s intake mentions|Ada Okafor's intake mentions/, "red-flag intake surfaces first");
  assert.match(r.text, /Rosa Lindqvist wrote to you/);
});
await ok("Clients: the five-stage board lists the sample clients", async () => {
  const r = await get("/practitioner/clients", leah);
  assert.equal(r.status, 200);
  for (const s of ["Enquiries", "Booked", "Active care", "Maintenance", "Past clients", "Rosa Lindqvist", "June Park"]) assert.match(r.text, new RegExp(s));
});
await ok("Clients: add a new client as an enquiry", async () => {
  const r = await send("/api/practitioner/clients", { name: "Wren Test", email: "wren@example.test", goals: "Wants help with sleep." }, leah);
  assert.equal(r.status, 201, JSON.stringify(r.json));
  clientId = r.json.id;
  const [c] = await q(`SELECT stage FROM "Client" WHERE id=$1`, [clientId]);
  assert.equal(c.stage, "lead");
});
await ok("Chart: every tab opens and the view is logged", async () => {
  for (const t of ["overview", "intake", "sessions", "protocols", "messages", "activity"]) assert.equal((await get(`/practitioner/clients/${clientId}?tab=${t}`, leah)).status, 200, t);
  const [{ n }] = await q(`SELECT count(*)::int n FROM "PracticeEvent" WHERE "clientId"=$1 AND action LIKE 'Opened the chart%'`, [clientId]);
  assert.ok(n >= 6);
});
await ok("Chart: move the client to Booked", async () => {
  assert.equal((await send(`/api/practitioner/clients/${clientId}`, { stage: "booked" }, leah, "PATCH")).status, 200);
  assert.equal((await send(`/api/practitioner/clients/${clientId}`, { stage: "nonsense" }, leah, "PATCH")).status, 400);
});
await ok("Intake: send the herbal template to the client's portal", async () => {
  const r = await send(`/api/practitioner/clients/${clientId}/intakes`, { form: "template:herbal" }, leah);
  assert.equal(r.status, 201, JSON.stringify(r.json));
  intakePath = r.json.path;
  const p = await send(`/api/practitioner/clients/${clientId}/portal`, {}, leah);
  portalPath = p.json.path;
  const portal = await get(portalPath);
  assert.equal(portal.status, 200);
  assert.match(portal.text, /Please fill in: Herbal consultation intake/);
});
await ok("Apprentice: refuses to read the chart before the client consents", async () => {
  const r = await send("/api/practitioner/apprentice", { kind: "summary", clientId, notes: "Talked about sleep." }, leah);
  assert.equal(r.status, 403);
});
await ok("Client: fills the intake without an account, signs consent, flags are found", async () => {
  const page = await get(intakePath);
  assert.equal(page.status, 200);
  const token = intakePath.split("/").pop();
  const missing = await send(`/api/care/intake/${token}`, { answers: { goals: "Sleep" }, consent: true, signedName: "Wren Test" });
  assert.equal(missing.status, 400, "required answers are enforced");
  const r = await send(`/api/care/intake/${token}`, { answers: { goals: "I can't sleep and sometimes get chest pain at night.", medications: "None", pregnant: "No", sleep: "3" }, consent: true, consentAi: true, consentSms: false, consentEmail: true, signedName: "Wren Test" });
  assert.equal(r.status, 200, JSON.stringify(r.json));
  const [i] = await q(`SELECT status, "redFlags", "consentAi" FROM "IntakeResponse" WHERE token=$1`, [token]);
  assert.equal(i.status, "completed");
  assert.deepEqual(i.redFlags, ["Chest pain"]);
  const [c] = await q(`SELECT "aiConsent", "smsOptIn", "emailOptIn" FROM "Client" WHERE id=$1`, [clientId]);
  assert.deepEqual([c.aiConsent, c.smsOptIn, c.emailOptIn], [true, false, true]);
  assert.equal((await send(`/api/care/intake/${token}`, { answers: {}, consent: true, signedName: "x" })).status, 409, "can't submit twice");
});
await ok("Chart: the red flag shows on the chart", async () => {
  const r = await get(`/practitioner/clients/${clientId}?tab=intake`, leah);
  assert.match(r.text, /Read before the session/);
});
await ok("Session: the Apprentice drafts a summary and the session saves", async () => {
  const d = await send("/api/practitioner/apprentice", { kind: "summary", clientId, notes: "First visit. Talked about her evenings and the shift pattern. Agreed a wind-down hour and a calming tea. Take 2 ml three times a day." }, leah);
  assert.equal(d.status, 200, JSON.stringify(d.json));
  assert.ok(d.json.text.length > 20);
  assert.doesNotMatch(d.json.text, /\b2 ml\b/, "doses are stripped from drafts");
  const s = await send(`/api/practitioner/clients/${clientId}/sessions`, { sessionDate: new Date().toISOString().slice(0, 10), notes: "First visit notes.", summary: d.json.text, followUpDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10) }, leah);
  assert.equal(s.status, 201, JSON.stringify(s.json));
});
await ok("Library: search finds lessons and cautions come from the lessons", async () => {
  const r = await fetch(`${BASE}/api/practitioner/library?q=peppermint%20reflux`, { headers: { cookie: leah } }).then((x) => x.json());
  assert.ok(r.hits.length > 0);
  assert.match(r.hits[0].lessonTitle, /Peppermint/);
  const c = await fetch(`${BASE}/api/practitioner/library?item=peppermint`, { headers: { cookie: leah } }).then((x) => x.json());
  assert.ok(c.cautions.length > 0);
  assert.equal((await get("/practitioner/library?q=chamomile", leah)).status, 200);
});
await ok("Protocol: start, refuse to share without doses, then share", async () => {
  const r = await send(`/api/practitioner/clients/${clientId}/protocols`, { title: "Evening wind-down" }, leah);
  assert.equal(r.status, 201);
  protocolId = r.json.id;
  assert.equal((await get(r.json.path, leah)).status, 200);
  const items = [{ kind: "herb", name: "Chamomile", preparation: "Tea" }, { kind: "lifestyle", name: "Wind-down hour", notes: "Lights low." }];
  const refused = await send(`/api/practitioner/protocols/${protocolId}`, { title: "Evening wind-down", items, share: true }, leah, "PUT");
  assert.equal(refused.status, 400);
  assert.match(refused.json.error, /Set a dose for Chamomile/);
  items[0].dose = "As we agreed in session";
  const shared = await send(`/api/practitioner/protocols/${protocolId}`, { title: "Evening wind-down", intro: "Here's our plan.", items, share: true }, leah, "PUT");
  assert.equal(shared.status, 200, JSON.stringify(shared.json));
  const portal = await get(portalPath);
  assert.match(portal.text, /Evening wind-down/);
  assert.match(portal.text, /As we agreed in session/);
});
await ok("Safety check: reads the client's facts and the library", async () => {
  const r = await send("/api/practitioner/apprentice", { kind: "safety", clientId, names: ["Chamomile", "Peppermint"] }, leah);
  assert.equal(r.status, 200);
  assert.ok(Array.isArray(r.json.cautions));
});
await ok("Messages: practitioner and client talk through the portal", async () => {
  assert.equal((await send(`/api/practitioner/clients/${clientId}/messages`, { body: "How did the first night go?" }, leah)).status, 201);
  const token = portalPath.split("/").pop();
  assert.equal((await send(`/api/care/${token}/messages`, { body: "Slept better, thank you." })).status, 201);
  const chart = await get(`/practitioner/clients/${clientId}?tab=messages`, leah);
  assert.match(chart.text, /Slept better, thank you/);
});
await ok("Portal link: replacing it locks out the old link", async () => {
  const r = await send(`/api/practitioner/clients/${clientId}/portal`, { replace: true }, leah);
  assert.notEqual(r.json.path, portalPath);
  assert.equal((await get(portalPath)).status, 404);
  assert.equal((await get(r.json.path)).status, 200);
});
await ok("Privacy: another practitioner's session can't open this client", async () => {
  const student = await signIn("amara@anw.local").catch(() => null);
  if (student) assert.notEqual((await send(`/api/practitioner/clients/${clientId}`, { stage: "past" }, student, "PATCH")).status, 200);
  assert.notEqual((await send(`/api/practitioner/clients/${clientId}`, { stage: "past" }, undefined, "PATCH")).status, 200);
  assert.equal((await get("/care/not-a-real-token-at-all-123456")).status, 404);
});
await ok("Intake forms and plans pages open; a template copies into my forms", async () => {
  assert.equal((await send("/api/practitioner/intake-forms", { template: "tcm" }, leah)).status, 201);
  const f = await get("/practitioner/intake-forms", leah);
  assert.equal(f.status, 200);
  assert.match(f.text, /Traditional Chinese Medicine intake/);
  assert.equal((await get("/practitioner/plans", leah)).status, 200);
});
await ok("My page: Leah's page opens, a visitor's enquiry lands on her board", async () => {
  assert.equal((await get("/practitioner/my-page", leah)).status, 200);
  const page = await get("/with/leah-morgan");
  assert.equal(page.status, 200);
  assert.match(page.text, /Verified graduate of the/);
  const bad = await send("/api/with/leah-morgan/enquire", { name: "Sol", email: "sol@example.test", message: "Hello" });
  assert.equal(bad.status, 400, "consent box is required");
  const r = await send("/api/with/leah-morgan/enquire", { name: "Sol Vega", email: "sol@example.test", message: "I'd like help with my digestion.", consent: true });
  assert.equal(r.status, 201, JSON.stringify(r.json));
  const [c] = await q(`SELECT stage, tags FROM "Client" WHERE email='sol@example.test'`);
  assert.equal(c.stage, "lead");
  assert.match((await get("/practitioner", leah)).text, /New enquiry from Sol Vega/);
  const save = await send("/api/practitioner/page", { slug: "Leah Morgan", theme: "meridian", headline: "Herbal care", about: "About.", services: [{ name: "First visit", price: "" }], published: false }, leah, "PUT");
  assert.equal(save.status, 200, JSON.stringify(save.json));
  assert.equal((await get("/with/leah-morgan")).status, 404, "a closed page is hidden");
  assert.equal((await send("/api/practitioner/page", { slug: "admin", published: true }, leah, "PUT")).status, 400);
  await send("/api/practitioner/page", { slug: "leah-morgan", theme: "garden", headline: "Herbal care for tired, busy people", about: "About.", services: [{ name: "First consultation" }], published: true }, leah, "PUT");
});
await ok("Audit: the activity log records the client's own actions", async () => {
  const rows = await q(`SELECT actor, action FROM "PracticeEvent" WHERE "clientId"=$1`, [clientId]);
  assert.ok(rows.some((r) => r.actor === "client" && /Completed intake/.test(r.action)));
  assert.ok(rows.some((r) => r.actor === "apprentice"));
  assert.ok(rows.some((r) => /Shared protocol/.test(r.action)));
});

await db.end();
console.log(failed ? `\n${failed} journey(s) failed.` : "\nEvery practice journey passed.");
process.exit(failed ? 1 : 0);
