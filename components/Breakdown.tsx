import Link from 'next/link';
import { formats, recordedRows, players, birth } from "@/lib/data";
import { group, display, age } from "@/analytics/stats";
import { battingSummary } from "@/analytics/windows";
import type { Section } from "@/lib/site";

export function Breakdown({
  section,
  params,
}: {
  section: Section;
  params: Record<string, string | string[] | undefined>;
}) {
  const format = formats.find((f) => params.format === f) ?? "ODI";
  const minimum = typeof params.minimum === "string" ? Number(params.minimum) : 1;
  const threshold = Math.max(1, Math.min(1000, Math.ceil(minimum) || 1));
  const rows = recordedRows.filter((r) => r.format === format);
  const groups = group(rows, (r) =>
    section === "age"
      ? String(age(birth[r.player], r.date))
      : section === "opposition"
        ? r.opposition
        : section === "venues"
          ? r.venue
          : r.date.slice(0, 4),
  );
  const label =
    section === "age"
      ? "Age"
      : section === "opposition"
        ? "Opposition"
        : section === "venues"
          ? "Venue"
          : "Year";
  return (
    <>
      <p className="lede">
        Runs and rates use all imported batting innings in the selected format.
        The threshold applies to each player independently.{" "}
        <Link href="/coverage">Source coverage ↗</Link>
      </p>
      <form className="filters breakdown-filters" key={JSON.stringify(params)}>
        <fieldset className="format-field">
          <legend>Format</legend>
          <div>{formats.map((f) => <label key={f}>
            <input type="radio" name="format" value={f} defaultChecked={format === f} />
            <span>{f}</span>
          </label>)}</div>
        </fieldset>
        <label>
          Minimum innings
          <input
            name="minimum"
            type="number"
            min="1"
            max="1000"
            defaultValue={threshold}
          />
        </label>
        <button type="submit">Apply filters</button>
        <Link className="button" href={"/" + section}>Reset</Link>
      </form>
      {[...groups.values()].some((a) =>
        players.some(
          (p) => a.filter((r) => r.player === p).length >= threshold,
        ),
      ) ? (
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {[
                label,
                "Player",
                "Innings",
                "Runs",
                "Average",
                "Strike rate",
                "100s",
                "50s",
                "Highest",
              ].map((s) => (
                <th key={s}>{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...groups.keys()].sort().flatMap((k) =>
              players.map((p) => {
                const a = groups.get(k)!.filter((r) => r.player === p);
                if (a.length < threshold) return null;
                const s = battingSummary(a);
                return (
                  <tr key={k + p}>
                    <th>{k}</th>
                    <td>{p}</td>
                    <td>{a.length}</td>
                    <td>{display(s.runs)}</td>
                    <td>{display(s.average, 2)}</td>
                    <td>{display(s.strike, 2)}</td>
                    <td>{a.filter((r) => r.runs >= 100).length}</td>
                    <td>
                      {a.filter((r) => r.runs >= 50 && r.runs < 100).length}
                    </td>
                    <td>{Math.max(...a.map((r) => r.runs))}</td>
                  </tr>
                );
              }),
            )}
          </tbody>
        </table>
      </div>
      ) : (
        <p className="empty-state">No imported group meets this threshold.</p>
      )}
    </>
  );
}
