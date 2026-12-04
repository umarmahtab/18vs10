import { expect, it } from "vitest";
import { age, rate, total } from "../analytics/stats";
it("uses runs and dismissals across formats", () =>
  expect(rate(100 + 20, 1 + 2)).toBe(40));
it("preserves unknowns and zero", () => {
  expect(total([1, null])).toBeNull();
  expect(rate(1, 0)).toBeNull();
  expect(rate(0, 4, 100)).toBe(0);
  expect(total([])).toBeNull();
});
it("counts completed birthdays", () => {
  expect(age("1973-04-24", "1998-04-23")).toBe(24);
  expect(age("1973-04-24", "1998-04-24")).toBe(25);
});
