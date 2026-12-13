import { RecordPreview } from "@/components/RecordPreview";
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
      <RecordPreview />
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
