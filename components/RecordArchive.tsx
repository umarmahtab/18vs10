"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { records, type CricketRecord } from "@/lib/record-book";
const choices = (key: "format" | "category" | "status") => ["All", ...Array.from(new Set(records.map(r => r[key]))).sort()];
export function RecordArchive() {
  const [player, setPlayer] = useState("All");
  const [format, setFormat] = useState("All");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("Newest");
  const found = records.filter(r => (player === "All" || r.player === player) && (format === "All" || r.format === format) && (category === "All" || r.category === category) && (status === "All" || r.status === status) && [r.title, r.detail, r.value, r.previous, r.player, r.category, r.date, r.format].join(" ").toLowerCase().includes(query.trim().toLowerCase())).sort((a,b) => order === "Newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  const filters = [
    {label:"Player", value:player, change:setPlayer, options:["All","Sachin","Virat"]},
    {label:"Format", value:format, change:setFormat, options:choices("format")},
    {label:"Category", value:category, change:setCategory, options:choices("category")},
    {label:"Record type", value:status, change:setStatus, options:choices("status")},
    {label:"Order", value:order, change:setOrder, options:["Newest","Oldest"]},
  ];
  return <>
    <p className="lede">The milestones, remarkable feats and records passed from one generation to the next. Men’s cricket; each entry has a dated source.</p>
    <div className="record-summary">
      <div className="surface"><strong>{records.length}</strong><span>Documented entries</span></div>
      <div className="surface"><strong>{records.filter(r=>r.player==="Sachin").length}</strong><span>Sachin entries</span></div>
      <div className="surface"><strong>{records.filter(r=>r.player==="Virat").length}</strong><span>Virat entries</span></div>
      <div className="surface"><strong>{records.filter(r=>r.status==="Surpassed Sachin").length}</strong><span>Sachin records surpassed</span></div>
    </div>
    <div className="surface record-filters">
      <label className="record-search">Search records<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. chase, overseas, 10,000, World Cup"/></label>
      <div className="record-filter-grid">{filters.map(f=><label key={f.label}>{f.label}<select value={f.value} onChange={e=>f.change(e.target.value)}>{f.options.map(o=><option key={o}>{o}</option>)}</select></label>)}</div>
      <div className="record-filter-footer"><span role="status">{found.length} of {records.length} entries</span><button type="button" onClick={()=>{setPlayer("All");setFormat("All");setCategory("All");setStatus("All");setQuery("");setOrder("Newest")}}>Reset filters</button></div>
    </div>
    <div className="record-grid">{found.map(r=><RecordCard key={r.id} record={r}/>)}</div>
    {!found.length && <p className="surface p-4">No records match those filters.</p>}
    <p className="note">A reported record describes the cited snapshot, not a live world ranking. Some dates identify a reporting period rather than the exact match. Historic records may have been surpassed. Counts are not a tally of every world record. <Link href="/coverage">Data coverage</Link> · <Link href="/methodology">Methodology</Link></p>
  </>;
}
function RecordCard({record:r}:{record:CricketRecord}) {
  return <article className={"surface record-card record-"+r.player.toLowerCase()}>
    <div className="record-meta"><span>{r.player} · {r.format}</span><span>{r.date}</span></div>
    <div className="record-value">{r.value}</div><h3>{r.title}</h3>
    <p>{r.detail}</p>
    {r.previous && <p className="record-previous">Previous: {r.previous}</p>}
    <div className="record-meta"><span>{r.status}</span><a href={r.source} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={13} aria-hidden="true"/></a></div>
  </article>;
}
