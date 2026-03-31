"use client";

import { ChartCard } from "@/components/common/chart-card";
import { SimpleBar } from "@/components/common/simple-bar";
import { formatNumber } from "@/lib/utils";
import type { ChartDataPoint } from "@/lib/types";

interface SlotChartProps {
  data: ChartDataPoint[];
  advertisers: { name: string; revenue: number; percentage: number }[];
}

export function SlotChart({ data, advertisers }: SlotChartProps) {
  return (
    <ChartCard title="구좌 점유율 & 상위 광고주">
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-[12px] font-medium text-muted-foreground">매체별 구좌 점유율</p>
          <SimpleBar data={data} maxValue={100} />
        </div>
        <div>
          <p className="mb-3 text-[12px] font-medium text-muted-foreground">상위 광고주 (집행금액)</p>
          <div className="space-y-2">
            {advertisers.map((a, i) => (
              <div key={i} className="flex items-center justify-between text-[12px]">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="text-foreground">{a.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-foreground">{formatNumber(Math.round(a.revenue / 10000))}만원</span>
                  <span className="ml-2 text-muted-foreground">({a.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChartCard>
  );
}
