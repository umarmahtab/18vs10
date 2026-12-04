import { it, expect } from "vitest";
import { bestWindow, battingSummary } from "../analytics/windows";
const innings = (
  runs: number,
  date: string,
  out = true,
  balls: number | null = 10,
) => ({ runs, date, out, balls });
it("keeps the first tied peak in chronological order", () => {
  const list = [
    innings(20, "2020-03-01"),
    innings(20, "2020-01-01"),
    innings(10, "2020-02-01"),
  ];
  expect(bestWindow(list, 2)).toEqual({
    runs: 30,
    start: "2020-01-01",
    end: "2020-02-01",
  });
  expect(bestWindow(list, 4)).toBeNull();
});
it("keeps rates unavailable for missing balls or no dismissals", () => {
  const s = battingSummary([innings(25, "2020-01-01", false, null)]);
  expect(s).toEqual({ runs: 25, strike: null, average: null });
});
