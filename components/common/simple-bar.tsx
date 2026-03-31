"use client";

import type { ChartDataPoint } from "@/lib/types";

interface SimpleBarProps {
  data: ChartDataPoint[];
  maxValue?: number;
  unit?: string;
}

export function SimpleBar({ data, maxValue, unit = "%" }: SimpleBarProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value));

  return (
    <div className="space-y-3">
      {data.map((d, i) => (
        <div key={i}>
          <div className="mb-1 flex items-center justify-between text-[12px]">
            <span className="text-muted-foreground">{d.label}</span>
            <span className="font-semibold text-foreground">
              {d.value}{unit}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${(d.value / max) * 100}%`,
                backgroundColor: d.color ?? "#03C75A",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
