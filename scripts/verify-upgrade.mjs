/**
 * Proves the production upgrade path on a throwaway database:
 * 1. the baseline schema (today's production) with data in the old shape,
 * 2. the hinge migration applied on top, data intact,
 * 3. the backfill adds plates, seals, letter links, school places, switches,
 * 4. running the backfill again adds nothing.
 * Never touches a real database.   node scripts/verify-upgrade.mjs
 */
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { spawn } from "node:child_process";
import fs from "node:fs";
import assert from "node:assert/strict";

const db = await PGlite.create();
const mig = (n) => fs.readFileSync(`prisma/migrations/${n}/migration.sql`, "utf8");
await db.exec(mig("0_baseline"));
await db.exec(`
  INSERT INTO "School"(id,name,slug,description,color,accent,icon,"order") VALUES ('s1','School of Homeopathic Studies','homeopathic-studies','d','#000','#000','x',3);
  INSERT INTO "Course"(id,"schoolId",title,slug,description,"estimatedHours","wuValue","order") VALUES ('c1','s1','History of Homeopathy','history-of-homeopathy','d',10,10,1);
  INSERT INTO "Module"(id,"courseId",title,"order") VALUES ('m1','c1','Origins',1);
  INSERT INTO "Lesson"(id,"moduleId",title,content,"order") VALUES ('l1','m1','First','{"cards":[]}',1),('l2','m1','Second','{"cards":[]}',2);
  INSERT INTO "Assignment"(id,"courseId",title,prompt) VALUES ('a1','c1','Origins — Practical Assignment','p');
  INSERT INTO "User"(id,email,name) VALUES ('u1','x@example.test','X');
  INSERT INTO "LessonProgress"(id,"userId","lessonId",completed) VALUES ('p1','u1','l1',true);
`);
await db.exec(mig("20261122000000_hinges"));
const kept = await db.query(`SELECT count(*)::int n FROM "LessonProgress"`);
assert.equal(kept.rows[0].n, 1, "existing progress survives the migration");
const server = new PGLiteSocketServer({ db, port: 54339, host: "127.0.0.1", maxConnections: 10 });
await server.start();
const run = (apply) => new Promise((resolve) => { let stdout = "", stderr = ""; const p = spawn("npx", ["ts-node", "--transpile-only", "--project", "tsconfig.verify.json", "scripts/backfill-hinges.ts", ...(apply ? ["--apply"] : [])], { env: { ...process.env, DATABASE_URL: "postgresql://postgres:postgres@127.0.0.1:54339/postgres" }, shell: process.platform === "win32" }); p.stdout.on("data", (d) => (stdout += d)); p.stderr.on("data", (d) => (stderr += d)); p.on("exit", (status) => resolve({ status, stdout, stderr })); });
const first = await run(true);
assert.equal(first.status, 0, first.stderr);
assert.match(first.stdout, /Added: 2 plates, 1 seals, 1 letter links, 1 school places, 12 switches/);
const second = await run(true);
assert.match(second.stdout, /Added: 0 plates, 0 seals, 0 letter links, 0 school places, 0 switches/);
const s = await db.query(`SELECT "placeKey","isHeart" FROM "School" WHERE id='s1'`);
assert.equal(s.rows[0].placeKey, "glasshouse");
await server.stop();
console.log("PASS the baseline + hinge migration upgrade an existing database with its data intact");
console.log("PASS the backfill fills in plates, seals, letter links, school places and switches");
console.log("PASS running the backfill twice changes nothing the second time");
