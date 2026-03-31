"use client";

import { ChartCard } from "@/components/common/chart-card";
import { SimpleArea } from "@/components/common/simple-area";
import type { ChartDataPoint } from "@/lib/types";

interface RevenueChartProps {
  data: ChartDataPoint[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <ChartCard title="월별 집행금액 추이">
      <SimpleArea data={data.map(d => ({ ...d, value: Math.round(d.value / 10000) }))} />
    </ChartCard>
  );
}
