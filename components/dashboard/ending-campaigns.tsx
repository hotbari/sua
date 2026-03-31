import { ChartCard } from "@/components/common/chart-card";
import { cn } from "@/lib/utils";

interface EndingCampaignsProps {
  campaigns: { id: string; name: string; advertiser: string; endDate: string; daysLeft: number }[];
}

export function EndingCampaigns({ campaigns }: EndingCampaignsProps) {
  return (
    <ChartCard title="종료 임박 캠페인">
      <div className="space-y-2">
        {campaigns.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-lg border border-border/50 p-3">
            <div>
              <p className="text-[13px] font-medium text-foreground">{c.name}</p>
              <p className="text-[11px] text-muted-foreground">{c.advertiser}</p>
            </div>
            <div className="text-right">
              <span className={cn(
                "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                c.daysLeft <= 3 ? "bg-naver-red-light text-naver-red" : "bg-naver-orange-light text-[#e65100]"
              )}>
                D-{c.daysLeft}
              </span>
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}
