import type { ReportSchedule, ReportChartData } from "@/lib/types";

export const mockReportTypes: ReportSchedule[] = [
  { id: "rpt-1", type: "media_playout", name: "매체 송출 리포트", description: "매체별 송출 현황, 가동률, 오류 통계", lastGenerated: "2026-03-30T08:00:00Z" },
  { id: "rpt-2", type: "campaign_performance", name: "캠페인 성과 리포트", description: "캠페인별 노출수, 집행률, 예산 소진률", lastGenerated: "2026-03-30T08:00:00Z" },
  { id: "rpt-3", type: "material_playback", name: "소재 재생 리포트", description: "소재별 재생 횟수, 재생 시간, 오류율", lastGenerated: "2026-03-29T08:00:00Z" },
  { id: "rpt-4", type: "advertiser_summary", name: "광고주 종합 리포트", description: "광고주별 캠페인 현황, 집행금액, ROI", lastGenerated: "2026-03-28T08:00:00Z" },
];

export const mockReportData: Record<string, ReportChartData> = {
  media_playout: {
    labels: ["강남역", "코엑스", "홍대입구", "명동", "여의도", "판교"],
    datasets: [
      { label: "송출 횟수", data: [12400, 10800, 9200, 11500, 7800, 8600], color: "#03C75A" },
      { label: "오류 횟수", data: [12, 8, 25, 5, 3, 15], color: "#f44336" },
    ],
  },
  campaign_performance: {
    labels: ["1주", "2주", "3주", "4주"],
    datasets: [
      { label: "노출수", data: [150000, 180000, 210000, 195000], color: "#03C75A" },
      { label: "예산 소진", data: [25, 52, 78, 92], color: "#1a73e8" },
    ],
  },
  material_playback: {
    labels: ["삼성 갤럭시", "현대 아이오닉", "LG OLED", "SK 5G", "카카오페이"],
    datasets: [
      { label: "재생 횟수", data: [45000, 38000, 32000, 28000, 22000], color: "#03C75A" },
    ],
  },
  advertiser_summary: {
    labels: ["삼성전자", "현대자동차", "LG전자", "SK텔레콤", "카카오"],
    datasets: [
      { label: "집행금액(만원)", data: [5200, 4500, 3800, 3200, 2800], color: "#03C75A" },
      { label: "캠페인 수", data: [5, 4, 3, 3, 2], color: "#7c4dff" },
    ],
  },
};
