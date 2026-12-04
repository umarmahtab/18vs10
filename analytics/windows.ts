import { rate, total } from "./stats";
type Batting = {
  date: string;
  runs: number;
  out: boolean;
  balls: number | null;
};
export function battingSummary(rows: Batting[]) {
  const runs = total(rows.map((r) => r.runs));
  return {
    runs,
    average: rate(runs, rows.filter((r) => r.out).length),
    strike: rate(runs, total(rows.map((r) => r.balls)), 100),
  };
}
export function bestWindow<T extends Batting>(rows: T[], size: number) {
  if (!Number.isInteger(size) || size < 1 || rows.length < size) return null;
  const ordered = [...rows].sort((a, b) => a.date.localeCompare(b.date));
  let sum = 0,
    best = -1,
    end = 0;
  for (let i = 0; i < ordered.length; i++) {
    sum += ordered[i].runs;
    if (i >= size) sum -= ordered[i - size].runs;
    if (i >= size - 1 && sum > best) {
      best = sum;
      end = i;
    }
  }
  return {
    runs: best,
    start: ordered[end - size + 1].date,
    end: ordered[end].date,
  };
}
