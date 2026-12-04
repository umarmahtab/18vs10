"use client";
import { useState } from "react";

type Measure = { label: string; sachin: number; virat: number };
export function MetricDuel({ choices }: { choices: {format: string; cutoff: string; measures: Measure[]}[] }) {
  const [format, setFormat] = useState("ODI");
  const choice = choices.find(item => item.format === format)!;
  const { measures } = choice;
  const [index, select] = useState(0);
  const { label, sachin, virat } = measures[index];
  const margin = Math.abs(sachin - virat).toLocaleString("en-US");
  return <section className="duel-console" aria-label="Interactive batting comparison">
    <div className="console-menu"><h2>Head to head</h2><div className="format-selector" role="group" aria-label="Choose format">{choices.map(item => <button type="button" key={item.format} aria-pressed={format === item.format} onClick={() => {setFormat(item.format); select(0);}}>{item.format}</button>)}</div>
      <div role="group" aria-label="Choose a batting measure">{measures.map((m, i) =>
        <button type="button" key={m.label} aria-pressed={i === index} onClick={() => select(i)}>{m.label}</button>
      )}</div>
    </div>
    <div className="console-score" aria-live="polite">
      <div className="console-line"><span>Sachin <b>{sachin.toLocaleString("en-US")}</b></span>
        <span>Virat <b>{virat.toLocaleString("en-US")}</b></span></div>
      <div className="balance" aria-hidden="true"><i style={{width: (100 * sachin / (sachin + virat || 1)) + "%"}} /></div>
      <p>{sachin === virat ? "Level" : (sachin > virat ? "Sachin" : "Virat") + " leads by " + margin} · {format} {label.toLowerCase()} · Career through {choice.cutoff}</p>
    </div>
  </section>;
}
