import { execFileSync } from "node:child_process";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import archive from "../data/archive.json";

it("projects a new hundred, DNB and corrected innings through the site exactly once", async () => {
  const python = process.env.INGESTION_PYTHON ?? "python";
  const fixture = JSON.parse(execFileSync(python, ["-m", "tests.update_fixture"], { encoding: "utf8" }));
  const date = "2026-11-20";
  const dnbDate = "2026-11-22";
  async function site(state?: typeof fixture.first) {
    vi.resetModules();
    if (state) {
      vi.doMock("@/data/archive.json", () => ({
        default: {
          ...archive,
          records: [...archive.records, ...state.records],
          matches: [...archive.matches, ...state.matches],
        },
      }));
    }
    return {
      data: await import("../lib/data"),
      Home: (await import("../app/page")).default,
      Page: (await import("../app/[section]/page")).default,
    };
  }

  // The baseline uses the real archive and reviewed records.
  const baselineData = (await site()).data;
  const baseline = baselineData.summary("Virat", "ODI");
  const expectedLatestMatch = [baselineData.latestMatch, dnbDate].sort().at(-1);
  const coverageDates = baselineData.recordedRows
    .filter((row) => row.player === "Virat" && row.format === "ODI")
    .map((row) => row.date);
  coverageDates.push(date);
  coverageDates.sort();
  vi.doMock("@/data/reviewed.json", async (original) => {
    const { default: reviewed } = await original<{ default: unknown[] }>();
    // Editorial score from before the official correction.
    return { default: [...reviewed, {
      ...fixture.first.records[0], id: "editorial-odi-virat-2026-11-20",
    }] };
  });
  for (const [key, runs, isHundred] of [["first", 102, true], ["corrected", 96, false]] as const) {
    const { data, Home, Page } = await site(fixture[key]);
    const row = data.entries.filter((r) => r.player === "Virat" && r.date === date);
    expect(row.map((r) => r.runs)).toEqual([runs]);
    expect(data.entries.filter((r) => r.date === dnbDate)).toHaveLength(0);
    expect(data.latestMatch).toBe(expectedLatestMatch);
    expect(data.summary("Virat", "ODI")).toMatchObject({
      matches: baseline.matches! + 2,
      runs: baseline.runs + runs,
      innings: baseline.innings + 1,
      hundreds: baseline.hundreds + Number(isHundred),
      fifties: baseline.fifties + Number(!isHundred),
      notOut: baseline.notOut + Number(isHundred),
      sixes: baseline.sixes! + runs / 6,
    });
    expect(data.internationalHundreds.filter((r) => r.date === date)).toHaveLength(Number(isHundred));
    const renderPage = async (section: string, query = {}) => renderToStaticMarkup(
      await Page({ params: Promise.resolve({ section }), searchParams: Promise.resolve(query) }),
    );
    const filter = { player: "Virat", format: "ODI", from: date, to: date };
    for (const section of ["explorer", "chases", "builder"])
      expect(await renderPage(section, filter)).toContain("1 matching innings");
    expect(await renderPage("centuries", filter)).toContain(`${Number(isHundred)} matching innings`);
    const markup = await Promise.all([
      renderPage("odi"), renderPage("international"), renderPage("yearly", { format: "ODI" }),
      renderPage("age", { format: "ODI" }), renderPage("venues", { format: "ODI" }),
      renderPage("opposition", { format: "ODI" }), renderPage("achievements", { format: "ODI" }),
      renderPage("coverage"), renderPage("progression", filter),
      renderPage("tournaments"), renderPage("knockouts"),
    ]);
    const careerRuns = (baseline.runs + runs).toLocaleString("en-US");
    expect(markup[0]).toContain(careerRuns);
    expect(markup[1]).toContain(data.summary("Virat", "International").runs.toLocaleString("en-US"));
    expect(markup[2]).toContain(data.recordedRows
      .filter((r) => r.player === "Virat" && r.format === "ODI" && r.date.startsWith("2026"))
      .reduce((sum, r) => sum + r.runs, 0).toLocaleString("en-US"));
    for (const page of [markup[4], markup[8], markup[9], markup[10]])
      expect(page).toContain(`<td>${runs}</td>`);
    expect(markup[6]).toContain(careerRuns);
    expect(markup[7]).toContain(
      `<tr><td>ODI</td><th scope="row">Virat</th><td>${coverageDates.length} / ${baseline.innings + 1}</td><td>${coverageDates[0]}</td><td>${coverageDates.at(-1)}</td></tr>`,
    );
    for (const page of [markup[9], markup[10]]) {
      expect(page).toContain("ODI World Cup · 2026 · 1 innings");
      expect(page).toContain("1 matching innings");
    }
    expect(renderToStaticMarkup(<Home />)).toContain(`<time dateTime="${expectedLatestMatch}">${expectedLatestMatch}</time>`);
  }
}, 30_000);
