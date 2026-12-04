import Link from "next/link";
import { recordedRows, full, players, type Format } from "@/lib/data";

export function FormatArchive({ format }: { format: Format | "International" }) {
  const records = recordedRows
    .filter((r) => format === "International" ? r.format !== "IPL" : r.format === format)
    .sort((a, b) => b.date.localeCompare(a.date) || (b.innings ?? 0) - (a.innings ?? 0));

  return (
    <section className="format-archive" aria-labelledby="archive-heading">
      <div className="sectionhead">
        <h2 id="archive-heading">Latest archived innings</h2>
        <Link href="/coverage">Check coverage</Link>
      </div>
      <div className="archive-columns">
        {players.map((player) => {
          const latest = records.filter((r) => r.player === player).slice(0, 3);
          return <div key={player}>
            <h3>{full[player]}</h3>
            {latest.length ? <ul>{latest.map((r) => (
              <li key={r.id}>
                <Link href={{ pathname: "/explorer", query: {
                  player, format: r.format, from: r.date, to: r.date, min: r.runs, max: r.runs,
                } }}>
                  <strong>{r.runs}{!r.out && <abbr title="Not out">*</abbr>}</strong>
                  <span>vs {r.opposition}<small><time dateTime={r.date}>{r.date}</time> · {r.format}</small></span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}</ul> : <p>Awaiting scorecards.</p>}
          </div>;
        })}
      </div>
    </section>
  );
}
