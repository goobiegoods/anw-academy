/**
 * Proves the local sign-in stand-in cannot be used outside a deliberate local
 * run. Run: npm run test:local-guard
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { isLoopbackUrl, localAuthAllowed } from "../lib/supabase/auth-url";

const local = "http://127.0.0.1:54330";
const real = "https://abcdefgh.supabase.co";
let n = 0;
const ok = (name: string, fn: () => void) => { fn(); n++; console.log(`PASS ${name}`); };

ok("the stand-in address is recognised as loopback", () => { assert.equal(isLoopbackUrl(local), true); assert.equal(isLoopbackUrl("http://localhost:54330"), true); assert.equal(isLoopbackUrl("http://[::1]:54330"), true); });
ok("the real Supabase address is not loopback", () => assert.equal(isLoopbackUrl(real), false));
ok("Vercel production refuses local sign-in, even with the local flag", () => assert.equal(localAuthAllowed({ VERCEL_ENV: "production", VERCEL: "1", ANW_LOCAL_MODE: "1" }), false));
ok("Vercel preview refuses local sign-in", () => assert.equal(localAuthAllowed({ VERCEL_ENV: "preview", ANW_LOCAL_MODE: "1" }), false));
ok("a server without the local flag refuses", () => assert.equal(localAuthAllowed({ NODE_ENV: "production" }), false));
ok("a server with only the local flag (set by scripts/local/dev.mjs) allows", () => assert.equal(localAuthAllowed({ ANW_LOCAL_MODE: "1" }), true));
ok("a browser on the real domain refuses", () => assert.equal(localAuthAllowed({}, "anw.academy"), false));
ok("a browser on localhost allows", () => assert.equal(localAuthAllowed({}, "localhost"), true));

function launcher(env: Record<string, string>) {
  return spawnSync(process.execPath, ["scripts/local/dev.mjs", "serve"], { env: { PATH: process.env.PATH ?? "", SystemRoot: process.env.SystemRoot ?? "", ...env } as unknown as NodeJS.ProcessEnv, encoding: "utf8", timeout: 20000 });
}
ok("the launcher refuses on Vercel", () => { const r = launcher({ VERCEL: "1", VERCEL_ENV: "production" }); assert.equal(r.status, 2); assert.match(r.stderr, /Refusing/); });
ok("the launcher refuses with NODE_ENV=production", () => { const r = launcher({ NODE_ENV: "production" }); assert.equal(r.status, 2); assert.match(r.stderr, /Refusing/); });
ok("the launcher refuses on a CI/deploy machine", () => { const r = launcher({ CI: "true" }); assert.equal(r.status, 2); assert.match(r.stderr, /Refusing/); });
ok("the launcher refuses an unknown mode", () => { const r = spawnSync(process.execPath, ["scripts/local/dev.mjs", "production"], { encoding: "utf8", timeout: 20000 }); assert.equal(r.status, 2); });
console.log(`\n${n} checks passed.`);
