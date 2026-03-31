import type { Notification, NotificationEventType, NotificationCategory } from "@/lib/types";

const events: { type: NotificationEventType; category: NotificationCategory; title: string; message: string }[] = [
  { type: "media_offline", category: "media", title: "매체 오프라인", message: "강남역 1번 출구 매체가 오프라인 상태입니다." },
  { type: "media_anomaly", category: "media", title: "매체 이상 감지", message: "코엑스 매체에서 이상이 감지되었습니다." },
  { type: "material_submitted", category: "material", title: "소재 검수 요청", message: "삼성 갤럭시 S26 소재가 검수 대기 중입니다." },
  { type: "material_approved", category: "material", title: "소재 승인", message: "LG OLED TV 소재가 승인되었습니다." },
  { type: "material_rejected", category: "material", title: "소재 반려", message: "카카오페이 소재가 반려되었습니다. 사유를 확인해 주세요." },
  { type: "campaign_started", category: "campaign", title: "캠페인 시작", message: "현대 아이오닉 7 캠페인이 시작되었습니다." },
  { type: "campaign_ended", category: "campaign", title: "캠페인 종료 임박", message: "쿠팡 로켓배송 캠페인이 2일 후 종료됩니다." },
  { type: "campaign_approved", category: "campaign", title: "캠페인 승인", message: "SK 5G 캠페인이 승인되었습니다." },
  { type: "schedule_conflict", category: "scheduling", title: "편성 충돌", message: "코엑스 매체 14:00-16:00 시간대 편성 충돌이 발생했습니다." },
  { type: "schedule_published", category: "scheduling", title: "편성표 게시", message: "강남역 4월 편성표가 게시되었습니다." },
  { type: "system_update", category: "system", title: "시스템 업데이트", message: "시스템 업데이트가 2026-04-05에 예정되어 있습니다." },
  { type: "system_maintenance", category: "system", title: "정기 점검", message: "2026-04-10 02:00-06:00 정기 점검이 예정되어 있습니다." },
  { type: "report_ready", category: "report", title: "리포트 생성 완료", message: "3월 매체 송출 리포트가 생성되었습니다." },
  { type: "media_online", category: "media", title: "매체 복구", message: "홍대입구역 매체가 정상 복구되었습니다." },
  { type: "campaign_paused", category: "campaign", title: "캠페인 일시중지", message: "넷플릭스 봄 신작 캠페인이 일시중지되었습니다." },
  { type: "user_invited", category: "system", title: "신규 사용자 초대", message: "신규 운영자 '최유진'님이 초대되었습니다." },
  { type: "report_failed", category: "report", title: "리포트 생성 실패", message: "광고주 종합 리포트 생성에 실패했습니다." },
];

export const mockNotifications: Notification[] = Array.from({ length: 30 }, (_, i) => {
  const event = events[i % events.length];
  return {
    id: `noti-${String(i + 1).padStart(3, "0")}`,
    category: event.category,
    eventType: event.type,
    title: event.title,
    message: event.message,
    isRead: i > 4,
    resourceType: event.category === "system" ? undefined : event.category,
    resourceId: event.category === "system" ? undefined : `${event.category}-${String(i + 1).padStart(3, "0")}`,
    createdAt: new Date(2026, 2, 31 - Math.floor(i / 4), 23 - (i % 12), (i * 11) % 60).toISOString(),
  };
});
