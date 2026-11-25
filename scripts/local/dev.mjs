/**
 * ANW local environment. Disposable, never touches production.
 *
 *   npm run local          start the database, the auth stand-in and the app
 *   npm run local:seed     (re)create the database from migrations and seed it
 *   npm run local:reset    delete the local database entirely
 *
 * - Database: PGlite (Postgres in-process), stored in .local/pgdata, served on
 *   127.0.0.1:54329. Migrations in prisma/migrations are applied in order.
 * - Auth: a small stand-in for the Supabase Auth HTTP API on 127.0.0.1:54330
 *   (sign up, sign in with password, refresh, user, update, sign out). Accounts
 *   live in .local/auth-users.json. It exists only for local testing.
 * - App: `next dev` on http://localhost:3000 with env pointing at the above.
 *   No .env file is read for these values; production keys are never used.
 */
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawn } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..", "..");
const localDir = path.join(root, ".local");
const dataDir = path.join(localDir, "pgdata");
const usersFile = path.join(localDir, "auth-users.json");
const mode = process.argv[2] || "dev";
const DB_PORT = 54329, AUTH_PORT = 54330, APP_PORT = Number(process.env.PORT || 3000);

/* ---------- refuse anything that isn't a deliberate local run ---------- */
const MODES = ["dev", "seed", "reset", "serve", "build"];
const refusals = [
  [!MODES.includes(mode), `unknown mode "${mode}" (use one of ${MODES.join(", ")})`],
  [!!process.env.VERCEL || !!process.env.VERCEL_ENV, "this looks like a Vercel environment"],
  [process.env.NODE_ENV === "production", "NODE_ENV is production"],
  [!!process.env.CI && process.env.ANW_ALLOW_LOCAL_IN_CI !== "1", "this looks like a CI/deploy machine (set ANW_ALLOW_LOCAL_IN_CI=1 only for local tests)"],
  [!fs.existsSync(path.join(root, "package.json")) || !fs.existsSync(path.join(root, "prisma", "migrations")), "not run from the Academy repository"],
];
const why = refusals.filter(([bad]) => bad).map(([, msg]) => msg);
if (why.length) {
  console.error(`Refusing to start the local environment: ${why.join("; ")}.\nThe local database and sign-in stand-in are for a developer's own machine only.`);
  process.exit(2);
}

/* A fresh database means fresh ids: drop Next's cached shared reads too (site copy, switches, schools). */
function clearDataCache() {
  for (const d of [path.join(root, ".next", "cache", "fetch-cache"), path.join(root, ".next", "dev", "cache", "fetch-cache")]) fs.rmSync(d, { recursive: true, force: true });
}
if (mode === "reset") {
  clearDataCache();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.rmSync(usersFile, { force: true });
  console.log("Local database and accounts removed.");
  process.exit(0);
}
if (mode === "seed") {
  clearDataCache();
  fs.rmSync(dataDir, { recursive: true, force: true });
  fs.rmSync(usersFile, { force: true });
}
fs.mkdirSync(localDir, { recursive: true });

/* ---------- database ---------- */
const db = await PGlite.create(dataDir);
await db.exec(`CREATE TABLE IF NOT EXISTS "_local_migrations" (name text primary key, applied_at timestamptz default now())`);
const applied = new Set((await db.query(`SELECT name FROM "_local_migrations"`)).rows.map((r) => r.name));
const migDir = path.join(root, "prisma", "migrations");
for (const name of fs.readdirSync(migDir).filter((n) => fs.statSync(path.join(migDir, n)).isDirectory()).sort()) {
  if (applied.has(name)) continue;
  const sql = fs.readFileSync(path.join(migDir, name, "migration.sql"), "utf8");
  await db.exec(sql);
  await db.query(`INSERT INTO "_local_migrations"(name) VALUES ($1)`, [name]);
  console.log(`  migration applied: ${name}`);
}
const server = new PGLiteSocketServer({ db, port: DB_PORT, host: "127.0.0.1", maxConnections: 20 });
await server.start();
const DATABASE_URL = `postgresql://postgres:postgres@127.0.0.1:${DB_PORT}/postgres`;
console.log(`Database ready on 127.0.0.1:${DB_PORT}`);

/* ---------- auth stand-in ---------- */
const readUsers = () => { try { return JSON.parse(fs.readFileSync(usersFile, "utf8")); } catch { return {}; } };
const writeUsers = (u) => fs.writeFileSync(usersFile, JSON.stringify(u, null, 2));
const hash = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString("hex");
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const refreshTokens = new Map();
function authUser(u) {
  return { id: u.id, aud: "authenticated", role: "authenticated", email: u.email, email_confirmed_at: u.createdAt, app_metadata: { provider: "email" }, user_metadata: { name: u.name || "" }, created_at: u.createdAt, updated_at: u.createdAt };
}
function session(u) {
  const now = Math.floor(Date.now() / 1000);
  const access_token = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: u.id, email: u.email, role: "authenticated", aud: "authenticated", iat: now, exp: now + 3600 })}.local-only`;
  const refresh_token = crypto.randomBytes(18).toString("hex");
  refreshTokens.set(refresh_token, u.email);
  return { access_token, token_type: "bearer", expires_in: 3600, expires_at: now + 3600, refresh_token, user: authUser(u) };
}
function fromBearer(req) {
  const token = (req.headers.authorization || "").split(" ")[1] || "";
  try {
    const p = JSON.parse(Buffer.from(token.split(".")[1] || "", "base64url").toString());
    if (p.exp < Date.now() / 1000) return null;
    return Object.values(readUsers()).find((u) => u.id === p.sub) || null;
  } catch { return null; }
}
const auth = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Headers", "apikey, authorization, content-type, x-client-info, x-supabase-api-version");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }
  res.setHeader("Content-Type", "application/json");
  let body = {};
  if (req.method !== "GET") { let raw = ""; for await (const c of req) raw += c; try { body = raw ? JSON.parse(raw) : {}; } catch {} }
  const url = new URL(req.url, "http://x");
  const send = (status, obj) => { res.writeHead(status); res.end(obj === undefined ? "" : JSON.stringify(obj)); };
  const err = (status, msg, code) => send(status, { code: status, error_code: code, msg, error: code, error_description: msg });
  const users = readUsers();
  if (url.pathname === "/auth/v1/signup" && req.method === "POST") {
    const email = String(body.email || "").toLowerCase().trim();
    if (!email || String(body.password || "").length < 8) return err(422, "Password should be at least 8 characters.", "weak_password");
    if (users[email]) return err(422, "User already registered", "user_already_exists");
    const salt = crypto.randomBytes(8).toString("hex");
    users[email] = { id: crypto.randomUUID(), email, salt, hash: hash(body.password, salt), name: body.data?.name || "", createdAt: new Date().toISOString() };
    writeUsers(users);
    return send(200, session(users[email]));
  }
  if (url.pathname === "/auth/v1/token" && req.method === "POST") {
    const grant = url.searchParams.get("grant_type");
    if (grant === "password") {
      const u = users[String(body.email || "").toLowerCase().trim()];
      if (!u || hash(String(body.password || ""), u.salt) !== u.hash) return err(400, "Invalid login credentials", "invalid_credentials");
      return send(200, session(u));
    }
    if (grant === "refresh_token") {
      const email = refreshTokens.get(body.refresh_token);
      if (!email || !users[email]) return err(400, "Invalid Refresh Token", "refresh_token_not_found");
      return send(200, session(users[email]));
    }
    return err(400, "Unsupported grant", "unsupported_grant_type");
  }
  if (url.pathname === "/auth/v1/user") {
    const u = fromBearer(req);
    if (!u) return err(401, "Not authenticated", "not_authenticated");
    if (req.method === "PUT") {
      if (body.password) { if (String(body.password).length < 8) return err(422, "Password should be at least 8 characters.", "weak_password"); u.salt = crypto.randomBytes(8).toString("hex"); u.hash = hash(body.password, u.salt); }
      if (body.data?.name) u.name = body.data.name;
      users[u.email] = u; writeUsers(users);
    }
    return send(200, authUser(u));
  }
  if (url.pathname === "/auth/v1/logout") return send(204);
  return err(404, "Not found in the local auth stand-in", "not_found");
});
await new Promise((r) => auth.listen(AUTH_PORT, "127.0.0.1", r));
console.log(`Auth stand-in ready on 127.0.0.1:${AUTH_PORT}`);

const env = {
  ...process.env,
  DATABASE_URL,
  DIRECT_URL: DATABASE_URL,
  ANW_DB_POOL_MAX: "4",
  NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${AUTH_PORT}`,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "local-anon",
  SUPABASE_SERVICE_ROLE_KEY: "",
  ANTHROPIC_API_KEY: process.env.ANW_LOCAL_ANTHROPIC_API_KEY || "",
  OPENAI_API_KEY: "",
  STRIPE_SECRET_KEY: process.env.ANW_LOCAL_STRIPE_TEST_KEY || "",
  STRIPE_WEBHOOK_SECRET: "whsec_local_only",
  ANW_LOCAL_AUTH_USERS: usersFile,
  ANW_CREDENTIAL_SIGNING_KEY: localSigningKey(),
  ANW_PUBLIC_ORIGIN: `http://localhost:${APP_PORT}`,
  ANW_LOCAL_MODE: "1",
};
delete env.VERCEL_ENV;
function localSigningKey() {
  const f = path.join(localDir, "credential-key.pem");
  if (!fs.existsSync(f)) {
    const { privateKey } = crypto.generateKeyPairSync("ed25519");
    fs.writeFileSync(f, privateKey.export({ type: "pkcs8", format: "pem" }));
  }
  return fs.readFileSync(f, "utf8");
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { cwd: root, env, stdio: "inherit", shell: process.platform === "win32" });
    p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(" ")} exited ${code}`))));
  });
}

async function shutdown(code = 0) { try { await server.stop(); await db.close(); } catch {} process.exit(code); }
process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

if (mode === "seed") {
  await run("npx", ["ts-node", "--transpile-only", "--project", "tsconfig.verify.json", "prisma/seed-local.ts"]);
  console.log("Seeded. Start the app with: npm run local");
  await shutdown(0);
} else if (mode === "serve") {
  console.log("Database and auth only. Press Ctrl+C to stop.");
} else if (mode === "build") {
  await run("npx", ["next", "build"]).catch(() => shutdown(1));
  await shutdown(0);
} else {
  const next = spawn("npx", ["next", "dev", "-p", String(APP_PORT)], { cwd: root, env, stdio: "inherit", shell: process.platform === "win32" });
  next.on("exit", (code) => shutdown(code ?? 0));
}
