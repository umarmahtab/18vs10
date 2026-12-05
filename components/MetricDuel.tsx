"use client";
import { useState } from "react";

type Measure = { label: string; sachin: number; virat: number };
export function MetricDuel({ choices }: { choices: {format: string; cutoff: string; measures: Measure[]}[] }) {
  const [format, setFormat] = useState("ODI");
  const [preferredMeasure, setPreferredMeasure] = useState("Hundreds");
  const choice = choices.find(item => item.format === format);
  if (!choice?.measures.length) return null;
  const { measures } = choice;
  const { label, sachin, virat } = measures.find(measure => measure.label === preferredMeasure) ?? measures[0];
  const margin = Math.abs(sachin - virat).toLocaleString("en-US");
  const leader = sachin === virat ? "Level" : (sachin > virat ? "Sachin" : "Virat") + " leads by " + margin;
  const share = sachin + virat ? 100 * sachin / (sachin + virat) : 50;

  return <section id="head-to-head" className="duel-console" aria-label="Interactive batting comparison">
    <div className="console-menu">
      <h2>Head to head</h2>
      <div className="format-selector" role="group" aria-label="Choose format">
        {choices.map(item => (
          <button type="button" key={item.format} aria-pressed={format === item.format}
            disabled={!item.measures.length} onClick={() => setFormat(item.format)}>{item.format}</button>
        ))}
      </div>
      <div className="measure-selector" role="group" aria-label="Choose a batting measure">
        {measures.map(measure => (
          <button type="button" key={measure.label} aria-pressed={measure.label === label}
            onClick={() => setPreferredMeasure(measure.label)}>{measure.label}</button>
        ))}
      </div>
    </div>
    <div className="console-score" aria-live="polite">
      <p className="console-context">{format} {label.toLowerCase()}</p>
      <div className="console-line">
        <span>Sachin <b>{sachin.toLocaleString("en-US")}</b></span>
        <span>Virat <b>{virat.toLocaleString("en-US")}</b></span>
      </div>
      <div className="balance" aria-hidden="true"><i style={{ width: share + "%" }} /></div>
      <div className="console-foot"><strong>{leader}</strong><small>Career through <time dateTime={choice.cutoff}>{choice.cutoff}</time></small></div>
    </div>
  </section>;
}
