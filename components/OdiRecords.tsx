import Link from "next/link";
import { bestWindow } from "@/analytics/windows";
import { odiBatting, runMilestones, scoringStreak } from "@/analytics/odi-records";
import { display, group, rate } from "@/analytics/stats";
import { careerCutoff, players, recordedRows, summary, type Entry } from "@/lib/data";

const centuryEvidence = "https://www.icc-cricket.com/tournaments/cricketworldcup/news/how-virat-kohlis-world-cup-excellence-broke-sachin-tendulkars-odi-record";
const cupEvidence = "https://www.icc-cricket.com/news/india-star-named-player-of-the-tournament-at-icc-mens-cricket-world-cup";
const recordMilestones = [
  [10000, "https://www.icc-cricket.com/news/virat-kohli-at-10k-the-numbers"],
  [12000, "https://www.icc-cricket.com/news/virat-kohli-scales-another-remarkable-odi-record"],
  [13000, "https://www.icc-cricket.com/news/five-incredible-stats-behind-kohli-s-epic-century-against-pakistan"],
  [14000, "https://www.icc-cricket.com/tournaments/champions-trophy-2025/news/virat-kohli-joins-elite-odi-batting-club-with-innings-against-pakistan"],
  [15000, "https://www.bcci.tv/videos/s-historic-milestone-man-virat-kohli-scales-mt-15000-in-odis-3b9zha"],
] as const;

type Pair<T> = [T, T];
const pair = <T,>(get: (player: (typeof players)[number], index: number) => T): Pair<T> =>
  [get("Sachin", 0), get("Virat", 1)];
const isWin = (r: Entry) => /^Won\b/.test(r.result ?? "");
const isLoss = (r: Entry) => /^Lost\b/.test(r.result ?? "");

type Metric = { label: string; values: Pair<number | null>; detail?: Pair<string>; digits?: number; percent?: boolean };
type Leader = "Virat" | "Sachin";
const leaderOf = ([s, v]: Pair<number | null>, digits = 0) => {
  if (s === null || v === null) return "—";
  return s.toFixed(digits) === v.toFixed(digits) ? "Level" : s > v ? "Sachin" : "Virat";
};

function MetricsTable({ title, rows, leader }: { title: string; rows: Metric[]; leader?: Leader }) {
  const visible = leader ? rows.filter((row) => leaderOf(row.values, row.digits) === leader) : rows;
  if (!visible.length) return null;
  return (
    <section className="record-section">
      <h3>{title}</h3>
      <div className="scroll"><table className="record-table">
        <thead><tr><th scope="col">Metric</th><th scope="col">Sachin</th><th scope="col">Virat</th><th scope="col">Leads</th></tr></thead>
        <tbody>{visible.map(({ label, values, detail, digits, percent }) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {values.map((n, i) => (
              <td key={players[i]}>
                <strong>{display(n, digits)}{n !== null && percent && "%"}</strong>
                {detail && <small>{detail[i]}</small>}
              </td>
            ))}
            <td className={leaderOf(values, digits) === "Virat" ? "lead-virat" : leaderOf(values, digits) === "Sachin" ? "lead-sachin" : undefined}>
              {leaderOf(values, digits)}
            </td>
          </tr>
        ))}</tbody>
      </table></div>
    </section>
  );
}

function scoreLink(row: Entry) {
  return { pathname: "/explorer", query: { format: "ODI", player: row.player, from: row.date, to: row.date } };
}

const cupEditions = [
  [1992, "02-22", "03-25"], [1996, "02-14", "03-17"], [1999, "05-14", "06-20"],
  [2003, "02-09", "03-23"], [2007, "03-13", "04-28"], [2011, "02-19", "04-02"],
  [2015, "02-14", "03-29"], [2019, "05-30", "07-14"], [2023, "10-05", "11-19"],
] as const;

export function OdiRecords({ leader }: { leader?: Leader }) {
  const career = pair((p) => recordedRows.filter((r) => r.format === "ODI" && r.player === p));
  const summaries = pair((p) => summary(p, "ODI"));
  const marks = Array.from({ length: Math.floor(Math.max(...summaries.map((s) => s.runs)) / 1000) }, (_, i) => 1000 * (i + 1));
  const complete = career.every((rows, i) => rows.length === summaries[i].innings);
  const stats = career.map(odiBatting);
  const hundreds = career.map((rows) => rows.filter((r) => r.runs >= 100));
  const tied = hundreds[1][48];
  const overtook = hundreds[1][49];
  const milestones = career.map((rows) => complete ? runMilestones(rows, marks) : new Map());
  const editionStats = cupEditions.map(([edition, from, to]) => ({
    edition,
    stats: pair((_, i) => odiBatting(career[i].filter((r) =>
      r.date >= `${edition}-${from}` && r.date <= `${edition}-${to}`,
    ))),
  }));
  const bestCup = pair((_, i) => editionStats.reduce((best, entry) =>
    (entry.stats[i].runs ?? 0) > (best.stats[i].runs ?? 0) ? entry : best,
  ));
  const bestYear = pair((_, i) => [...group(career[i], (r) => r.date.slice(0, 4))]
    .map(([year, rows]) => ({ year, ...odiBatting(rows) }))
    .sort((a, b) => (b.runs ?? 0) - (a.runs ?? 0))[0]);
  const counts = pair((_, i) => stats[i].innings + " innings");
  const battingMetrics: Metric[] = [
    { label: "Career runs", values: pair((_, i) => stats[i].runs), detail: counts },
    { label: "Centuries", values: pair((_, i) => stats[i].hundreds), detail: counts },
    { label: "Scores of 50–99", values: pair((_, i) => stats[i].fifties), detail: counts },
    { label: "Highest score", values: pair((_, i) => stats[i].highest) },
    { label: "Batting average", values: pair((_, i) => stats[i].average), digits: 2,
      detail: pair((_, i) => `${display(stats[i].runs)} runs / ${stats[i].dismissals} dismissals`) },
    { label: "Strike rate", values: pair((_, i) => stats[i].strike), digits: 2,
      detail: pair((_, i) => `${display(stats[i].runs)} runs / ${display(stats[i].balls)} balls`) },
    { label: "Century conversion", values: pair((_, i) => stats[i].conversion), digits: 2, percent: true,
      detail: pair((_, i) => `${stats[i].hundreds} hundreds / ${stats[i].hundreds + stats[i].fifties} scores of 50+`) },
    { label: "Hundreds per 100 innings", values: pair((_, i) => stats[i].hundredsRate), digits: 2, detail: counts },
    { label: "Scores of 50+ per 100 innings", values: pair((_, i) => stats[i].fiftyPlusRate), digits: 2, detail: counts },
    { label: "Scores of 150+", values: pair((_, i) => stats[i].bigHundreds), detail: counts },
    { label: "Fours", values: pair((_, i) => stats[i].fours), detail: counts },
    { label: "Sixes", values: pair((_, i) => stats[i].sixes), detail: counts },
    { label: "Sixes per innings", values: pair((_, i) => stats[i].sixesPerInnings), digits: 2, detail: counts },
    { label: "Runs from fours and sixes", values: pair((_, i) => stats[i].boundaryShare), digits: 2, percent: true },
    { label: "Not-out innings", values: pair((_, i) => stats[i].notOut), detail: counts },
    { label: "Not-out rate", values: pair((_, i) => stats[i].notOutRate), digits: 2, percent: true, detail: counts },
    { label: "Consecutive hundreds", values: pair((_, i) => scoringStreak(career[i], 100)) },
    { label: "Consecutive scores of 50+", values: pair((_, i) => scoringStreak(career[i], 50)) },
    { label: "Most runs in a calendar year", values: pair((_, i) => bestYear[i]?.runs ?? null),
      detail: pair((_, i) => bestYear[i] ? `${bestYear[i].year} · ${bestYear[i].innings} innings` : "Unavailable") },
    ...[5, 10, 25, 50, 100].map((n) => {
      const peaks = pair((_, i) => bestWindow(career[i], n));
      return { label: `Most runs in ${n} consecutive innings`, values: pair((_, i) => peaks[i]?.runs ?? null),
        detail: pair((_, i) => peaks[i] ? `${peaks[i].start} to ${peaks[i].end}` : "Unavailable") };
    }),
  ];
  const impactMetrics: Metric[] = [
    ...([[50, 99], [100, Infinity]] as const).map(([min, max]) => {
      const scores = career.map((rows) => rows.filter((r) => r.runs >= min && r.runs <= max && r.result !== null));
      const wins = scores.map((rows) => rows.filter(isWin).length);
      return { label: `India win rate after a score of ${max === Infinity ? "100+" : "50–99"}`,
        values: pair((_, i) => rate(wins[i], scores[i].length, 100)), digits: 2, percent: true,
        detail: pair((_, i) => `${wins[i]} wins / ${scores[i].length} innings`) };
    }),
  ];
  const segments = [
    ["Batting first", (r: Entry) => r.innings === 1],
    ["All chases", (r: Entry) => r.innings === 2],
    ["Successful chases", (r: Entry) => r.innings === 2 && isWin(r)],
    ["Lost chases", (r: Entry) => r.innings === 2 && isLoss(r)],
    ["All wins", isWin],
    ["All losses", isLoss],
  ] as const;
  const chaseRows = career.map((rows) => rows.filter((r) => r.innings === 2 && r.result !== null));
  const chaseWins = chaseRows.map((rows) => rows.filter(isWin).length);
  impactMetrics.push({ label: "Chase win rate", values: pair((_, i) => rate(chaseWins[i], chaseRows[i].length, 100)), digits: 2,
    percent: true, detail: pair((_, i) => `${chaseWins[i]} wins / ${chaseRows[i].length} chases`) });
  const splitTables = segments.map(([title, select]) => {
    const split = career.map((rows) => odiBatting(rows.filter(select)));
    const fields = [["innings", "Batting innings", 0], ["runs", "Runs", 0],
      ["hundreds", "Hundreds", 0], ["fifties", "Scores of 50–99", 0],
      ["average", "Batting average", 2], ["strike", "Strike rate", 2],
      ["highest", "Highest score", 0], ["notOut", "Not-outs", 0]] as const;
    return { title, rows: fields.map(([key, label, digits]) => ({
      label, digits, values: pair((_, i) => split[i][key]),
      detail: key === "innings" ? undefined : pair((_, i) => split[i].innings + " innings"),
    })) };
  });
  const opponents = [...group(career.flat(), (r) => r.opposition).entries()]
    .sort(([a], [b]) => a.localeCompare(b));
  const maxHundreds = Math.max(hundreds[0].length, hundreds[1].length);
  const centuryMarks = [1, 10, 20, 30, 40, 49, 50, 55, ...(maxHundreds > 55 ? [maxHundreds] : [])];

  return (
    <div className="odi-records">
      <p className="lede">
        {complete ? "Full ODI batting careers" : "ODI scorecard sample"} · Scorecards through {careerCutoff("ODI")}.
        Sachin {career[0].length}/{summaries[0].innings} innings · Virat {career[1].length}/{summaries[1].innings}.
        {" "}<Link href="/methodology">Sources and calculations</Link>
      </p>
      <nav className="tabs" aria-label="ODI records sections">
        <a href="#record-breakers">Records broken</a>
        <a href="#odi-comparisons">Batting &amp; chases</a>
        {complete && <a href="#odi-milestones">Milestones</a>}
        <a href="#odi-world-cups">World Cups</a>
        <a href="#odi-opposition">Opposition</a>
      </nav>
      <section className="record-feature" aria-labelledby="record-breakers">
        <h2 id="record-breakers">Records Kohli took from Tendulkar</h2>
        <article>
          <div>
            <h3>Most men’s ODI hundreds</h3>
            {overtook && tied && <p>
              Kohli matched 49 against {tied.opposition} on {tied.date}. His{" "}
              <Link href={scoreLink(overtook)}>{overtook.runs} against {overtook.opposition}</Link>{" "}
              at {overtook.venue} on {overtook.date} took him to 50 in the World Cup semi-final.
            </p>}
            <a href={centuryEvidence}>ICC record report</a>
          </div>
          <strong><span className="lead-virat">{summaries[1].hundreds}</span> / <span className="lead-sachin">{summaries[0].hundreds}</span><small>Virat / Sachin · Career hundreds</small></strong>
        </article>
        <article>
          <div><h3>Most runs in one men’s ODI World Cup</h3>
            <p>Kohli’s {bestCup[1].edition} campaign surpassed Tendulkar’s {bestCup[0].edition} record.</p>
            <a href={cupEvidence}>ICC tournament report</a>
          </div>
          <strong><span className="lead-virat">{bestCup[1].stats[1].runs}</span> / <span className="lead-sachin">{bestCup[0].stats[0].runs}</span><small>Virat / Sachin · {bestCup[1].stats[1].innings} / {bestCup[0].stats[0].innings} innings</small></strong>
        </article>
        {complete && <>
          <h3>Fastest to men’s ODI run milestones</h3>
          <div className="scroll"><table className="milestone-sheet">
            <thead><tr><th scope="col">Runs</th><th scope="col">Innings · Virat / Sachin</th><th scope="col">Kohli’s lead</th></tr></thead>
            <tbody>{recordMilestones.map(([mark, evidence]) => {
              const sachin = milestones[0].get(mark), virat = milestones[1].get(mark);
              if (!sachin || !virat) return null;
              return <tr key={mark}>
                <th scope="row"><a href={evidence}>{display(mark)} runs</a></th>
                <td><strong><Link className="lead-virat" href={scoreLink(virat.row)}>{virat.innings}</Link>{" / "}<Link className="lead-sachin" href={scoreLink(sachin.row)}>{sachin.innings}</Link></strong></td>
                <td>{sachin.innings - virat.innings} fewer innings</td>
              </tr>;
            })}</tbody>
          </table></div>
        </>}
      </section>

      <aside className="record-feature">
        <h2>Fastest men’s ODI hundred by an Indian batter</h2>
        <article>
          <div><p>Kohli reached his hundred while India chased 360 against Australia in Jaipur on 16 October 2013.</p>
            <a href="https://www.icc-cricket.com/news/kohli-rohit-decimate-australia">ICC match report</a>
          </div>
          <strong className="lead-virat">52<small>Balls to 100 · Kohli</small></strong>
        </article>
      </aside>

      <section className="record-section">
        <h2 id="odi-comparisons">ODI batting comparisons</h2>
        <nav className="tabs" aria-label="Filter comparison leaders">
          {([undefined, "Virat", "Sachin"] as const).map((option) => (
            <Link key={option ?? "both"} href={"/achievements?format=ODI" + (option ? "&leader=" + option : "")}
              aria-current={leader === option ? "page" : undefined}>
              {option ? option + " leads" : "All comparisons"}
            </Link>
          ))}
        </nav>
        <MetricsTable title="Batting, boundaries and streaks" rows={battingMetrics} leader={leader} />
        <MetricsTable title="India win rates" rows={impactMetrics} leader={leader} />
        {splitTables.map(({ title, rows }) => <MetricsTable key={title} title={title} rows={rows} leader={leader} />)}
        <p className="note">Win rates include ties and no-results when a player batted. Consecutive innings skip matches in which the player did not bat. Boundary share measures scoring style.</p>
      </section>

      {complete && <section className="record-section">
        <h2 id="odi-milestones">Innings to each ODI run milestone</h2>
        <div className="scroll"><table className="record-table">
          <thead><tr><th scope="col">Runs</th><th scope="col">Sachin</th><th scope="col">Virat</th><th scope="col">Reached faster</th></tr></thead>
          <tbody>{marks.map((mark) => {
            const s = milestones[0].get(mark), v = milestones[1].get(mark);
            return <tr key={mark}><th scope="row">{display(mark)}</th>
              {[s, v].map((hit, i) => <td key={players[i]}>{hit
                ? <Link href={scoreLink(hit.row)}>{hit.innings} innings<small>{hit.row.date}</small></Link> : "—"}</td>)}
              <td>{s && v ? s.innings === v.innings ? "Level" : s.innings < v.innings
                ? `Sachin by ${v.innings - s.innings}` : `Virat by ${s.innings - v.innings}` : "—"}</td>
            </tr>;
          })}</tbody>
        </table></div>
        <h3>ODI hundreds timeline</h3>
        <div className="scroll"><table className="record-table">
          <thead><tr><th scope="col">Career hundred</th><th scope="col">Sachin</th><th scope="col">Virat</th></tr></thead>
          <tbody>{centuryMarks.map((mark) => <tr key={mark}><th scope="row">{mark}</th>
            {hundreds.map((rows, i) => {
              const hit = rows[mark - 1];
              return <td key={players[i]}>{hit ? <Link href={scoreLink(hit)}>
                {hit.runs}{hit.out ? "" : "*"} vs {hit.opposition}
                <small>{hit.date} · ODI batting innings {career[i].indexOf(hit) + 1}</small>
              </Link> : "—"}</td>;
            })}
          </tr>)}</tbody>
        </table></div>
      </section>}

      <section className="record-section">
        <h2 id="odi-world-cups">ODI World Cup editions</h2>
        <div className="scroll"><table className="record-table">
          <thead><tr><th scope="col">Edition</th><th scope="col">Sachin</th><th scope="col">Virat</th></tr></thead>
          <tbody>{editionStats.map(({ edition, stats }) => <tr key={edition}>
            <th scope="row">{edition}</th>
            {stats.map((s, i) => <td key={players[i]}>{s.innings
              ? <><strong>{display(s.runs)} runs</strong><small>{s.innings} innings · {s.hundreds} hundreds · {display(s.average, 2)} avg</small></>
              : "—"}</td>)}
          </tr>)}</tbody>
        </table></div>
      </section>

      <section className="record-section">
        <h2 id="odi-opposition">ODI records by opposition</h2>
        <div className="scroll"><table className="record-table">
          <thead><tr><th scope="col">Opposition</th><th scope="col">Sachin</th><th scope="col">Virat</th><th scope="col">More hundreds</th></tr></thead>
          <tbody>{opponents.map(([opposition, rows]) => {
            const stats = pair((p) => odiBatting(rows.filter((r) => r.player === p)));
            return <tr key={opposition}><th scope="row">{opposition}</th>
              {stats.map((s, i) => <td key={players[i]}>{s.innings
                ? <><strong>{s.hundreds} hundreds</strong><small>{display(s.runs)} runs / {s.innings} innings · {display(s.average, 2)} avg</small></>
                : "—"}</td>)}
              <td>{leaderOf(pair((_, i) => stats[i].innings ? stats[i].hundreds : null))}</td>
            </tr>;
          })}</tbody>
        </table></div>
      </section>
    </div>
  );
}
