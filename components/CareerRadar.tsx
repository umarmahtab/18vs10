"use client";

import { useState } from "react";

type Axis = { label: string; sachin: number; virat: number };

export function CareerRadar({ axes }: { axes: Axis[] }) {
  const [selected, setSelected] = useState(0);
  const active = axes[selected];
  const point = (index: number, radius: number) => {
    const angle = (index * 2 * Math.PI) / axes.length - Math.PI / 2;
    return [150 + Math.cos(angle) * radius, 115 + Math.sin(angle) * radius];
  };
  const ring = (scale: number) => axes.map((_, index) => point(index, 88 * scale).join(",")).join(" ");
  const shape = (player: "sachin" | "virat") => axes.map((axis, index) =>
    point(index, 88 * axis[player] / Math.max(axis.sachin, axis.virat, 1)).join(",")
  ).join(" ");
  const format = (value: number) => value.toLocaleString("en-US", {
    minimumFractionDigits: ["Average", "Strike rate"].includes(active.label) ? 2 : 0,
    maximumFractionDigits: 2,
  });

  return <figure className="career-radar">
    <figcaption>International batting</figcaption>
    <div className="radar-plot">
      <svg viewBox="0 0 300 225" aria-hidden="true">
        {[.25, .5, .75, 1].map(scale => <polygon key={scale} points={ring(scale)} className="radar-grid" />)}
        {axes.map((axis, i) => {
          const [x, y] = point(i, 88);
          return <line key={axis.label} x1="150" y1="115" x2={x} y2={y} className="radar-grid" />;
        })}
        <polygon className="radar-shape sachin-shape" points={shape("sachin")} />
        <polygon className="radar-shape virat-shape" points={shape("virat")} />
      </svg>
      {axes.map((axis, i) => {
        const [x, y] = point(i, 116);
        return <button type="button" key={axis.label} aria-pressed={selected === i}
          style={{ left: (x / 3) + "%", top: ((y + 5) / 2.25) + "%" }}
          onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={() => setSelected(i)}>
          {axis.label}
        </button>;
      })}
    </div>
    <div className="radar-reading" aria-live="polite">
      <span>Sachin <b>{format(active.sachin)}</b></span>
      <strong>{active.label}</strong>
      <span>Virat <b>{format(active.virat)}</b></span>
    </div>
    <small>Outer edge = higher value for each stat</small>
  </figure>;
}
