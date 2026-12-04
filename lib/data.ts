import reviewed from "@/data/reviewed.json";
import historicalOdi from "@/data/sadekar-odi.json";
import { z } from "zod";
import career from "@/data/career.json";
import centuries from "@/data/centuries.json";
import recent from "@/data/recent.json";
import archive from "@/data/archive.json";
import baseline from "@/data/baseline.json";
import { rate, total } from "@/analytics/stats";
import { reconcileInnings } from "@/lib/innings";
export const formats = ["Test", "ODI", "T20I", "IPL"] as const;
export const players = ["Sachin", "Virat"] as const;
export type Format = (typeof formats)[number];
export type Player = (typeof players)[number];
export const birth = { Sachin: "1973-04-24", Virat: "1988-11-05" };
export const full = { Sachin: "Sachin Tendulkar", Virat: "Virat Kohli" };
const count = z.number().int().nonnegative(),
  maybe = count.nullable();
const common = {
  player: z.enum(players),
  format: z.enum(formats),
  runs: count,
  balls: maybe,
  source: z.url().startsWith("https://"),
};
const row = z.object({
  ...common,
  id: z.string(),
  date: z.iso.date(),
  out: z.boolean(),
  opposition: z.string(),
  venue: z.string(),
  location: z.string().nullable(),
  innings: maybe,
  position: maybe,
  result: z.string().nullable(),
  competition: z.string().nullable().default(null),
  stage: z.string().nullable().default(null),
  dismissal: z.string().nullable().default(null),
  teamRuns: maybe.default(null),
  fours: maybe.default(null),
  sixes: maybe.default(null),
  peerRuns: maybe.default(null),
  peerBalls: maybe.default(null),
  peerOuts: maybe.default(null),
  target: maybe.default(null),
  award: z.boolean().nullable().default(null),
  resultSource: z.url().startsWith("https://").nullable().default(null),
});
export type Entry = z.infer<typeof row>;
const base = z
  .array(
    z.object({
      ...common,
      matches: maybe,
      innings: count,
      notOut: count,
      hundreds: count,
      fifties: count,
      highest: count,
      fours: count,
      sixes: count,
    }),
  )
  .parse(career);
const archived = z.array(row).parse(archive.records);
const reviewedRows = z.array(row).parse(reviewed);
const centuryIndex = z.array(row).parse(centuries);
export const cutoff = baseline.through;
export const updated = archive.updated;
const appearance = z.object({
  id: z.string(),
  date: z.iso.date(),
  format: z.enum(formats),
  player: z.enum(players),
});
const appearances = z.array(appearance).parse(archive.matches);
export const recordedRows = reconcileInnings(archived, appearances, [
  ...reviewedRows,
  ...z.array(row).parse(historicalOdi),
]);
export const entries = reconcileInnings(recordedRows, appearances, [
  ...centuryIndex,
  ...z.array(row).parse(recent),
]);
export const internationalHundreds = entries.filter(
  (r) => r.format !== "IPL" && r.runs >= 100,
);
export const latestMatch = [...appearances, ...recordedRows].reduce(
  (latest, r) => r.date > latest ? r.date : latest,
  "",
);
export const careerCutoff = (format: Format | "International") =>
  [...appearances, ...recordedRows].reduce(
    (latest, r) =>
      (format === "International" ? r.format !== "IPL" : r.format === format) &&
      r.date > latest ? r.date : latest,
    cutoff,
  );
// Keep independent reference totals as validation targets and as fallbacks
// for formats without a complete batting record.
const careerThroughCutoff = base.map((reference) => {
  const scorecards = recordedRows.filter((r) =>
    r.player === reference.player && r.format === reference.format && r.date <= cutoff,
  );
  if (scorecards.length !== reference.innings) return reference;
  return {
    ...reference,
    innings: scorecards.length,
    runs: total(scorecards.map((r) => r.runs))!,
    notOut: scorecards.filter((r) => !r.out).length,
    hundreds: scorecards.filter((r) => r.runs >= 100).length,
    fifties: scorecards.filter((r) => r.runs >= 50 && r.runs < 100).length,
    highest: Math.max(...scorecards.map((r) => r.runs)),
    balls: total(scorecards.map((r) => r.balls)) ?? reference.balls,
    fours: total(scorecards.map((r) => r.fours)) ?? reference.fours,
    sixes: total(scorecards.map((r) => r.sixes)) ?? reference.sixes,
  };
});

export function summary(player: Player, format: Format | "International") {
  const rows = careerThroughCutoff.filter(
    (r) =>
      r.player === player &&
      (format === "International" ? r.format !== "IPL" : r.format === format),
  );
  const extra = recordedRows.filter(
    (r) =>
      r.player === player &&
      r.date > cutoff &&
      rows.some((b) => b.format === r.format),
  );
  const extraMatches = new Set([
    ...extra.map((r) => r.format + "/" + r.date),
    ...appearances.filter(
      (r) =>
        r.player === player &&
        r.date > cutoff &&
        rows.some((b) => b.format === r.format),
    ).map((r) => r.format + "/" + r.date),
  ]);
  const matches = total([...rows.map((r) => r.matches), extraMatches.size]);
  const runs = total([
    ...rows.map((r) => r.runs),
    ...extra.map((r) => r.runs),
  ])!;
  const innings = total(rows.map((r) => r.innings))! + extra.length;
  const notOut =
    total(rows.map((r) => r.notOut))! + extra.filter((r) => !r.out).length;
  const balls = total([
    ...rows.map((r) => r.balls),
    ...extra.map((r) => r.balls),
  ]);
  const hundreds =
    total(rows.map((r) => r.hundreds))! +
    extra.filter((r) => r.runs >= 100).length;
  const fifties =
    total(rows.map((r) => r.fifties))! +
    extra.filter((r) => r.runs >= 50 && r.runs < 100).length;
  return {
    matches,
    innings,
    runs,
    hundreds,
    fifties,
    highest: Math.max(
      ...rows.map((r) => r.highest),
      ...extra.map((r) => r.runs),
    ),
    average: rate(runs, innings - notOut),
    strike: rate(runs, balls, 100),
    notOut,
    balls,
    conversion: rate(hundreds, hundreds + fifties, 100),
    fours: total([...rows.map((r) => r.fours), ...extra.map((r) => r.fours)]),
    sixes: total([...rows.map((r) => r.sixes), ...extra.map((r) => r.sixes)]),
  };
}
export const metrics = [
  ["runs", "Runs scored"],
  ["hundreds", "Centuries"],
  ["average", "Batting average"],
  ["innings", "Innings"],
  ["matches", "Matches"],
  ["fifties", "Half-centuries"],
  ["highest", "Highest score"],
  ["notOut", "Not outs"],
  ["balls", "Balls faced"],
  ["strike", "Strike rate"],
  ["fours", "Fours"],
  ["sixes", "Sixes"],
  ["conversion", "Century conversion (%)"],
] as const;
