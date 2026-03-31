"use client";

import type { ChartDataPoint } from "@/lib/types";

interface SimpleAreaProps {
  data: ChartDataPoint[];
  height?: number;
}

export function SimpleArea({ data, height = 180 }: SimpleAreaProps) {
  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const w = 500;
  const padding = { top: 10, right: 10, bottom: 30, left: 10 };
  const chartW = w - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const points = data.map((d, i) => ({
    x: padding.left + (i / (data.length - 1)) * chartW,
    y: padding.top + chartH - (d.value / max) * chartH,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padding.top + chartH} L ${points[0].x} ${padding.top + chartH} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#03C75A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#03C75A" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#areaGrad)" />
      <path d={linePath} fill="none" stroke="#03C75A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="#03C75A" stroke="white" strokeWidth="2" />
          <text x={p.x} y={padding.top + chartH + 20} textAnchor="middle" className="fill-muted-foreground text-[11px]">
            {data[i].label}
          </text>
        </g>
      ))}
    </svg>
  );
}
