export interface KpiData {
  label: string;
  value: number;
  unit: string;
  change: number;
  changeLabel: string;
  icon: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface DashboardData {
  kpis: KpiData[];
  campaignByStatus: ChartDataPoint[];
  campaignByType: ChartDataPoint[];
  monthlyRevenue: ChartDataPoint[];
  slotOccupancy: ChartDataPoint[];
  topAdvertisers: { name: string; revenue: number; percentage: number }[];
  actionItems: {
    id: string;
    type: string;
    title: string;
    priority: "high" | "medium" | "low";
    dueDate: string;
  }[];
  endingCampaigns: {
    id: string;
    name: string;
    advertiser: string;
    endDate: string;
    daysLeft: number;
  }[];
  recentMaterials: {
    id: string;
    name: string;
    status: string;
    registeredAt: string;
  }[];
}
