import Link from "next/link";
import { recordedRows } from "@/lib/data";
import { battingSummary } from "@/analytics/windows";
import { display } from "@/analytics/stats";

export function RankingMaces() {
  return <section className="record-feature"><h2>Three Test ranking maces as captain</h2>
    <p>Under Virat Kohli, India finished first at the ICC’s annual Test rankings cutoff in 2017, 2018 and 2019. In April 2019 India led New Zealand by eight rating points, 116 to 108. These awards preceded the World Test Championship.</p>
    <a className="text-link" href="https://www.icc-cricket.com/news/india-retain-icc-test-championship-mace-x4463">ICC rankings announcement</a>
  </section>;
}

export function TestChampionship() {
  const cycles = [
    ["2019–21", "2019-08-22", "2021-06-23", "Runner-up · Kohli captained"],
    ["2021–23", "2021-08-04", "2023-06-11", "Runner-up · Rohit Sharma captained the final"],
    ["2023–25", "2023-07-12", "2025-01-07", "Did not qualify for the final"],
  ];
  return <section className="record-section" id="test-cycles"><h2>World Test Championship cycles</h2>
    <p className="note">Kohli’s batting for India across his three cycles, including both finals. Tendulkar retired before the first cycle.</p>
    <div className="scroll"><table><thead><tr>{["Cycle", "Innings", "Runs", "Average", "100s", "India’s finish"].map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{cycles.map(([name, from, to, finish]) => {
        const rows = recordedRows.filter(r => r.player === "Virat" && r.format === "Test" && r.date >= from && r.date <= to);
        const batting = battingSummary(rows);
        return <tr key={name}><th><Link className="text-link" href={{pathname:"/explorer",query:{format:"Test",player:"Virat",from,to}}}>{name}</Link></th><td>{rows.length}</td><td>{display(batting.runs)}</td><td>{display(batting.average,2)}</td><td>{rows.filter(r => r.runs >= 100).length}</td><td>{finish}</td></tr>;
      })}</tbody></table></div>
    <p className="note">Each cycle links to its batting scorecards. <a href="https://www.icc-cricket.com/news/resources-icc-world-test-championship-final">ICC finals archive</a></p>
    <RankingMaces />
  </section>;
}
