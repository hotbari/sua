"use client";

import { useState } from "react";
import { mockReportTypes, mockReportData } from "@/lib/mock/reports";
import { PageHeader } from "@/components/common/page-header";
import { ChartCard } from "@/components/common/chart-card";
import { SimpleBar } from "@/components/common/simple-bar";
import { cn, formatDateTime } from "@/lib/utils";
import { FileText, TrendingUp, PlayCircle, Users, Download } from "lucide-react";
import type { ReportSchedule } from "@/lib/types";

const iconMap = {
  media_playout: FileText,
  campaign_performance: TrendingUp,
  material_playback: PlayCircle,
  advertiser_summary: Users,
};

export default function ReportsPage() {
  const [selected, setSelected] = useState<ReportSchedule | null>(null);

  const reportData = selected ? mockReportData[selected.type] : null;

  return (
    <>
      <PageHeader title="리포트" description="매체 송출, 캠페인 성과, 소재 재생, 광고주 종합 리포트를 확인합니다." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {mockReportTypes.map((rt) => {
          const Icon = iconMap[rt.type as keyof typeof iconMap] ?? FileText;
          const isSelected = selected?.id === rt.id;
          return (
            <button
              key={rt.id}
              onClick={() => setSelected(rt)}
              className={cn(
                "rounded-[14px] border p-4 text-left transition-all",
                isSelected ? "border-primary bg-accent" : "border-border bg-card hover:border-primary/30"
              )}
            >
              <Icon className={cn("mb-2 h-6 w-6", isSelected ? "text-primary" : "text-muted-foreground")} />
              <h4 className="text-[13px] font-semibold text-foreground">{rt.name}</h4>
              <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">{rt.description}</p>
              {rt.lastGenerated && (
                <p className="mt-2 text-[10px] text-muted-foreground">최근: {formatDateTime(rt.lastGenerated)}</p>
              )}
            </button>
          );
        })}
      </div>

      {selected && reportData && (
        <ChartCard
          title={selected.name}
          action={
            <button
              onClick={() => alert("프로토타입: 다운로드 기능은 추후 구현됩니다.")}
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[12px] font-medium text-foreground hover:bg-muted"
            >
              <Download className="h-3.5 w-3.5" />
              다운로드
            </button>
          }
        >
          <SimpleBar
            data={reportData.labels.map((label, i) => ({
              label,
              value: reportData.datasets[0].data[i],
              color: reportData.datasets[0].color,
            }))}
            maxValue={Math.max(...reportData.datasets[0].data) * 1.2}
            unit=""
          />
        </ChartCard>
      )}

      {!selected && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <FileText className="mb-3 h-10 w-10 text-muted-foreground/50" />
          <p className="text-sm text-muted-foreground">리포트 유형을 선택해 주세요</p>
        </div>
      )}
    </>
  );
}
