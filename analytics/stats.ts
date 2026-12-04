export type Count = number | null;
export const total = (values: Count[]): Count =>
  values.length && values.every((v): v is number => v !== null)
    ? values.reduce((a, b) => a + b, 0)
    : null;
export function rate(runs: Count, denominator: Count, scale = 1) {
  return runs === null || denominator === null || denominator <= 0
    ? null
    : (runs / denominator) * scale;
}
export function age(birth: string, date: string) {
  const years = Number(date.slice(0, 4)) - Number(birth.slice(0, 4));
  return years - Number(date.slice(5) < birth.slice(5));
}
export function group<T>(items: T[], key: (item: T) => string) {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const k = key(item);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(item);
  }
  return groups;
}
export const display = (v: Count, digits = 0) =>
  v === null
    ? "—"
    : v.toLocaleString("en-US", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      });
