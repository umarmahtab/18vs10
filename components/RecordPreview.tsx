import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { records } from "@/lib/record-book";
export function RecordPreview() {
  const recent=records.filter(r=>r.player==="Virat" && r.status==="Surpassed Sachin").sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
  const tests=records.filter(r=>["virat-test-aus-hundreds","virat-56","virat-test-away-captain-1000"].includes(r.id));
  const sachin=records.filter(r=>r.player==="Sachin" && ["International hundreds","Away Test hundreds","ODI runs"].includes(r.title));
  return <section id="record-book" className="wrap event-index" aria-labelledby="record-book-title">
    <div className="record-heading"><div><h2 id="record-book-title">The record book</h2><p className="note">Career landmarks, records surpassed and historic Test achievements.</p></div><Link href="/record-book" className="button">Browse {records.length} records <ArrowRight size={16} aria-hidden="true"/></Link></div>
    <div className="record-preview-grid">{[{name:"Sachin · iconic records",rows:sachin},{name:"Virat · records surpassed",rows:recent}].map(g=><article className="surface record-preview" key={g.name}><h3>{g.name}</h3>{g.rows.map(r=><Link key={r.id} href="/record-book" className="record-preview-row"><strong>{r.value}</strong><span>{r.title}<small>{r.date} · {r.category}</small></span><ArrowRight size={15} aria-hidden="true"/></Link>)}</article>)}</div>
    <article className="surface record-preview"><h3>Test records Kohli broke</h3>{tests.map(r=><Link key={r.id} href="/record-book" className="record-preview-row"><strong>{r.value}</strong><span>{r.title}<small>Previous: {r.previous}</small></span><ArrowRight size={15} aria-hidden="true"/></Link>)}</article>
  </section>;
}
