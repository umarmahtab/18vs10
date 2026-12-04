"use client";
import { useState, type ReactNode } from "react";
const categories = ["Match impact", "Run chases", "Batting", "Trophies"];

export function ImpactPanels({ panels }: { panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div
        className="impact-switch"
        role="group"
        aria-label="Comparison category"
      >
        {categories.map((name, i) => (
          <button
            type="button"
            key={name}
            aria-pressed={active === i}
            aria-controls="impact-results"
            onClick={() => setActive(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div id="impact-results">
        {panels.map((panel, i) => (
          <div key={i} hidden={active !== i} className={active === i ? "impact-enter" : undefined}>
            {panel}
          </div>
        ))}
      </div>
    </>
  );
}
