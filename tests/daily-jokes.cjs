const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const browser = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8"), browser);
const { ANGLERWITZE, getDailyAnglerwitz, getNextAnglerwitzChange } = browser.window.STERNI_DATA;
const joke = iso => getDailyAnglerwitz(new Date(iso));
const next = iso => new Date(getNextAnglerwitzChange(new Date(iso))).toISOString();
assert.equal(ANGLERWITZE.length, 365);
assert.equal(new Set(ANGLERWITZE).size, 365);
assert.equal(new Set(ANGLERWITZE.map(j => j.trim().toLowerCase())).size, 365);
assert.ok(ANGLERWITZE.every(j => typeof j === "string" && j.length >= 35 && !j.includes("\uFFFD")));
// First cycle and sequences starting in a leap year or before the anchor.
const dayMs = 86400000;
for (const anchor of ["2026-12-28T12:00:00Z", "2027-10-28T12:00:00Z", "2028-02-01T12:00:00Z", "2026-01-01T12:00:00Z"]) {
  const day = Date.parse(anchor);
  const cycle = Array.from({length: 365}, (_, i) => getDailyAnglerwitz(new Date(day+i*dayMs)));
  assert.equal(new Set(cycle).size, 365);
  assert.equal(getDailyAnglerwitz(new Date(day+365*dayMs)), cycle[0]);
}
assert.equal(joke("2026-12-28T12:00:00Z"), ANGLERWITZE[0]);
// Same German calendar day, different UTC/local dates.
assert.equal(joke("2026-12-27T23:00:00Z"), joke("2026-12-28T22:59:59.999Z"));
assert.notEqual(joke("2026-12-28T22:59:59.999Z"), joke("2026-12-28T23:00:00Z"));
assert.notEqual(joke("2026-12-31T22:59:59.999Z"), joke("2026-12-31T23:00:00Z"));
assert.notEqual(joke("2028-02-28T22:59:59.999Z"), joke("2028-02-28T23:00:00Z"));
assert.notEqual(joke("2028-02-29T22:59:59.999Z"), joke("2028-02-29T23:00:00Z"));
// Berlin DST: 23-hour and 25-hour calendar days.
assert.equal(next("2027-03-27T23:00:00Z"), "2027-03-28T22:00:00.000Z");
assert.equal(next("2027-10-30T22:00:00Z"), "2027-10-31T23:00:00.000Z");
assert.notEqual(joke("2027-03-28T21:59:59.999Z"), joke("2027-03-28T22:00:00Z"));
assert.notEqual(joke("2027-10-31T22:59:59.999Z"), joke("2027-10-31T23:00:00Z"));
assert.equal(joke("2027-10-31T00:30:00Z"), joke("2027-10-31T01:30:00Z"));
assert.equal(next("2026-12-28T22:59:59.999Z"), "2026-12-28T23:00:00.000Z");
const html = fs.readFileSync(path.join(root,"index.html"),"utf8");
assert.match(html, /id="anglerwitz"[^>]+aria-live="polite"/);
assert.doesNotMatch(html, /id="next-joke-btn"/);
const app = fs.readFileSync(path.join(root,"js/app.js"),"utf8");
assert.match(app,/getDailyAnglerwitz\(now\)/);
assert.match(app,/getNextAnglerwitzChange\(now\)/);
assert.match(app,/setTimeout\(refreshJoke/);
const sw=fs.readFileSync(path.join(root,"service-worker.js"),"utf8");
const manifest=JSON.parse(fs.readFileSync(path.join(root,"version.json"),"utf8"));
assert.ok(sw.includes("APP_VERSION = '"+manifest.version+"'"));
assert.ok(sw.includes("'./js/data.js'") && sw.includes("'./js/app.js'"));
console.log("OK: 365 eindeutige Witze, 4 komplette Zyklen, Jahreswechsel, Schaltjahr, Sommer-/Winterzeit, exakte Mitternacht und PWA-Version.");

