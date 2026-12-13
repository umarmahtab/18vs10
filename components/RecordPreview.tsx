import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { records } from "@/lib/record-book";
export function RecordPreview() {
  const groups=[{name:"Sachin · career benchmarks",ids:["sachin-01","sachin-04","sachin-07"]},{name:"Virat · career landmarks",ids:["virat-28","virat-50","virat-56"]}];
  return <section id="record-book" className="wrap event-index" aria-labelledby="record-book-title">
    <div className="record-heading"><div><h2 id="record-book-title">The record book</h2><p className="note">Records, milestones and benchmarks from both careers.</p></div><Link href="/record-book" className="button">Browse {records.length} records <ArrowRight size={16} aria-hidden="true"/></Link></div>
    <div className="record-preview-grid">{groups.map(g=><article className="surface record-preview" key={g.name}><h3>{g.name}</h3>{g.ids.map(id=>records.find(r=>r.id===id)!).map(r=><Link key={r.id} href="/record-book" className="record-preview-row"><strong>{r.value}</strong><span>{r.title}<small>{r.date} · {r.format}</small></span><ArrowRight size={15} aria-hidden="true"/></Link>)}</article>)}</div>
  </section>;
}
