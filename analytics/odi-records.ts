import { battingSummary } from "./windows";
import { rate, total } from "./stats";

type BattingInnings = {
  date: string;
  runs: number;
  balls: number | null;
  out: boolean;
  fours: number | null;
  sixes: number | null;
};

export function odiBatting(rows: BattingInnings[]) {
  const count = (predicate: (row: BattingInnings) => boolean) => rows.filter(predicate).length;
  const innings = rows.length;
  const notOut = count((r) => !r.out);
  const hundreds = count((r) => r.runs >= 100);
  const fifties = count((r) => r.runs >= 50 && r.runs < 100);
  const fours = total(rows.map((r) => r.fours));
  const sixes = total(rows.map((r) => r.sixes));
  const batting = battingSummary(rows);
  return {
    ...batting, innings, notOut, hundreds, fifties, fours, sixes,
    highest: innings ? Math.max(...rows.map((r) => r.runs)) : null,
    dismissals: innings - notOut,
    balls: total(rows.map((r) => r.balls)),
    bigHundreds: count((r) => r.runs >= 150),
    conversion: rate(hundreds, hundreds + fifties, 100),
    hundredsRate: rate(hundreds, innings, 100),
    fiftyPlusRate: rate(hundreds + fifties, innings, 100),
    notOutRate: rate(notOut, innings, 100),
    sixesPerInnings: rate(sixes, innings),
    boundaryShare: rate(fours === null || sixes === null ? null : 4 * fours + 6 * sixes, batting.runs, 100),
  };
}

export function runMilestones<T extends { date: string; runs: number }>(
  rows: T[],
  marks: number[],
) {
  let cumulative = 0;
  const reached = new Map<number, { innings: number; row: T }>();
  [...rows].sort((a, b) => a.date.localeCompare(b.date)).forEach((row, i) => {
    cumulative += row.runs;
    for (const mark of marks) {
      if (cumulative >= mark && !reached.has(mark)) reached.set(mark, { innings: i + 1, row });
    }
  });
  return reached;
}

export function scoringStreak(rows: { date: string; runs: number }[], threshold: number) {
  let streak = 0;
  let best = 0;
  for (const row of [...rows].sort((a, b) => a.date.localeCompare(b.date))) {
    streak = row.runs >= threshold ? streak + 1 : 0;
    best = Math.max(best, streak);
  }
  return best;
}
