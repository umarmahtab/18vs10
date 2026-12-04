type MatchDate = { player: string; format: string; date: string };
type InningsDate = MatchDate & { innings: number | null };

export const playerMatchKey = ({ player, format, date }: MatchDate) =>
  [player, format, date].join("/");

export const inningsKey = (row: InningsDate) =>
  playerMatchKey(row) + (row.format === "Test" ? "/" + row.innings : "");

export function reconcileInnings<T extends InningsDate>(
  scorecards: T[],
  appearances: MatchDate[],
  supplements: T[],
): T[] {
  const officialMatches = new Set(appearances.map(playerMatchKey));
  const rows = new Map(scorecards.map((row) => [inningsKey(row), row]));
  for (const row of supplements) {
    // Cricsheet supplies the complete batting card, including appearances with no innings.
    if (officialMatches.has(playerMatchKey(row))) continue;
    const key = inningsKey(row);
    if (!rows.has(key)) rows.set(key, row);
  }
  return [...rows.values()].sort(
    (a, b) => a.date.localeCompare(b.date) || (a.innings ?? 0) - (b.innings ?? 0),
  );
}
