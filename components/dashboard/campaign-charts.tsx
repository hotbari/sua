"use client";

import { ChartCard } from "@/components/common/chart-card";
import { SimpleDonut } from "@/components/common/simple-donut";
import type { ChartDataPoint } from "@/lib/types";

interface CampaignChartsProps {
  byStatus: ChartDataPoint[];
  byType: ChartDataPoint[];
}

export function CampaignCharts({ byStatus, byType }: CampaignChartsProps) {
  return (
    <ChartCard title="캠페인 현황">
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-[12px] font-medium text-muted-foreground">상태별</p>
          <SimpleDonut data={byStatus} />
        </div>
        <div>
          <p className="mb-3 text-[12px] font-medium text-muted-foreground">유형별</p>
          <SimpleDonut data={byType} />
        </div>
      </div>
    </ChartCard>
  );
}
