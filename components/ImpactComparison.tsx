import Link from "next/link";
import type { CSSProperties } from "react";
import titles from "@/data/icc-titles.json";
import {
  recordedRows,
  internationalHundreds,
  players,
  summary,
  careerCutoff,
  cutoff,
  type Entry,
} from "@/lib/data";
import { display, rate, total } from "@/analytics/stats";
import { ImpactPanels } from "./ImpactPanels";

type Pair = [number | null, number | null];
function pair<T>(fn: (player: (typeof players)[number]) => T): [T, T] {
  return [fn("Sachin"), fn("Virat")];
}

function Metric({
  title,
  values,
  detail,
  percent = false,
  digits = 0,
  sample = false,
}: {
  title: string;
  values: Pair;
  detail?: [string, string];
  percent?: boolean;
  digits?: number;
  sample?: boolean;
}) {
  const [s, v] = values;
  const scale = percent ? 100 : Math.max(s ?? 0, v ?? 0, 1);
  const leader =
    s === null || v === null
      ? ""
      : s === v
        ? "Level"
        : (s > v ? "Sachin" : "Virat") + " leads";
  return (
    <section className="duel-row">
      <div className="duel-title">
        <h4>{title}</h4>
        {leader && (
          <span className={s === v ? "" : s! > v! ? "lead-sachin" : "lead-virat"}>
            {leader}
            {sample && " in sample"}
          </span>
        )}
      </div>
      <div className="duel-values">
        {values.map((n, i) => (
          <div className="duel-side" key={players[i]}>
            {percent && n !== null && (
              <div className="duel-ring" aria-hidden="true" style={{ "--fill": n + "%" } as CSSProperties} />
            )}
            <div className="duel-number">
              <span className="duel-player">{players[i]}</span>
              <strong>{display(n, digits)}{percent && n !== null && "%"}</strong>
              {detail && <small>{detail[i]}</small>}
            </div>
            {!percent && <div className="duel-track" aria-hidden="true">
              <i style={{ width: (100 * (n ?? 0)) / scale + "%" }} />
            </div>}
          </div>
        ))}
      </div>
    </section>
  );
}

const won = (r: Entry) => /^Won\b/.test(r.result ?? "");
const lost = (r: Entry) => /^Lost\b/.test(r.result ?? "");

export function ImpactComparison({ battingFormat = "International" }: {
  battingFormat?: "International" | "ODI";
}) {
  const odi = recordedRows.filter((r) => r.format === "ODI");
  const hundreds = internationalHundreds.filter((r) => r.format === "ODI");
  const fifties = odi.filter((r) => r.runs >= 50 && r.runs < 100);
  const chases = odi.filter((r) => r.innings === 2);
  const victories = chases.filter(won);
  const count = (rows: Entry[]) =>
    pair((p) => rows.filter((r) => r.player === p).length);
  const career = pair((p) => summary(p, "ODI"));
  const batting = pair((p) => summary(p, battingFormat));
  const sampleThrough = odi.at(-1)?.date;
  const odiThrough = careerCutoff("ODI");
  const chaseSample = !career.every((s, i) =>
    s.innings === count(odi.filter((r) => r.innings !== null && r.result !== null))[i],
  );
  const centuriesSample = !career.every((s, i) =>
    s.hundreds === count(hundreds.filter((r) => r.innings !== null && r.result !== null))[i],
  );
  const chaseWins = count(victories);
  const chaseTotals = count(chases.filter((r) => r.result !== null));
  const leaders = [
    { label: "ODI runs", values: pair((p) => summary(p, "ODI").runs) },
    { label: "ODI hundreds", values: pair((p) => summary(p, "ODI").hundreds) },
    { label: "Hundreds in winning chases", values: count(hundreds.filter((r) => r.innings === 2 && won(r))), sample: centuriesSample },
    { label: "ODI chase win rate", values: pair((p) => {
      const i = players.indexOf(p);
      return rate(chaseWins[i], chaseTotals[i], 100);
    }), percent: true, sample: chaseSample },
    { label: "Senior ICC titles", values: pair((p) => titles.filter((t) => t.players.includes(p)).length) },
  ];
  const winRate = (title: string, rows: Entry[], sample: boolean, expected?: Pair) => {
    const eligible = rows.filter((r) => r.result !== null);
    const wins = count(eligible.filter(won)),
      matches = count(eligible);
    return (
      <Metric
        title={title}
        values={[
          rate(wins[0], matches[0], 100),
          rate(wins[1], matches[1], 100),
        ]}
        percent
        digits={1}
        sample={sample}
        detail={pair((p) => {
          const i = players.indexOf(p);
          return wins[i] + " wins / " + matches[i] + " matches" +
            (expected && sample ? " · " + matches[i] + " of " + expected[i] + " career scores" : "");
        })}
      />
    );
  };
  const sampleNote = (
    <p className="note">
      {chaseSample ? "Scorecard sample" : "Full ODI batting careers"} through {sampleThrough}. Sachin {count(odi)[0]}/{career[0].innings} innings.
      Virat {count(odi)[1]}/{career[1].innings}.{" "}
      <a href="https://cricsheet.org/downloads/">Cricsheet</a>, the{" "}
      <a href="https://doi.org/10.5281/zenodo.11581222">Sadekar et al. archive</a> and reviewed scorecards.{" "}
      <Link href="/coverage">See coverage</Link>
    </p>
  );
  const panels = [
    <div key="impact">
      <h3>How often did India win?</h3>
      {winRate("When he scored 100+ · ODI", hundreds,
        career.some((s, i) => s.hundreds !== count(hundreds.filter((r) => r.result !== null))[i]),
        [career[0].hundreds, career[1].hundreds])}
      {winRate(
        "When he scored 50–99 · ODI",
        fifties,
        career.some((s, i) => s.fifties !== count(fifties.filter((r) => r.result !== null))[i]),
        [career[0].fifties, career[1].fifties],
      )}
      <p className="note">
        Career cutoff {odiThrough}. The 100+ split uses the{" "}
        <Link href="/centuries?format=ODI">century index</Link> and scorecards.
        The 50–99 split uses scorecards. Ties and no-results count in the denominator.
      </p>
      {sampleNote}
    </div>,
    <div key="chases">
      <h3>Batting second in ODIs</h3>
      <Metric
        title="Centuries in chases"
        values={count(hundreds.filter((r) => r.innings === 2))}
        sample={centuriesSample}
        detail={pair((p) => career[players.indexOf(p)].hundreds + " career ODI hundreds")}
      />
      <Metric
        title="Centuries in successful chases"
        values={count(hundreds.filter((r) => r.innings === 2 && won(r)))}
        sample={centuriesSample}
        detail={pair((p) => hundreds.filter((r) => r.player === p && r.innings === 2).length + " hundreds batting second")}
      />
      <Metric
        title="Successful chases with a batting appearance"
        values={count(victories)}
        sample={chaseSample}
        detail={pair((p) => chases.filter((r) => r.player === p && r.result !== null).length + " chases with known outcomes")}
      />
      {winRate("Chase win rate · ODI", chases, chaseSample)}
      <Metric
        title="Runs in successful chases · ODI"
        values={pair((p) => {
          const rows = victories.filter((r) => r.player === p);
          return total(rows.map((r) => r.runs));
        })}
        sample={chaseSample}
        detail={pair((p) => victories.filter((r) => r.player === p).length + " winning chase innings")}
      />
      <Metric title="Not-out finishes in successful chases"
        values={count(victories.filter((r) => !r.out))} sample={chaseSample} />
      <p className="note">
        The <Link href="/centuries?format=ODI">ODI century index</Link> covers hundreds through {odiThrough}.
        Other chase figures use scorecards where the player batted second for India.
        India lost {count(chases.filter(lost))[0]} of Sachin’s and {count(chases.filter(lost))[1]} of Virat’s recorded chases.
        {" "}<Link href="/chases?format=ODI">Explore ODI chase innings</Link>
      </p>
      {sampleNote}
    </div>,
    <div key="batting">
      <h3>{battingFormat} batting</h3>
      {(["runs", "hundreds", "sixes", "average", "conversion"] as const).map(
        (key, i) => (
          <Metric
            key={key}
            title={
              [
                "Total runs",
                "Centuries",
                "Total sixes",
                "Batting average",
                "Fifty-to-century conversion",
              ][i]
            }
            values={[batting[0][key], batting[1][key]]}
            detail={key === "conversion" ? pair((p) => {
              const s = batting[players.indexOf(p)];
              return s.hundreds + " hundreds / " + (s.hundreds + s.fifties) + " scores of 50+";
            }) : key === "sixes" ? pair((p) => batting[players.indexOf(p)].innings + " career innings") : undefined}
            percent={key === "conversion"}
            digits={key === "average" || key === "conversion" ? 2 : 0}
          />
        ),
      )}
      <p className="note">
        Full career comparison through {careerCutoff(battingFormat)}.
        Calculated from complete batting records where available. Incomplete formats
        use career references through {cutoff} and verified later scorecards.
        {battingFormat === "International" && " Includes Tests, ODIs and T20Is."}{" "}
        <Link href="/methodology">Sources and calculations</Link>
      </p>
    </div>,
    <div key="trophies">
      <h3>Senior ICC trophies with India</h3>
      <Metric
        title="Team titles through the 2025 Champions Trophy"
        values={pair((p) => titles.filter((t) => t.players.includes(p)).length)}
      />
      <ul className="title-ledger">
        {titles.map((t) => (
          <li key={t.year}>
            <b>{t.year}</b>
            <a href={t.source}>
              {t.event}
              {t.shared && " (shared)"}
            </a>
            <span>{t.players.join(" & ")}</span>
          </li>
        ))}
      </ul>
      <p className="note">
        Winning squad members receive one title each. The 2002 trophy was shared
        with Sri Lanka. Career title ledger through the 2025 Champions Trophy
        for senior ICC tournaments. Each row links to its evidence.
      </p>
    </div>,
  ];
  return (
    <section className="impact-board" aria-labelledby="impact-heading">
      <div className="impact-head">
        <h2 id="impact-heading">Who leads where?</h2>
        <Link className="text-link" href="/achievements">All records →</Link>
      </div>
      <div className="lead-sheet">
        <fieldset className="leader-filter">
          <legend>Show leaders</legend>
          {["Both players", "Sachin leads", "Virat leads"].map((label, i) => <label key={label}>
            <input type="radio" name="leader-view" value={i} defaultChecked={i === 0} />
            <span>{label}</span>
          </label>)}
        </fieldset>
        <table>
          <thead><tr><th scope="col">Measure</th><th scope="col">Sachin</th><th scope="col">Virat</th></tr></thead>
          <tbody>{leaders.map(({ label, values, percent, sample }) => (
            <tr key={label}>
              <th scope="row">{label}{sample && <small>Scorecard sample</small>}</th>
              {values.map((value, i) => {
                const other = values[1 - i];
                const leads = value !== null && other !== null && value > other;
                return <td key={players[i]} className={leads ? "leader-cell lead-" + players[i].toLowerCase() : undefined}>
                  <span>{display(value, percent ? 1 : 0)}{percent && value !== null && "%"}</span>
                  {leads && <small>Leads</small>}
                </td>;
              })}
            </tr>
          ))}</tbody>
        </table>
        <p className="note">ODI scores through {odiThrough}. <Link href="/methodology">Sources and definitions</Link></p>
      </div>
      <ImpactPanels panels={panels} />
      <div className="impact-footer">
        <Link className="button" href="/achievements?format=ODI&leader=Virat">Explore Kohli’s ODI records and leads</Link>
      </div>
    </section>
  );
}
