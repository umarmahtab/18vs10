import Link from "next/link";
import { notFound } from "next/navigation";
import { entries, full } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = entries.find(entry => entry.id === id);
  if (!row) return {};
  return {
    title: `${full[row.player]} ${row.runs}${row.out ? "" : "*"} vs ${row.opposition} (${row.format})`,
    description: `${full[row.player]}’s ${row.runs}${row.out ? "" : "*"} against ${row.opposition} on ${row.date} at ${row.venue}.`,
  };
}

export default async function InningsReference({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = entries.find(entry => entry.id === id);
  if (!row) notFound();
  const source = new URL(row.source);
  const cricsheet = source.hostname === "cricsheet.org";
  const sourceName = cricsheet ? "Cricsheet match data" : source.hostname === "doi.org" ? "Historical ODI dataset"
    : source.hostname.endsWith("wikipedia.org") ? "Published century list" : "Original reference · " + source.hostname;
  const fields = [
    ["Runs", row.runs + (row.out ? "" : "*")], ["Balls faced", row.balls],
    ["Fours", row.fours], ["Sixes", row.sixes], ["Match innings", row.innings],
    ["Dismissal", row.out ? row.dismissal : "Not out"], ["Team result", row.result],
  ] as const;
  return <article className="wrap route-page"><div className="route-mast">
    <nav aria-label="Breadcrumb" className="crumb">
      <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
      <Link href={{pathname:"/explorer",query:{player:row.player,format:row.format,from:row.date,to:row.date}}}>Match explorer</Link>{" "}
      <span aria-hidden="true">/</span> <span aria-current="page">Innings</span>
    </nav>
    <h1>{full[row.player]} vs {row.opposition}</h1>
    <p className="lede">{row.format} · {row.date} · {row.venue}</p>
  </div><h2>Batting innings</h2><div className="scroll"><table><tbody>{fields.map(([label,value]) =>
    <tr key={label}><th scope="row">{label}</th><td>{value ?? "Unrecorded"}</td></tr>)}</tbody></table></div>
    <h2>Source</h2><p><a className="text-link" href={cricsheet ? "https://cricsheet.org/" : row.source}>{sourceName}</a></p>
    {cricsheet && <p className="note">Match {row.id.split("-")[0]} · {source.pathname.split("/").pop()}. This innings was calculated from the recorded deliveries. <a href="https://cricsheet.org/format/json/">Cricsheet’s data format</a></p>}
    {row.resultSource && <p><a className="text-link" href={row.resultSource}>Match result reference</a></p>}
  </article>;
}
