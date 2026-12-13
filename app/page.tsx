import { MetricDuel } from "@/components/MetricDuel";
import Image from "next/image";
import { CareerRadar } from "@/components/CareerRadar";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, ChartNoAxesColumnIncreasing, Medal, Trophy } from "lucide-react";
import { ImpactComparison } from "@/components/ImpactComparison";
import { HomeProgress } from "@/components/HomeProgress";
import { Comparison } from "@/components/Comparison";
import { careerCutoff, entries, formats, full, latestMatch, players, summary, updated } from "@/lib/data";


export const metadata = { alternates: { canonical: "/" } };

const measures = [
  ["Hundreds", "hundreds"],
  ["Runs", "runs"],
  ["Sixes", "sixes"],
] as const;


// Dated, externally sourced milestones; not live career totals.
const recordGroups = [
  { player: "Sachin Tendulkar", records: [
    ["100", "International centuries", "Career record across formats", "https://www.icc-cricket.com/hall-of-fame/hall-of-famers/hall-of-famer-sachin-tendulkar"],
    ["664", "International appearances", "Career record across formats", "https://www.icc-cricket.com/hall-of-fame/hall-of-famers/hall-of-famer-sachin-tendulkar"],
    ["18,426", "ODI career runs", "Career record", "https://www.sportsadda.asia/cricket/features/odi-cricket-records-the-biggest-numbers-in-the-50-over-game/"],
    ["1,894", "ODI runs in a calendar year", "1998 · 34 matches", "https://www.bcci.tv/news/article/200-sachin-tendulkar-facts"],
    ["6", "World Cup centuries", "Career tally", "https://www.icc-cricket.com/tournaments/cricketworldcup/news/sachin-tendulkar-icc-cricket-world-cup-record-breaker"],
  ] },
  { player: "Virat Kohli", records: [
    ["15,000", "Fastest to 15,000 ODI runs", "27 Sep 2026 · 303 innings · surpassed Sachin", "https://www.icc-cricket.com/news/virat-kohli-scales-another-remarkable-odi-record"],
    ["7,000", "First to 7,000 home ODI runs", "27 Sep 2026 · surpassed Sachin's 6,976", "https://indianexpress.com/article/sports/cricket/ind-vs-wi-virat-kohli-55th-odi-century-all-records-broken-10896797/"],
    ["50", "First to 50 ODI centuries", "15 Nov 2023 · surpassed Sachin's 49", "https://www.icc-cricket.com/news/virat-kohli-scales-another-remarkable-odi-record"],
    ["28,000", "Fastest to 28,000 international runs", "Jan 2026 · surpassed Sachin", "https://indianexpress.com/article/sports/cricket/virat-kohli-fastest-28000-runs-breaks-sachin-tendulkar-record-ind-vs-nz-10466833/"],
    ["30", "ODI chase centuries", "27 Sep 2026 · record at that date", "https://www.newsbytesapp.com/news/sports/virat-kohli-has-clocked-these-numbers-in-odi-run-chases/story"],
    ["25", "Centuries in successful ODI chases", "27 Sep 2026 · record at that date", "https://indianexpress.com/article/sports/cricket/ind-vs-wi-match-live-score-india-vs-west-indies-1st-odi-cricket-live-updates-10895814/"],
    ["10", "ODI centuries against West Indies", "27 Sep 2026 · equalled own single-opponent record", "https://indianexpress.com/article/sports/cricket/ind-vs-wi-virat-kohli-55th-odi-century-all-records-broken-10896797/"],
  ] },
];

function RecordBook() {
  return (
    <section id="record-book" className="wrap event-index" aria-labelledby="record-book-title">
      <h2 id="record-book-title">The record book</h2>
      <p className="note">Historic milestones and records surpassed. Figures are dated snapshots, not live totals. Each entry links to its evidence.</p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {recordGroups.map(({ player, records }) => (
          <article className="surface p-4" key={player}>
            <h3 className="mb-3 font-semibold">{player}</h3>
            <div className="divide-y divide-current/10">
              {records.map(([value, label, detail, source]) => (
                <a key={label} href={source} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-3">
                  <strong className="min-w-20 text-xl tabular-nums">{value}</strong>
                  <span className="flex-1"><b>{label}</b><small className="note block">{detail}</small></span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TournamentIndex() {
  const events = [
    ["ODI World Cups", "Runs and hundreds by edition", "/achievements?format=ODI#odi-world-cups", Trophy],
    ["T20 World Cups", "Batting from group stage to final", "/achievements?format=T20I#edition-batting", Trophy],
    ["World Test Championship", "Cycle records and ranking maces", "/tournaments#test-cycles", Medal],
    ["IPL seasons", "Season totals and batting peaks", "/achievements?format=IPL#edition-batting", ChartNoAxesColumnIncreasing],
    ["Champions Trophy", "Batting by tournament edition", "/tournaments?event=champions", Trophy],
  ] as const;
  return (
    <section className="wrap event-index">
      <h2>By competition</h2>
      <div className="event-grid">
        {events.map(([name, detail, href, Icon]) => (
          <Link key={name} href={href}>
            <div className="event-icons">
              <Icon size={19} aria-hidden="true" />
              <ArrowUpRight size={16} aria-hidden="true" />
            </div>
            <strong>{name}</strong>
            <small>{detail}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const careers = { Sachin: summary("Sachin", "International"), Virat: summary("Virat", "International") };
  const rateAxis = careers.Sachin.strike === null || careers.Virat.strike === null
    ? ["Innings", "innings"] as const : ["Strike rate", "strike"] as const;
  const axes = ([["Runs", "runs"], ["Centuries", "hundreds"], ["Average", "average"],
    rateAxis, ["Fifties", "fifties"]] as const).flatMap(([label, key]) => {
    const sachin = careers.Sachin[key];
    const virat = careers.Virat[key];
    return sachin === null || virat === null ? [] : [{ label, sachin, virat }];
  });
  const choices = (["International", ...formats] as const).map((format) => {
    const sachin = summary("Sachin", format);
    const virat = summary("Virat", format);
    return {
      format,
      cutoff: careerCutoff(format),
      measures: measures.flatMap(([label, key]) => {
        const a = sachin[key];
        const b = virat[key];
        return a === null || b === null ? [] : [{ label, sachin: a, virat: b }];
      }),
    };
  });

  return (
    <div className="home">
      <div className="wrap cover-tools">
        <section className="cover" aria-labelledby="home-title">
          <h1 id="home-title" className="sr-only">Sachin vs Virat</h1>
          {players.map((player, i) => {
            const career = careers[player];
            return (
              <article key={player} className={"career-card career-" + i}>
                <Link href={"/explorer?player=" + player} aria-label={"Explore " + full[player] + " innings"}
                  className={"cover-side cover-" + i}>
                  <div className="cover-caption">
                    <small><span className="career-status">{i ? "Active" : "Retired"}</span> · {i ? "2008–present" : "1989–2013"}</small>
                    <h2 className="cover-name">{player} <em>{i ? "Kohli" : "Tendulkar"}</em></h2>
                  </div>
                  <div className="portrait-frame">
                    <Image src={"/players/" + player.toLowerCase() + "-portrait.png"} alt=""
                      width={i ? 922 : 810} height={i ? 802 : 1188} unoptimized loading="eager" className="hero-portrait" />
                  </div>
                </Link>
                <div className="career-line">
                  <p>International career</p>
                  <dl>
                    <div><dt>Runs</dt><dd>{career.runs.toLocaleString("en-US")}</dd></div>
                    <div><dt>Centuries</dt><dd>{career.hundreds}</dd></div>
                    <div><dt>Batting avg</dt><dd>{career.average?.toFixed(2) ?? "—"}</dd></div>
                  </dl>
                </div>
              </article>
            );
          })}
          <CareerRadar axes={axes} />
        </section>
        <MetricDuel choices={choices} />
        <div className="cover-links">
          <span><CalendarDays size={16} aria-hidden="true" /> Latest match <time dateTime={latestMatch}>{latestMatch}</time></span>
          <Link href="/achievements">Explore all records <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <RecordBook />
      <TournamentIndex />
      <div className="wrap impact-wrap"><ImpactComparison /></div>

      <div className="wrap homegrid">
        <Comparison short />
        <aside className="surface archive-card">
          <div className="sectionhead"><h2>Century ledger</h2></div>
          <div className="pair">
            {players.map((player) => (
              <div key={player}>
                <strong>{summary(player, "International").hundreds}</strong>
                <span>{full[player]}</span>
              </div>
            ))}
          </div>
          <Link className="button" href="/centuries">Explore the centuries</Link>
          <h3>Latest Virat innings</h3>
          {entries.filter((r) => r.player === "Virat").slice(-3).reverse().map((r) => (
            <Link className="recent" key={r.id} href={"/innings/" + encodeURIComponent(r.id)}>
              <b>{r.runs}{!r.out && "*"}</b>
              <span>vs {r.opposition}<small>{r.date} · {r.format}</small></span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
          <p className="note">Archive refreshed {updated.slice(0, 10)} UTC. <Link href="/coverage">Coverage</Link></p>
        </aside>
      </div>
      <HomeProgress />
    </div>
  );
}
