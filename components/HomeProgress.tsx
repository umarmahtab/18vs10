import Link from "next/link";
import { internationalHundreds, players } from "@/lib/data";
import { Chart } from "./Chart";
export function HomeProgress() {
  const hundreds = internationalHundreds;
  const first = Math.min(...hundreds.map((r) => Number(r.date.slice(0, 4))));
  const last = Math.max(...hundreds.map((r) => Number(r.date.slice(0, 4))));
  const labels = Array.from({ length: last - first + 1 }, (_, i) =>
    String(first + i),
  );
  const series = players.map((player) => ({
    name: player,
    data: labels.map(
      (year) =>
        hundreds.filter(
          (r) => r.player === player && r.date.slice(0, 4) <= year,
        ).length,
    ),
  }));
  return (
    <section className="wrap progress">
      <div className="surface progress-panel">
      <div className="sectionhead">
        <div>
          <h2>International century progression</h2>
        </div>
        <Link className="text-link" href="/progression">View progression</Link>
      </div>
      <p className="lede">
        Cumulative international centuries by calendar year.
      </p>
      <Chart
        title="Cumulative international centuries by year"
        labels={labels}
        series={series}
      />
      <details className="chart-data">
        <summary>Read chart as a table</summary>
        <div className="scroll"><table>
          <thead>
            <tr>
              <th>Year</th>
              {players.map((p) => (
                <th key={p}>{p}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((year, i) => (
              <tr key={year}>
                <th>{year}</th>
                {series.map((s) => (
                  <td key={s.name}>{s.data[i]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table></div>
      </details>
      <div className="tabs">
        <Link href="/yearly">Year by year</Link>
        <Link href="/age">Compare by age</Link>
        <Link href="/era">Era comparison</Link>
        <Link href="/builder">Build a comparison</Link>
      </div>
      </div>
    </section>
  );
}
