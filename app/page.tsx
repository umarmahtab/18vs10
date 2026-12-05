import { MetricDuel } from "@/components/MetricDuel";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, ChartNoAxesColumnIncreasing, Medal, Trophy } from "lucide-react";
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
          {players.map((player, i) => (
            <Link href={"/explorer?player=" + player} aria-label={"Explore " + full[player] + " innings"}
              key={player} className={"cover-side cover-" + i}>
              <div className="cover-caption">
                <small>{i ? "2008–present" : "1989–2013"}</small>
                <span className="cover-name">{player}<em>{i ? "Kohli" : "Tendulkar"}</em></span>
                <span className="cover-action">Explore innings <ArrowUpRight size={15} aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
          <a className="cover-vs" href="#head-to-head" aria-label="Jump to head-to-head stats">
            <span aria-hidden="true">vs</span><ArrowDown size={14} aria-hidden="true" />
          </a>
        </section>
        <MetricDuel choices={choices} />
        <div className="cover-links">
          <span><CalendarDays size={16} aria-hidden="true" /> Latest match <time dateTime={latestMatch}>{latestMatch}</time></span>
          <Link href="/achievements">Explore all records <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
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
