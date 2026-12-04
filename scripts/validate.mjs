import assert from "node:assert/strict";
import fs from "node:fs";
import { z } from "zod";
import { inningsKey, playerMatchKey, reconcileInnings } from "../lib/innings.ts";

const read = (name) =>
  JSON.parse(fs.readFileSync(new URL(`../data/${name}.json`, import.meta.url), "utf8"));
const archive = process.argv[2]
  ? JSON.parse(fs.readFileSync(process.argv[2], "utf8"))
  : read("archive");
const previous = process.argv[3] && JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
const centuries = read("centuries");
const reviewed = read("reviewed");
const historicalOdi = read("sadekar-odi");
const recent = read("recent");
const { through } = read("baseline");

const match = z.object({
  id: z.string().min(1),
  player: z.enum(["Sachin", "Virat"]),
  format: z.enum(["Test", "ODI", "T20I", "IPL"]),
  date: z.iso.date(),
});
const count = z.number().int().nonnegative();
const entry = match.extend({
  runs: count,
  balls: count.nullable(),
  out: z.boolean(),
  innings: z.number().int().min(1).max(4).nullable(),
  position: z.number().int().min(1).max(11).nullable(),
  opposition: z.string().min(1),
  venue: z.string().min(1),
  result: z.string().nullable(),
  source: z.url({ protocol: /^https$/ }),
  resultSource: z.url({ protocol: /^https$/ }).nullable().optional(),
  teamRuns: count.nullable().optional(),
  fours: count.nullable().optional(),
  sixes: count.nullable().optional(),
});
const appearanceKey = (m) => m.id + "/" + m.player;
const unique = (rows, key, label) =>
  assert.equal(new Set(rows.map(key)).size, rows.length, "Duplicate " + label);
const byId = (rows) => rows.toSorted((a, b) => a.id.localeCompare(b.id));
assert(z.iso.date().safeParse(through).success);
assert(!Number.isNaN(Date.parse(archive.updated)), "Missing export timestamp");
const batches = Object.entries(archive.batches);
assert(batches.length);
assert.deepEqual(byId(archive.records), byId(batches.flatMap(([, b]) => b.records)));
assert.deepEqual(
  archive.matches.map(appearanceKey).sort(),
  batches.flatMap(([, b]) => b.matches.map(appearanceKey)).sort(),
);
const appearances = new Map(archive.matches.map((m) => [appearanceKey(match.parse(m)), m]));
unique(archive.matches, appearanceKey, "player appearance");
unique(archive.matches, playerMatchKey, "player match date and format");
for (const [id, batch] of batches) {
  assert.match(batch.hash, /^[a-f0-9]{64}$/);
  assert(Number.isInteger(batch.revision) && batch.revision >= 1, id);
  for (const m of batch.matches) {
    assert.equal(m.id, id);
    assert.deepEqual(m, appearances.get(appearanceKey(m)));
  }
  for (const r of batch.records) {
    assert.equal(r.id, `${id}-${r.innings}-${r.player}`);
    const m = appearances.get(id + "/" + r.player);
    assert(m && playerMatchKey(m) === playerMatchKey(r), "Missing linked appearance " + r.id);
    assert(r.teamRuns >= r.runs, r.id);
  }
}
if (previous) {
  for (const [id, old] of Object.entries(previous.batches)) {
    const current = archive.batches[id];
    assert(current && current.revision >= old.revision, "Missing or older batch " + id);
    if (current.revision === old.revision) assert.deepEqual(current, old);
    for (const m of old.matches)
      assert(current.matches.some((next) => appearanceKey(next) === appearanceKey(m)), m.id);
    for (const r of old.records)
      assert(current.records.some((next) => next.id === r.id), r.id);
  }
}
for (const rows of [archive.records, reviewed, historicalOdi, centuries, recent]) {
  unique(rows, (r) => r.id, "innings ID");
  unique(rows, inningsKey, "innings identity");
  for (const r of rows) {
    entry.parse(r);
    assert(r.format !== "Test" || r.innings !== null, r.id);
    assert(r.teamRuns == null || r.runs <= r.teamRuns, r.id);
    assert((r.fours ?? 0) * 4 + (r.sixes ?? 0) * 6 <= r.runs, r.id);
  }
}
for (const r of centuries) {
  assert(r.runs >= 100 && r.date <= through, r.id);
}
const recorded = reconcileInnings(archive.records, archive.matches, [...reviewed, ...historicalOdi]);
const combined = reconcileInnings(recorded, archive.matches, [...centuries, ...recent]);
const hundreds = combined.filter((r) => r.runs >= 100 && r.format !== "IPL");
for (const fact of read("career")) {
  const belongs = (r) => r.player === fact.player && r.format === fact.format;
  const historical = recorded.filter((r) => belongs(r) && r.date <= through);
  assert(historical.length <= fact.innings, "Scorecard innings exceed baseline");
  assert(historical.filter((r) => r.runs >= 50 && r.runs < 100).length <= fact.fifties,
    "Recorded half-centuries exceed baseline");
  if (historical.length === fact.innings) {
    const sums = {
      runs: historical.reduce((n, r) => n + r.runs, 0),
      notOut: historical.filter((r) => !r.out).length,
      hundreds: historical.filter((r) => r.runs >= 100).length,
      fifties: historical.filter((r) => r.runs >= 50 && r.runs < 100).length,
      highest: Math.max(...historical.map((r) => r.runs)),
    };
    for (const key of ["balls", "fours", "sixes"])
      if (historical.every((r) => r[key] != null))
        sums[key] = historical.reduce((n, r) => n + r[key], 0);
    for (const [key, value] of Object.entries(sums))
      if (fact[key] !== null) assert.equal(value, fact[key], `${fact.player} ${fact.format} career ${key}`);
  }
  if (fact.format !== "IPL")
    assert.equal(hundreds.filter((r) => belongs(r) && r.date <= through).length,
      fact.hundreds, fact.player + " " + fact.format + " baseline hundreds");
}
for (const c of centuries) {
  assert(hundreds.some((r) => inningsKey(r) === inningsKey(c) && r.runs === c.runs && r.out === c.out),
    "Historical hundred requires editorial reconciliation " + c.id);
}
console.log(`${batches.length} validated match batches, ${recorded.length} scoped scorecard innings, ${hundreds.length} reconciled international hundreds.`);
