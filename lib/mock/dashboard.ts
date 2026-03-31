import type { DashboardData } from "@/lib/types";

export const mockDashboard: DashboardData = {
  kpis: [
    { label: "활성 매체", value: 32, unit: "대", change: 5.2, changeLabel: "전월 대비", icon: "monitor" },
    { label: "집행중 캠페인", value: 18, unit: "건", change: 12.5, changeLabel: "전월 대비", icon: "megaphone" },
    { label: "월 집행금액", value: 284000000, unit: "원", change: 8.3, changeLabel: "전월 대비", icon: "banknote" },
    { label: "이상 알림", value: 3, unit: "건", change: -40.0, changeLabel: "전월 대비", icon: "alert-triangle" },
  ],
  campaignByStatus: [
    { label: "집행중", value: 18, color: "#03C75A" },
    { label: "승인됨", value: 5, color: "#1a73e8" },
    { label: "대기", value: 4, color: "#ff9800" },
    { label: "초안", value: 3, color: "#8b8f94" },
    { label: "완료", value: 5, color: "#00bcd4" },
  ],
  campaignByType: [
    { label: "보장형", value: 12, color: "#03C75A" },
    { label: "프로그래매틱", value: 8, color: "#1a73e8" },
    { label: "직접 판매", value: 10, color: "#ff9800" },
    { label: "자사 광고", value: 5, color: "#7c4dff" },
  ],
  monthlyRevenue: [
    { label: "10월", value: 180000000 },
    { label: "11월", value: 210000000 },
    { label: "12월", value: 250000000 },
    { label: "1월", value: 220000000 },
    { label: "2월", value: 262000000 },
    { label: "3월", value: 284000000 },
  ],
  slotOccupancy: [
    { label: "강남역", value: 92, color: "#03C75A" },
    { label: "코엑스", value: 85, color: "#1a73e8" },
    { label: "홍대입구", value: 78, color: "#ff9800" },
    { label: "명동", value: 95, color: "#7c4dff" },
    { label: "여의도", value: 60, color: "#00bcd4" },
  ],
  topAdvertisers: [
    { name: "삼성전자", revenue: 52000000, percentage: 18.3 },
    { name: "현대자동차", revenue: 45000000, percentage: 15.8 },
    { name: "LG전자", revenue: 38000000, percentage: 13.4 },
    { name: "SK텔레콤", revenue: 32000000, percentage: 11.3 },
    { name: "카카오", revenue: 28000000, percentage: 9.9 },
  ],
  actionItems: [
    { id: "act-1", type: "media", title: "강남역 1번 출구 매체 연결 이상", priority: "high", dueDate: "2026-03-31" },
    { id: "act-2", type: "material", title: "삼성 갤럭시 소재 검수 대기 (3건)", priority: "medium", dueDate: "2026-04-01" },
    { id: "act-3", type: "campaign", title: "현대 아이오닉 캠페인 승인 필요", priority: "high", dueDate: "2026-03-31" },
    { id: "act-4", type: "scheduling", title: "코엑스 편성 충돌 해결", priority: "medium", dueDate: "2026-04-02" },
    { id: "act-5", type: "system", title: "시스템 업데이트 예정 (04/05)", priority: "low", dueDate: "2026-04-05" },
  ],
  endingCampaigns: [
    { id: "cam-006", name: "쿠팡 로켓배송 인지도", advertiser: "쿠팡", endDate: "2026-04-02", daysLeft: 2 },
    { id: "cam-012", name: "오뚜기 신제품", advertiser: "오뚜기", endDate: "2026-04-05", daysLeft: 5 },
    { id: "cam-014", name: "배민 봄 할인", advertiser: "배달의민족", endDate: "2026-04-07", daysLeft: 7 },
  ],
  recentMaterials: [
    { id: "mat-001", name: "삼성 갤럭시 S26 런칭", status: "approved", registeredAt: "2026-03-30T14:30:00Z" },
    { id: "mat-003", name: "LG OLED TV", status: "inspecting", registeredAt: "2026-03-30T11:00:00Z" },
    { id: "mat-005", name: "카카오페이 신규 서비스", status: "rejected", registeredAt: "2026-03-29T16:20:00Z" },
    { id: "mat-004", name: "SK 5G 프로모션", status: "draft", registeredAt: "2026-03-29T09:45:00Z" },
  ],
};
