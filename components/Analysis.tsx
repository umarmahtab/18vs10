import { Captaincy, Domestic } from "./ReferenceTables";
import Link from "next/link";
import { recordedRows, formats, players, summary, cutoff } from "@/lib/data";
import { display, rate, total, group } from "@/analytics/stats";
import { bestWindow, battingSummary } from "@/analytics/windows";
import { Ledger } from "./Ledger";
import { OdiRecords } from "./OdiRecords";
import { FormatRecords } from "./FormatRecords";
import { InternationalHonours } from "./InternationalHonours";
import { RankingMaces, TestChampionship } from "./TestChampionship";
import type { Section } from "@/lib/site";

type Params = Record<string, string | string[] | undefined>;
function tournamentName(row: (typeof recordedRows)[number]) {
  const name = row.competition ?? row.format;
  if (/champions trophy/i.test(name)) return "Champions Trophy";
  if (/world test championship/i.test(name)) return "World Test Championship";
  if (/world cup/i.test(name)) return row.format === "ODI" ? "ODI World Cup" : "T20 World Cup";
  return name;
}
export const analysisSections = [
  "advanced",
  "era",
  "knockouts",
  "tournaments",
  "achievements",
  "captaincy",
  "domestic",
  "coverage",
] as const;
export function Analysis({
  section,
  params,
}: {
  section: Section;
  params: Params;
}) {
  const format = formats.find((f) => f === params.format) ?? "ODI";
  const rows = recordedRows
    .filter((r) => r.format === format)
    .sort((a, b) => a.date.localeCompare(b.date));
  const grouped = players.map((p) => rows.filter((r) => r.player === p));
  const filters = (
    <nav className="tabs" aria-label="Analysis format">
      {formats.map((f) => (
        <Link
          href={"/" + section + "?format=" + f}
          aria-current={f === format ? "page" : undefined}
          key={f}
        >
          {f}
        </Link>
      ))}
    </nav>
  );
  if (section === "coverage")
    return (
      <>
        <p className="lede">
          Career baselines through {cutoff}. Compare each player’s imported
          batting innings with their recorded career innings. The dates show
          the earliest and latest imported starts and can include gaps.
        </p>
        <div className="scroll"><table>
          <thead>
            <tr>
              <th>Format</th>
              <th>Player</th>
              <th>Imported / career innings</th>
              <th>First match start</th>
              <th>Last match start</th>
            </tr>
          </thead>
          <tbody>
            {formats.flatMap((f) => players.map((p) => {
              const dates = recordedRows.filter((r) => r.format === f && r.player === p)
                .map((r) => r.date).sort();
              return (
                <tr key={f + p}>
                  <td>{f}</td>
                  <th scope="row">{p}</th>
                  <td>{dates.length} / {summary(p, f).innings}</td>
                  <td>{dates[0] ?? "Awaiting scorecards"}</td>
                  <td>{dates.at(-1) ?? "Awaiting scorecards"}</td>
                </tr>
              );
            }))}
          </tbody>
        </table></div>
        <p className="note">
          The separately sourced century index and selected recent innings are
          searchable in the match explorer.
        </p>
        <Link href="/methodology">Source register →</Link>
      </>
    );
  if (section === "domestic") return <Domestic />;
  if (section === "captaincy") return <><Captaincy /><RankingMaces /></>;
  if (section === "achievements")
    return (
      <>
        {filters}
        {format === "ODI" && <OdiRecords leader={params.leader === "Virat" || params.leader === "Sachin" ? params.leader : undefined} />}
        {format === "IPL" && <IplPeak grouped={grouped} />}
        {format !== "ODI" && <FormatRecords format={format} grouped={grouped} />}
        {format === "Test" && <TestChampionship />}
        <h2>{format} career totals</h2>
        <div className="scroll"><table>
          <thead>
            <tr>
              <th>Player</th>
              <th>Career runs</th>
              <th>Centuries</th>
              <th>Highest score</th>
              <th>Average</th>
              <th>Strike rate</th>
              <th>Sixes</th>
              <th>Recorded match awards*</th>
            </tr>
          </thead>
          <tbody>
            {players.map((p, i) => {
              const s = summary(p, format);
              return (
                <tr key={p}>
                  <th>{p}</th>
                  <td>{display(s.runs)}</td>
                  <td>{s.hundreds}</td>
                  <td>{s.highest}</td>
                  <td>{display(s.average, 2)}</td>
                  <td>{display(s.strike, 2)}</td>
                  <td>{display(s.sixes)}</td>
                  <td>
                    {grouped[i].length
                      ? new Set(
                          grouped[i]
                            .filter((r) => r.award)
                            .map((r) => r.date),
                        ).size
                      : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table></div>
        <p className="note">
          *Player of the Match awards in imported batting scorecards. Awards in
          matches without a batting appearance are outside this count.
        </p>
        <InternationalHonours />
      </>
    );
  if (section === "knockouts" || section === "tournaments") {
    const championsOnly = section === "tournaments" && params.event === "champions";
    const championsDates = [
      ["1998-10-24","1998-11-01"], ["2000-10-03","2000-10-15"], ["2002-09-12","2002-09-30"],
      ["2004-09-10","2004-09-25"], ["2006-10-07","2006-11-05"], ["2009-09-22","2009-10-05"],
      ["2013-06-06","2013-06-23"], ["2017-06-01","2017-06-18"], ["2025-02-19","2025-03-09"],
    ];
    const isChampions = (r: (typeof recordedRows)[number]) => r.format === "ODI" && (
      /champions trophy/i.test(r.competition ?? "") || championsDates.some(([a,b]) => a <= r.date && r.date <= b));
    const list = recordedRows.filter((r) =>
      section === "knockouts"
        ? /final|eliminator|qualifier|playoff/i.test(r.stage ?? "")
        : isChampions(r) || (!championsOnly && /world cup|world twenty20|world t20|world test championship/i.test(
            r.competition ?? "",
          )),
    );
    return (
      <>
        {section === "tournaments" && <><nav className="tabs" aria-label="World Cup editions">
          <Link href="/achievements?format=ODI#odi-world-cups">ODI World Cups</Link>
          <Link href="/achievements?format=T20I#edition-batting">T20 World Cups</Link>
          <Link href="/tournaments#test-cycles">World Test Championship</Link>
          <Link href="/tournaments?event=champions">Champions Trophy</Link>
        </nav>{championsOnly ? <h2>Champions Trophy editions</h2> : <TestChampionship />}</>}
        <p className="lede">
          {section === "knockouts"
            ? "Includes quarter-finals, semi-finals, finals, eliminators and qualifiers where the source supplies the stage."
            : "ICC tournament innings from imported scorecards, grouped by competition and calendar year."}
        </p>
        {[
          ...group(
            list,
            (r) => (isChampions(r) ? "Champions Trophy" : tournamentName(r)) + " · " + r.date.slice(0, 4),
          ),
        ].sort(([left], [right]) => left.localeCompare(right)).map(([k, a]) => (
          <details key={k}>
            <summary>
              {k} · {a.length} innings
            </summary>
            <div className="scroll"><table>
              <thead><tr><th>Batter</th><th>Innings</th><th>Runs</th><th>Average</th><th>100s</th></tr></thead>
              <tbody>{players.map((player) => {
                const rows = a.filter((r) => r.player === player);
                const stats = battingSummary(rows);
                return <tr key={player}>
                  <th scope="row">{player}</th><td>{rows.length}</td>
                  <td>{display(stats.runs)}</td><td>{display(stats.average, 2)}</td>
                  <td>{rows.length ? rows.filter((r) => r.runs >= 100).length : "—"}</td>
                </tr>;
              })}</tbody>
            </table></div>
            <Ledger records={a} />
          </details>
        ))}
        {!list.length && (
          <p>Awaiting scorecards with verified tournament metadata.</p>
        )}
      </>
    );
  }
  return (
    <>
      {filters}
      <p className="lede">
        {section === "era"
          ? "Compare each batter with the other batters who played in the same team innings. The index is 100 when their rates are equal."
          : "Peak scoring windows use consecutive innings in the selected archive. Missing matches can break the correspondence with a complete career sequence."}{" "}
        <Link href="/coverage">Check coverage ↗</Link>
      </p>
      {section === "era" ? (
        <>
          <div className="scroll"><table>
            <thead>
              <tr>
                {[
                  "Player",
                  "Innings",
                  "Average index",
                  "Strike rate index",
                  "Team runs contributed",
                ].map((s) => (
                  <th key={s}>{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {players.map((p, i) => {
                const a = grouped[i].filter(
                  (r) =>
                    r.peerRuns !== null &&
                    r.peerBalls !== null &&
                    r.peerOuts !== null,
                );
                const own = battingSummary(a);
                const peerRuns = total(a.map((r) => r.peerRuns));
                return (
                  <tr key={p}>
                    <th>{p}</th>
                    <td>{a.length}</td>
                    <td>
                      {display(
                        rate(
                          own.average,
                          rate(peerRuns, total(a.map((r) => r.peerOuts))),
                          100,
                        ),
                        1,
                      )}
                    </td>
                    <td>
                      {display(
                        rate(
                          own.strike,
                          rate(peerRuns, total(a.map((r) => r.peerBalls)), 100),
                          100,
                        ),
                        1,
                      )}
                    </td>
                    <td>
                      {display(
                        rate(own.runs, total(a.map((r) => r.teamRuns)), 100),
                        1,
                      )}
                      %
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table></div>
          <p className="note">
            Average index = 100 × player average ÷ teammate average. Strike rate
            index uses runs per 100 balls. Both pool runs and denominators
            before division. The peer population includes every other batter in
            those innings. Batting position, team strength and selection affect
            this comparison.
          </p>
        </>
      ) : (
        <>
          <h2>Most runs in consecutive recorded innings</h2>
          <div className="scroll"><table>
            <thead>
              <tr>
                <th>Window</th>
                {players.map((p) => (
                  <th key={p}>{p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[10, 25, 50, 100].map((n) => (
                <tr key={n}>
                  <th>{n} innings</th>
                  {grouped.map((a, i) => {
                    const window = bestWindow(a, n);
                    return (
                      <td key={i}>
                        {window ? (
                          <>
                            <b>{display(window.runs)}</b>
                            <br />
                            {window.start} – {window.end}
                          </>
                        ) : (
                          "Insufficient innings"
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table></div>
          <h3>Latest ten recorded innings</h3>
          <div className="scroll"><table>
            <thead>
              <tr>
                <th>Player</th>
                <th>Window</th>
                <th>Runs</th>
                <th>Average</th>
                <th>Strike rate</th>
              </tr>
            </thead>
            <tbody>
              {grouped.map((a, i) => {
                const recent = a.slice(-10);
                const s = battingSummary(recent);
                return (
                  <tr key={i}>
                    <th>{players[i]}</th>
                    <td>{recent.length} innings</td>
                    <td>{display(s.runs)}</td>
                    <td>{display(s.average, 2)}</td>
                    <td>{display(s.strike, 2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table></div>
        </>
      )}
    </>
  );
}

function IplPeak({ grouped }: { grouped: (typeof recordedRows)[] }) {
  const peaks = grouped.map((rows) => [...group(rows, (r) => r.date.slice(0, 4))]
    .map(([season, innings]) => ({ season, innings: innings.length, ...battingSummary(innings),
      hundreds: innings.filter((r) => r.runs >= 100).length }))
    .sort((a, b) => (b.runs ?? 0) - (a.runs ?? 0))[0]);
  return <section className="record-section">
    <h2>Best IPL batting seasons by runs</h2>
    <div className="scroll"><table className="record-table">
      <thead><tr><th scope="col">Player</th><th scope="col">Season</th><th scope="col">Runs</th><th scope="col">Innings</th><th scope="col">Hundreds</th></tr></thead>
      <tbody>{players.map((player, i) => <tr key={player}>
        <th scope="row">{player}</th><td>{peaks[i]?.season ?? "—"}</td>
        <td>{display(peaks[i]?.runs ?? null)}</td><td>{peaks[i]?.innings ?? "—"}</td><td>{peaks[i]?.hundreds ?? "—"}</td>
      </tr>)}</tbody>
    </table></div>
    <p className="note">
      The IPL awarded the Orange Cap to Tendulkar in 2010 and Kohli in 2016.{" "}
      <a href="https://www.iplt20.com/news/article/ipl-awards-2017">IPL awards archive</a>
    </p>
  </section>;
}
