"use client";

import type { ChartDataPoint } from "@/lib/types";

interface SimpleDonutProps {
  data: ChartDataPoint[];
  size?: number;
}

export function SimpleDonut({ data, size = 160 }: SimpleDonutProps) {
  const total = data.reduce((acc, d) => acc + d.value, 0);
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex items-center gap-6">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
        {data.map((d, i) => {
          const pct = d.value / total;
          const dashArray = `${pct * circumference} ${circumference}`;
          const rotation = (offset * 360) - 90;
          offset += pct;
          return (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={d.color ?? "#ccc"}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              transform={`rotate(${rotation} ${size / 2} ${size / 2})`}
              className="transition-all"
            />
          );
        })}
      </svg>
      <div className="space-y-1.5">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2 text-[12px]">
            <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color ?? "#ccc" }} />
            <span className="text-muted-foreground">{d.label}</span>
            <span className="font-semibold text-foreground">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
