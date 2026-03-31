import { mockDashboard } from "@/lib/mock/dashboard";
import { KpiSection } from "@/components/dashboard/kpi-section";
import { CampaignCharts } from "@/components/dashboard/campaign-charts";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { SlotChart } from "@/components/dashboard/slot-chart";
import { ActionItems } from "@/components/dashboard/action-items";
import { EndingCampaigns } from "@/components/dashboard/ending-campaigns";
import { RecentMaterials } from "@/components/dashboard/recent-materials";

export default function DashboardPage() {
  const d = mockDashboard;
  return (
    <div className="space-y-6">
      <KpiSection kpis={d.kpis} />

      <div className="grid gap-6 lg:grid-cols-2">
        <CampaignCharts byStatus={d.campaignByStatus} byType={d.campaignByType} />
        <RevenueChart data={d.monthlyRevenue} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SlotChart data={d.slotOccupancy} advertisers={d.topAdvertisers} />
        <ActionItems items={d.actionItems} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <EndingCampaigns campaigns={d.endingCampaigns} />
        <RecentMaterials materials={d.recentMaterials} />
      </div>
    </div>
  );
}
