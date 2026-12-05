import { z } from "zod";
import Link from "next/link";
import {
  entries,
  internationalHundreds,
  formats,
  players,
  birth,
  recordedRows,
  summary,
  type Entry,
} from "@/lib/data";
import { age, group, rate, display, total } from "@/analytics/stats";
import { battingSummary } from "@/analytics/windows";
import { Ledger } from "./Ledger";
import { Chart } from "./Chart";
import type { Section } from "@/lib/site";
const query = z.object({
  player: z.enum(players).optional(),
  format: z.enum(formats).optional(),
  from: z.iso.date().optional(),
  to: z.iso.date().optional(),
  opposition: z.string().max(100).optional(),
  venue: z.string().max(180).optional(),
  result: z.string().max(32).optional(),
  min: z.coerce.number().int().min(0).max(500).optional(),
  max: z.coerce.number().int().min(0).max(500).optional(),
  age: z.coerce.number().int().min(0).max(100).optional(),
  minAge: z.coerce.number().int().min(0).max(100).optional(),
  maxAge: z.coerce.number().int().min(0).max(100).optional(),
  metric: z.enum(["runs", "hundreds", "fifties", "sixes", "average", "strike"]).optional(),
  chase: z.enum(["Won", "Lost", "Other"]).optional(),
  target: z.coerce.number().int().min(1).max(1000).optional(),
  position: z.coerce.number().int().min(1).max(11).optional(),
  competition: z.string().max(180).optional(),
});
export function Explore({
  section,
  params,
}: {
  section: Section;
  params: Record<string, string | string[] | undefined>;
}) {
  const parsed = query.safeParse(
    Object.fromEntries(
      Object.entries(params).filter(
        ([, v]) => v !== undefined && v !== "",
      ),
    ),
  );
  const q = parsed.success ? parsed.data : {};
  const invalidFilters = !parsed.success ||
    (q.from && q.to && q.from > q.to) ||
    (q.min !== undefined && q.max !== undefined && q.min > q.max) ||
    (q.minAge !== undefined && q.maxAge !== undefined && q.minAge > q.maxAge);
  const all =
    section === "chases" || section === "builder" ? recordedRows :
      section === "explorer" ? entries : internationalHundreds;
  const ledger = ["centuries", "explorer", "chases", "builder"].includes(
    section,
  );
  const centuryOnly = !ledger || section === "centuries";
  const matchesFilters = (r: Entry) =>
      (section !== "chases" || (r.innings === 2 && r.format !== "Test" &&
        (!q.chase || (q.chase === "Other" ? /^(Tied|No result)\b/.test(r.result ?? "") : r.result?.startsWith(q.chase))) &&
        (q.target === undefined || (r.target !== null && r.target >= q.target)))) &&
      (!q.player || r.player === q.player) &&
      (!q.format || r.format === q.format) &&
      (!q.from || r.date >= q.from) &&
      (!q.to || r.date <= q.to) &&
      (!q.opposition || r.opposition === q.opposition) &&
      (!q.venue || r.venue === q.venue) &&
      (!q.result || r.result === q.result) &&
      (!q.competition || r.competition === q.competition) &&
      (!q.position || r.position === q.position) &&
      r.runs >= (q.min ?? 0) &&
      r.runs <= (q.max ?? Infinity) &&
      (q.age === undefined || age(birth[r.player], r.date) === q.age) &&
      (q.minAge === undefined || age(birth[r.player], r.date) >= q.minAge) &&
      (q.maxAge === undefined || age(birth[r.player], r.date) <= q.maxAge);
  const data = all.filter(matchesFilters);
  const select = (
    name: keyof typeof q,
    label: string,
    values: readonly string[],
  ) => (
    <label key={name}>
      {label}
      <select aria-label={label} name={name} defaultValue={q[name] ?? ""}>
        <option value="">All</option>
        {values.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
  const values = (key: keyof Entry) =>
    [
      ...new Set(
        all
          .map((r) => r[key])
          .filter((v): v is string => typeof v === "string"),
      ),
    ].sort();
  const groups = group(data, (r) =>
    section === "age"
      ? String(age(birth[r.player], r.date))
      : section === "venues"
        ? r.venue
        : section === "opposition"
          ? r.opposition
          : r.date.slice(0, 4),
  );
  const labels = [...groups.keys()].sort();
  const series = players.map((p) => {
    let sum = 0;
    return {
      name: p,
      data: labels.map((k) => {
        const n = groups.get(k)!.filter((r) => r.player === p).length;
        sum += n;
        return section === "progression" ? sum : n;
      }),
    };
  });
  return (
    <>
      <p className="lede">
        {centuryOnly
          ? "International hundreds, indexed by match start date. Each entry carries its source."
          : section === "explorer"
            ? "Indexed innings include the century archive, selected recent innings and imported scorecards. Coverage varies by format and year."
            : "Computed from imported and manually reviewed scorecards."}
        {!centuryOnly && <> <Link href="/coverage">See sample coverage.</Link></>}
      </p>
      <form className="filters" key={JSON.stringify(params)}>
        {select("player", "Player", players)}
        {select(
          "format",
          "Format",
          centuryOnly ? formats.slice(0, 3) : formats,
        )}
        {select("opposition", "Opposition", values("opposition"))}
        {select("venue", "Venue", values("venue"))}
        {select("result", "Result", values("result"))}
        {select("competition", "Tournament", values("competition"))}
        {(["from", "to"] as const).map((k) => (
          <label key={k}>
            {k === "from" ? "From" : "Through"}
            <input type="date" name={k} defaultValue={q[k]} />
          </label>
        ))}
        {(["min", "max", "position", "age"] as const).map((k, i) => (
          <label key={k}>
            {["Minimum runs", "Maximum runs", "Batting position", "Age"][i]}
            <input
              type="number"
              name={k}
              min={k === "position" ? 1 : 0}
              max={k === "position" ? 11 : k === "age" ? 100 : 500}
              defaultValue={q[k]}
            />
          </label>
        ))}
        {section === "builder" && (
          <>
            {select("metric", "Chart metric", ["runs", "hundreds", "fifties", "sixes", "average", "strike"])}
            {(["minAge", "maxAge"] as const).map((key) => (
              <label key={key}>{key === "minAge" ? "Minimum age" : "Maximum age"}
                <input name={key} type="number" min="0" max="100" defaultValue={q[key]} />
              </label>
            ))}
          </>
        )}
        {section === "chases" && (
          <>
            {select("chase", "Chase outcome", ["Won", "Lost", "Other"])}
            <label>
              Minimum chase target
              <input name="target" type="number" min="1" max="1000" defaultValue={q.target} />
            </label>
          </>
        )}
        <button type="submit">Apply filters</button>
        <Link className="button" href={"/" + section}>
          Reset
        </Link>
      </form>
      {invalidFilters ? (
        <p className="empty-state" role="alert">Check the selected filters and try again.</p>
      ) : ledger ? (
        <>
          {["builder", "chases"].includes(section) && (
            <div className="scroll"><table>
              <thead>
                <tr>
                  {[
                    "Player",
                    "Recorded innings",
                    "Runs",
                    "Average",
                    "Strike rate",
                    ...(section === "chases" ? ["Wins", "Losses", "Hundreds", "Not-out wins", "Team runs (%)"] : []),
                  ].map((s) => (
                    <th key={s}>{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {players.map((p) => {
                  const a = data.filter((r) => r.player === p);
                  const runs = a.reduce((n, r) => n + r.runs, 0);
                  return (
                    <tr key={p}>
                      <th>{p}</th>
                      <td>{a.length}</td>
                      <td>{a.length ? runs : "—"}</td>
                      <td>
                        {display(rate(runs, a.filter((r) => r.out).length), 2)}
                      </td>
                      <td>
                        {display(
                          rate(
                            runs,
                            a.some((r) => r.balls === null)
                              ? null
                              : a.reduce((n, r) => n + r.balls!, 0),
                            100,
                          ),
                          2,
                        )}
                      </td>
                      {section === "chases" && <>
                        <td>{a.filter((r) => r.result?.startsWith("Won")).length}</td>
                        <td>{a.filter((r) => r.result?.startsWith("Lost")).length}</td>
                        <td>{a.filter((r) => r.runs >= 100).length}</td>
                        <td>{a.filter((r) => !r.out && r.result?.startsWith("Won")).length}</td>
                        <td>{display(rate(runs, total(a.map((r) => r.teamRuns)), 100), 1)}</td>
                      </>}
                    </tr>
                  );
                })}
              </tbody>
            </table></div>
          )}
          {section === "builder" && data.length > 0 && <BuilderChart rows={data} metric={q.metric ?? "runs"} />}
          <Ledger key={JSON.stringify(q)} records={data} />
        </>
      ) : labels.length ? (
        <>
          <h2>
            {section === "progression"
              ? "Cumulative centuries"
              : "International centuries"}
          </h2>
          {!["venues", "opposition"].includes(section) && (
            <Chart
              title="International centuries"
              labels={labels}
              series={series}
            />
          )}
          <div className="scroll"><table>
            <thead>
              <tr>
                <th>
                  {section === "age"
                    ? "Age"
                    : section === "venues"
                      ? "Ground"
                      : section === "opposition"
                        ? "Opposition"
                        : "Calendar year"}
                </th>
                {players.map((p) => (
                  <th key={p}>{p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((k, i) => (
                <tr key={k}>
                  <th>{k}</th>
                  {series.map((s) => (
                    <td key={s.name}>{s.data[i]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table></div>
        </>
      ) : (
        <p>No centuries match these filters.</p>
      )}
      {section === "progression" && !invalidFilters && <InningsProgression
        rows={recordedRows.filter((row) => row.format !== "IPL" && matchesFilters(row))}
        format={q.format && q.format !== "IPL" ? q.format : "International"}
      />}
    </>
  );
}

const metricLabels = {
  runs: "Runs",
  hundreds: "Centuries",
  fifties: "Scores of 50–99",
  sixes: "Sixes",
  average: "Batting average",
  strike: "Strike rate",
};

function BuilderChart({ rows, metric }: { rows: Entry[]; metric: keyof typeof metricLabels }) {
  const years = group(rows, (r) => r.date.slice(0, 4));
  const labels = [...years.keys()].sort();
  const series = players.map((name) => ({
    name,
    data: labels.map((year) => {
      const innings = years.get(year)!.filter((r) => r.player === name);
      if (!innings.length) return null;
      if (metric === "hundreds") return innings.filter((r) => r.runs >= 100).length;
      if (metric === "fifties") return innings.filter((r) => r.runs >= 50 && r.runs < 100).length;
      if (metric === "sixes") return total(innings.map((r) => r.sixes));
      return battingSummary(innings)[metric];
    }),
  }));
  const title = metricLabels[metric] + " by year";
  return (
    <section>
      <h2>{title}</h2>
      <Chart title={title} labels={labels} series={series} />
      <div className="scroll"><table>
        <thead><tr><th>Year</th>{series.map(({ name }) => <th key={name}>{name}</th>)}</tr></thead>
        <tbody>{labels.map((year, i) => <tr key={year}>
          <th scope="row">{year}</th>
          {series.map(({ name, data }) => <td key={name}>{display(data[i], metric === "average" || metric === "strike" ? 2 : 0)}</td>)}
        </tr>)}</tbody>
      </table></div>
    </section>
  );
}

function InningsProgression({ rows, format }: {
  rows: Entry[];
  format: "Test" | "ODI" | "T20I" | "International";
}) {
  const batting = players.map((name) => {
    let runs = 0;
    const totals = rows.filter((r) => r.player === name).map((r) => runs += r.runs);
    return { name, totals, career: summary(name, format).innings };
  });
  const opportunities = Math.max(...batting.map(({ totals }) => totals.length));
  const labels = Array.from({ length: opportunities }, (_, i) => String(i + 1));
  const series = batting.map(({ name, totals }) => ({
    name, data: labels.map((_, i) => totals[i] ?? null),
  }));
  const milestones = [1, 25, 50, 100, 150, 200, 250, 300, 400, 500, 600]
    .filter((n) => n <= opportunities);
  return (
    <section>
      <h2>Runs after the same number of recorded innings</h2>
      <p className="note">
        {batting.map(({ name, totals, career }) => name + " " + totals.length + "/" + career)
          .join(" · ")} innings in {format}. An incomplete sequence can skip early or intervening innings.
        {" "}<Link href="/coverage">Scorecard coverage</Link>
      </p>
      {opportunities > 0 && <>
        <Chart title="Cumulative runs by recorded innings"
          labels={labels} series={series} />
        <div className="scroll"><table>
          <thead><tr><th>Innings</th>{players.map((p) => <th key={p}>{p}</th>)}</tr></thead>
          <tbody>{milestones.map((n) => (
            <tr key={n}><th scope="row">{n}</th>
              {batting.map(({ name, totals }) => <td key={name}>{display(totals[n - 1] ?? null)}</td>)}
            </tr>
          ))}</tbody>
        </table></div>
      </>}
    </section>
  );
}
