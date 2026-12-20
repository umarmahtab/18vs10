"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { records, benchmarkIds, type CricketRecord } from "@/lib/record-book";
const formats = ["All","International","Test","ODI","T20I","IPL","Domestic"];
const views = ["All records","Records surpassed","Sachin benchmarks","Other achievements"] as const;
type View = (typeof views)[number];
type Progress = Record<string,{sachin:number;virat:number;through:string}>;
export function RecordArchive({progress={}}:{progress?:Progress}) {
  const [player, setPlayer] = useState("All");
  const [format, setFormat] = useState("All");
  const [view, setView] = useState<View>("All records");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("Newest");
  const scoped=records.filter(r=>format==="All"||r.format===format);
  const isBenchmark=(r:CricketRecord)=>benchmarkIds.includes(r.id)&&(!progress[r.id]||progress[r.id].virat<progress[r.id].sachin);
  const forView=(r:CricketRecord,v:View)=>v==="All records"||v==="Records surpassed"&&r.status==="Surpassed Sachin"||v==="Sachin benchmarks"&&isBenchmark(r)||v==="Other achievements"&&r.status!=="Surpassed Sachin"&&!isBenchmark(r);
  const categories=["All",...Array.from(new Set(scoped.map(r=>r.category))).sort()];
  const found=scoped.filter(r=>forView(r,view)&&(player==="All"||r.player===player)&&(category==="All"||r.category===category)&&[r.title,r.detail,r.value,r.previous,r.player,r.category,r.date,r.format].join(" ").toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>order==="Oldest"?a.date.localeCompare(b.date):b.date.localeCompare(a.date)||a.title.localeCompare(b.title));
  const reset=()=>{setPlayer("All");setFormat("All");setView("All records");setCategory("All");setQuery("");setOrder("Newest")};
  return <>
    <p className="lede">Explore the two careers through documented milestones, records surpassed and benchmarks that remain ahead.</p>
    <div className="record-toolbar">
      <div className="record-tab-label">Format</div>
      <div className="record-tabs format-tabs" role="group" aria-label="Record format">{formats.map(f=><button key={f} type="button" aria-pressed={format===f} onClick={()=>{setFormat(f);setCategory("All")}}>{f==="All"?"All formats":f}</button>)}</div>
      <div className="record-tab-label">Browse by achievement</div>
      <div className="record-tabs view-tabs" role="group" aria-label="Record view">{views.map(v=><button key={v} type="button" aria-pressed={view===v} onClick={()=>{setView(v);setPlayer("All");setCategory("All")}}>{v}<small>{scoped.filter(r=>forView(r,v)).length}</small></button>)}</div>
    </div>
    {view==="Sachin benchmarks"&&<p className="note record-context">Sachin&apos;s selected benchmarks that Kohli has not surpassed. Test and T20I careers are complete, so those comparisons are final, not future targets. ODI and international totals may change.</p>}
    {(format==="T20I"||format==="IPL")&&<p className="note record-context">{format==="T20I"?"Sachin played only one T20I; the players had very different opportunities.":"IPL achievements are separate from international records."}</p>}
    <div className="surface record-filters">
      <label className="record-search">Search records<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search chases, centuries, venues…"/></label>
      <div className="record-filter-grid">
        <label>Player<select aria-label="Player" value={player} onChange={e=>setPlayer(e.target.value)}>{["All","Sachin","Virat"].map(p=><option key={p}>{p}</option>)}</select></label>
        <label>Category<select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
        <label>Order<select aria-label="Order" value={order} onChange={e=>setOrder(e.target.value)}>{["Newest","Oldest"].map(o=><option key={o}>{o}</option>)}</select></label>
      </div>
      <div className="record-filter-footer"><span role="status">{found.length} matching entries</span><button type="button" onClick={reset}>Reset filters</button></div>
    </div>
    <div className="record-grid">{found.map(r=><RecordCard key={r.id} record={r} benchmark={isBenchmark(r)} progress={progress[r.id]}/>)}</div>
    {!found.length&&<p className="surface p-4">No documented entries in this selection. Try all records or another format.</p>}
    <p className="note">Record entries are curated, not a score of which player is better. Historic records and reported milestones reflect their cited dates. A personal comparison is not necessarily a former world record. <Link href="/coverage">Data coverage</Link> · <Link href="/methodology">Methodology</Link></p>
  </>;
}
function RecordCard({record:r,benchmark,progress}:{record:CricketRecord;benchmark:boolean;progress?:Progress[string]}) {
  const active=r.format==="ODI"||r.format==="International";
  const gap=progress?Math.max(0,progress.sachin-progress.virat):null;
  return <article className={"surface record-card record-"+r.player.toLowerCase()}>
    <div className="record-meta"><span>{r.player} · {r.format}</span><span>{r.date}</span></div>
    <div className="record-value">{r.value}</div><h3>{r.title}</h3>
    <p>{r.detail}</p>
    {r.previous&&<p className="record-previous">{r.status==="Ahead of Sachin"?"Comparison: ":"Previous: "}{r.previous}</p>}
    {benchmark&&progress&&<div className="record-benchmark">
      <div><span>Sachin</span><strong>{progress.sachin.toLocaleString("en-US")}</strong></div><div><span>Virat</span><strong>{progress.virat.toLocaleString("en-US")}</strong></div>
      <small>{active?(gap!+1).toLocaleString("en-US")+" more to surpass":gap!.toLocaleString("en-US")+" difference · career complete"} · through {progress.through}</small>
    </div>}
    <div className="record-meta"><span>{benchmark?(active?"Sachin benchmark":"Final career benchmark"):r.status}</span><a href={r.source} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={13} aria-hidden="true"/></a></div>
  </article>;
}
