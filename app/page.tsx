import { MetricDuel } from "@/components/MetricDuel";
import Link from "next/link";
import { ImpactComparison } from "@/components/ImpactComparison";
import { HomeProgress } from "@/components/HomeProgress";
import { Comparison } from "@/components/Comparison";
import { careerCutoff, entries, formats, full, latestMatch, players, summary, updated } from "@/lib/data";


export const metadata = { alternates: { canonical: "/" } };

function TournamentIndex() {
  const events = [
    ["ODI World Cups", "Runs and hundreds by edition", "/achievements?format=ODI#odi-world-cups"],
    ["T20 World Cups", "Batting from group stage to final", "/achievements?format=T20I#edition-batting"],
    ["World Test Championship", "Cycle records and ranking maces", "/tournaments#test-cycles"],
    ["IPL seasons", "Season totals and batting peaks", "/achievements?format=IPL#edition-batting"],
    ["Champions Trophy", "Batting by tournament edition", "/tournaments?event=champions"],
  ];
  return <section className="wrap event-index"><h2>By competition</h2><div>{events.map(([name,detail,href]) =>
    <Link key={name} href={href}><strong>{name}</strong><small>{detail}</small><span aria-hidden="true">↗</span></Link>)}</div></section>;
}

export default function Home() {
  return (
    <>
      <section className="cover" aria-labelledby="home-title">
        <h1 id="home-title" className="sr-only">Sachin vs Virat</h1>
        {players.map((player,i) => <Link href={"/explorer?player=" + player} aria-label={"Explore " + full[player] + " innings"} key={player} className={"cover-side cover-" + i}>
          <div className="cover-caption">
            <small>{i ? "2008–present" : "1989–2013"}</small>
            <h2>{player}<em>{i ? "Kohli" : "Tendulkar"}</em></h2>
            <span>Explore innings ↗</span>
          </div>
        </Link>)}
        <span className="cover-vs" aria-hidden="true">vs</span>
      </section>
      <div className="wrap cover-tools">
        <MetricDuel choices={formats.map(format => ({ format, cutoff: careerCutoff(format), measures: ([{label:"Hundreds", key:"hundreds"}, {label:"Runs", key:"runs"}, {label:"Sixes", key:"sixes"}] as const)
          .flatMap(({label,key}) => {
            const sachin = summary("Sachin",format)[key], virat = summary("Virat",format)[key];
            return sachin === null || virat === null ? [] : [{label,sachin,virat}];
          }) }))} />
        <div className="cover-links"><span>Latest match <time>{latestMatch}</time></span><Link href="/achievements">Explore all records →</Link></div>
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
            <Link className="recent" key={r.id} href={{
              pathname: "/explorer", query: { player: r.player, format: r.format, from: r.date, to: r.date },
            }}>
              <b>{r.runs}{!r.out && "*"}</b>
              <span>vs {r.opposition}<small>{r.date} · {r.format}</small></span>
            </Link>
          ))}
          <p className="note">Archive refreshed {updated.slice(0, 10)} UTC. <Link href="/coverage">Coverage</Link></p>
        </aside>
      </div>
      <HomeProgress />
    </>
  );
}
