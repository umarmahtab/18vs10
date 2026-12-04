"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
export function Chart({
  labels,
  series,
  title,
}: {
  labels: string[];
  series: { name: string; data: (number | null)[] }[];
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null),
    reduce = useReducedMotion();
  useEffect(() => {
    let cancelled = false;
    let dispose = () => {};
    import("echarts/dist/echarts.common.min.js").then((ec) => {
      if (cancelled || !ref.current) return;
      const chart = ec.init(ref.current);
      const draw = () => {
        const theme = getComputedStyle(document.documentElement);
        const color = theme.getPropertyValue("--muted").trim();
        const ink = theme.getPropertyValue("--ink").trim();
        const line = theme.getPropertyValue("--line").trim();
        chart.setOption({
          animation: !reduce,
          animationDuration: 550,
          color: ["--gold", "--blue"].map((v) => theme.getPropertyValue(v).trim()),
          grid: { left: 14, right: 16, top: 52, bottom: 16, containLabel: true },
          legend: { left: 10, top: 8, textStyle: { color: ink }, itemGap: 24 },
          tooltip: { trigger: "axis", confine: true, borderColor: line,
            backgroundColor: theme.getPropertyValue("--panel").trim(), textStyle: { color: ink } },
          xAxis: { type: "category", data: labels, boundaryGap: false,
            axisLabel: { color, hideOverlap: true }, axisLine: { lineStyle: { color: line } } },
          yAxis: { type: "value", min: 0, axisLabel: { color }, splitLine: { lineStyle: { color: line, type: "dashed" } } },
          series: series.map((s, i) => ({
            ...s,
            type: "line",
            showSymbol: s.data.length <= 12,
            symbol: i ? "diamond" : "circle",
            lineStyle: { type: i ? "dashed" : "solid", width: 3 },
          })),
        });
      };
      draw();
      const size = new ResizeObserver(() => chart.resize());
      size.observe(ref.current);
      const theme = new MutationObserver(draw);
      theme.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      dispose = () => {
        size.disconnect();
        theme.disconnect();
        chart.dispose();
      };
    });
    return () => {
      cancelled = true;
      dispose();
    };
  }, [labels, series, reduce]);
  return (
    <div
      role="img"
      aria-label={title + ". Values are in the adjacent table."}
      ref={ref}
      className="plot"
    />
  );
}
