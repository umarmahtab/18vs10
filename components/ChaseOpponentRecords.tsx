import { recordedRows, summary, players } from "@/lib/data";
export function ChaseOpponentRecords() {
  const groups = players.map(player=>{
    const odi=recordedRows.filter(r=>r.format==="ODI" && r.player===player);
    const known=odi.filter(r=>r.innings===1 || r.innings===2);
    const totals=new Map<string,number>();
    for(const r of known) if(r.innings===2) totals.set(r.opposition,(totals.get(r.opposition)??0)+r.runs);
    return {player, known:known.length, total:summary(player,"ODI").innings, through:odi.reduce((d,r)=>r.date>d?r.date:d,""), opponents:[...totals].sort((a,b)=>b[1]-a[1])};
  });
  return <section className="surface record-chase" aria-labelledby="opponent-chase-title"><h2 id="opponent-chase-title">ODI chase runs by opponent</h2><p className="note">Calculated from the local scorecard archive. Includes all outcomes when batting second. Only these two players are compared; this cannot establish a world-exclusive record.</p><div className="record-preview-grid">{groups.map(g=><div key={g.player}><h3>{g.player}</h3><p className="note">{g.known}/{g.total} innings have a known innings number · through {g.through}</p><p><strong>{g.opponents.filter(([,runs])=>runs>=1500).length}</strong> opponents with at least 1,500 recorded chase runs</p><div className="record-opponents">{g.opponents.map(([op,runs])=><div key={op}><span>{op}</span><strong>{runs.toLocaleString("en-US")}</strong></div>)}</div></div>)}</div></section>;
}
