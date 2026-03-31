import { cn, formatNumber } from "@/lib/utils";
import { Monitor, Megaphone, Banknote, AlertTriangle, type LucideIcon } from "lucide-react";
import type { KpiData } from "@/lib/types";

const ICON_MAP: Record<string, LucideIcon> = {
  monitor: Monitor,
  megaphone: Megaphone,
  banknote: Banknote,
  "alert-triangle": AlertTriangle,
};

interface KpiCardProps {
  data: KpiData;
}

export function KpiCard({ data }: KpiCardProps) {
  const Icon = ICON_MAP[data.icon] ?? Monitor;
  const isPositive = data.change >= 0;
  const displayValue = data.unit === "원"
    ? `${formatNumber(Math.round(data.value / 10000))}만`
    : formatNumber(data.value);

  return (
    <div className="rounded-[14px] border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[12px] font-medium text-muted-foreground">{data.label}</p>
          <p className="mt-1 text-2xl font-bold text-foreground">
            {displayValue}
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              {data.unit === "원" ? "원" : data.unit}
            </span>
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        <span
          className={cn(
            "text-[12px] font-semibold",
            isPositive ? "text-naver-green" : "text-naver-red"
          )}
        >
          {isPositive ? "+" : ""}{data.change}%
        </span>
        <span className="text-[11px] text-muted-foreground">{data.changeLabel}</span>
      </div>
    </div>
  );
}
