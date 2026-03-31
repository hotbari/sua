export type ReportType = "media_playout" | "campaign_performance" | "material_playback" | "advertiser_summary";

export interface ReportSchedule {
  id: string;
  type: ReportType;
  name: string;
  description: string;
  lastGenerated?: string;
}

export interface ReportChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    color: string;
  }[];
}
