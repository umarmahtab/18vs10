import Link from "next/link";
import { odiBatting, runMilestones, scoringStreak } from "@/analytics/odi-records";
import { display } from "@/analytics/stats";
import { bestWindow } from "@/analytics/windows";
import { careerCutoff, internationalHundreds, players, summary, type Entry, type Format } from "@/lib/data";

type OtherFormat = Exclude<Format, "ODI">;
const bcciTest = "https://www.bcci.tv/news/article/200-sachin-tendulkar-facts";
const iccTest = "https://www.icc-cricket.com/news/the-records-achieved-during-kohli-s-stunning-test-career";
const sachinTestMarks = new Map([[10000, 195], [12000, 247], [13000, 266], [14000, 279], [15000, 300]]);
const won = (row: Entry) => /^Won\b/.test(row.result ?? "");
const phases: Record<OtherFormat, [string, (row: Entry) => boolean][]> = {
  Test: [
    ...[1, 2, 3, 4].map((innings): [string, (row: Entry) => boolean] =>
      [`Match innings ${innings}`, (row) => row.innings === innings]),
    ["Fourth innings in wins", (row) => row.innings === 4 && won(row)],
    ["Wins", won],
    ["Draws", (row) => /^Draw/.test(row.result ?? "")],
  ],
  T20I: [
    ["Opening", (row) => row.position === 1 || row.position === 2],
    ["At No. 3", (row) => row.position === 3],
    ["Batting first", (row) => row.innings === 1],
    ["Successful chases", (row) => row.innings === 2 && won(row)],
  ],
  IPL: [
    ["Opening", (row) => row.position === 1 || row.position === 2],
    ["At No. 3", (row) => row.position === 3],
    ["Batting first", (row) => row.innings === 1],
    ["Successful chases", (row) => row.innings === 2 && won(row)],
    ["Playoffs and finals", (row) => /final|eliminator|qualifier|playoff/i.test(row.stage ?? "")],
    ["Finals", (row) => /^final$/i.test(row.stage ?? "")],
  ],
};

function SplitTable({ groups }: { groups: { label: string; rows: Entry[] }[] }) {
  return <div className="scroll"><table className="record-table">
    <thead><tr>{["Split", "Player", "Inns", "Runs", "Avg", "SR", "50s", "100s", "6s"].map((label) =>
      <th key={label} scope="col">{label}</th>)}</tr></thead>
    {groups.map(({ label, rows }) => <tbody key={label}>{players.map((player, p) => {
      const innings = rows.filter((row) => row.player === player);
      const stats = odiBatting(innings);
      return <tr key={player}>
        {p === 0 && <th scope="rowgroup" rowSpan={players.length}>{label}</th>}
        <th scope="row">{player}</th><td>{stats.innings}</td><td>{display(stats.runs)}</td>
        <td>{display(stats.average, 2)}</td><td>{innings.every((r) => r.balls !== null) ? display(stats.strike, 2) : "—"}</td>
        <td>{stats.fifties}</td><td>{stats.hundreds}</td><td>{innings.every((r) => r.sixes !== null) ? display(stats.sixes) : "—"}</td>
      </tr>;
    })}</tbody>)}
  </table></div>;
}

export function FormatRecords({ format, grouped }: { format: OtherFormat; grouped: Entry[][] }) {
  const baselines = players.map((player) => summary(player, format));
  const full = grouped.map((rows, i) => rows.length === baselines[i].innings);
  const marks = Array.from({ length: Math.floor(Math.max(...baselines.map((s) => s.runs)) / 1000) }, (_, i) => 1000 * (i + 1));
  const milestones = grouped.map((rows, i) => runMilestones(full[i] ? rows : [], marks));
  const all = grouped.flat();
  const seasons = format === "IPL" ? [...new Set(all.map((row) => row.date.slice(0, 4)))].sort().reverse() : [];
  const worldCup = format === "T20I" ? all.filter((row) => /world (cup|twenty20|t20)/i.test(row.competition ?? "")) : [];
  const editions = [...new Set(worldCup.map((row) => row.date.slice(0, 4)))].sort();
  const doubleHundreds = players.map((player) => internationalHundreds.filter((row) =>
    row.format === "Test" && row.player === player && row.runs >= 200).length);

  function milestone(mark: number, i: number) {
    const hit = milestones[i].get(mark);
    if (hit) return <><Link href={"/innings/" + encodeURIComponent(hit.row.id)}>{hit.innings} innings</Link>
      <small>{hit.row.date} · vs {hit.row.opposition}</small></>;
    if (baselines[i].runs < mark) return "Not reached";
    const published = format === "Test" && i === 0 ? sachinTestMarks.get(mark) : undefined;
    return published ? <><a href={bcciTest}>{published} innings</a><small>BCCI career record</small></> : "Archive incomplete";
  }

  return <>
    <p className="lede">Through {careerCutoff(format)}. {players.map((player, i) =>
      `${player} ${grouped[i].length}/${baselines[i].innings} innings (${full[i] ? "full career" : "scorecard sample"})`).join(" · ")}.
      {" "}<Link href="/methodology">Sources and coverage</Link></p>
    {format === "T20I" && <p className="note">Tendulkar played one T20I. World Cup and career totals reflect very different opportunities.</p>}
    {format === "Test" && <section className="record-feature">
      <h2>Most Test double hundreds by an Indian batter</h2>
      <article>
        <div><p>Kohli’s record includes his unbeaten 254 against South Africa in Pune.</p>
          <a href={iccTest}>ICC Test career review</a>{" · "}<Link href="/centuries?format=Test">Test century index</Link></div>
        <strong><span className="lead-virat">{doubleHundreds[1]}</span> / <span className="lead-sachin">{doubleHundreds[0]}</span><small>Virat / Sachin · Full careers</small></strong>
      </article>
    </section>}
    <section className="record-section">
      <h2>{format} run milestone pace</h2>
      <div className="scroll"><table className="milestone-sheet">
        <thead><tr><th scope="col">Runs</th><th scope="col">Sachin</th><th scope="col">Virat</th></tr></thead>
        <tbody>{marks.map((mark) => <tr key={mark}>
          <th scope="row">{display(mark)}</th>{players.map((player, i) => <td key={player}>{milestone(mark, i)}</td>)}
        </tr>)}</tbody>
      </table></div>
      <p className="note">Milestones count batting innings. Dates show match starts.
        {format === "T20I" && <> The ICC reported Kohli’s then-record pace to 2,000 runs and his first-to-3,000 milestone.{" "}
          <a href="https://www.icc-cricket.com/news/virat-kohli-becomes-fastest-to-2000-t20i-runs">ICC 2,000 report</a>{" · "}
          <a href="https://www.icc-cricket.com/news/stunning-fifties-from-kishan-and-kohli-help-india-level-t20i-series">ICC 3,000 report</a></>}
      </p>
    </section>
    <section className="record-section">
      <h2>Scoring peaks and streaks</h2>
      <div className="scroll"><table className="record-table">
        <thead><tr>{["Player", "Coverage", "Ducks", "50+ streak", "100+ streak", "Most runs in 10 innings"].map((label) =>
          <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{grouped.map((rows, i) => {
          const peak = full[i] ? bestWindow(rows, 10) : null;
          return <tr key={players[i]}>
            <th scope="row">{players[i]}</th><td>{full[i] ? "Full career" : "Scorecard sample"}</td>
            <td>{rows.filter((r) => r.runs === 0 && r.out).length}</td>
            <td>{full[i] ? scoringStreak(rows, 50) : "—"}</td><td>{full[i] ? scoringStreak(rows, 100) : "—"}</td>
            <td>{peak ? <>{display(peak.runs)}<small>{peak.start} – {peak.end}</small></> : "—"}</td>
          </tr>;
        })}</tbody>
      </table></div>
      <p className="note">Streaks and rolling peaks require continuous career coverage. Ducks count dismissals for zero.</p>
    </section>
    <section className="record-section">
      <h2>{format} batting splits</h2>
      <SplitTable groups={phases[format].map(([label, select]) => ({ label, rows: all.filter(select) }))} />
      <p className="note">Each split requires the corresponding scorecard field. Test innings refer to position in the match, and results apply to each eligible batting innings.</p>
    </section>
    {(editions.length > 0 || seasons.length > 0) && <section className="record-section">
      <h2 id="edition-batting">{format === "IPL" ? "IPL season-by-season batting" : "T20 World Cup batting by edition"}</h2>
      <SplitTable groups={format === "IPL"
        ? seasons.map((label) => ({ label, rows: all.filter((row) => row.date.startsWith(label)) }))
        : [{ label: "All World Cups", rows: worldCup }, ...editions.map((label) => ({ label, rows: worldCup.filter((row) => row.date.startsWith(label)) }))]} />
      {format === "T20I" && <p className="note"><a href="https://www.icc-cricket.com/tournaments/t20cricketworldcup/news/virat-kohli-s-best-t20-world-cup-innings">ICC review of Kohli’s T20 World Cups</a></p>}
    </section>}
  </>;
}
