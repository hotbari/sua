import type { Schedule } from "@/lib/types";

const scheduleNames = [
  "강남역 오전 타임", "코엑스 종일", "홍대 저녁 타임", "명동 프라임타임",
  "여의도 점심", "판교 출퇴근", "잠실 주말", "신촌 야간",
  "가로수길 오후", "압구정 프리미엄", "건대 저녁", "성수 점심",
  "이태원 야간", "광화문 오전", "서울역 러시아워", "용산 종일",
  "청담 오후", "을지로 점심", "시청 오전", "동대문 야간",
  "강남역 프리미엄", "코엑스 주말", "홍대 주말 특별", "명동 야간",
  "여의도 오후",
];

const statuses: Schedule["status"][] = ["active", "active", "active", "pending", "ended"];
const priorities: (1 | 2 | 3 | 4)[] = [1, 2, 2, 3, 4];

export const mockSchedules: Schedule[] = scheduleNames.map((name, i) => ({
  id: `sch-${String(i + 1).padStart(3, "0")}`,
  name,
  mediaId: `media-${String((i % 20) + 1).padStart(3, "0")}`,
  mediaName: `${["강남역", "코엑스", "홍대입구역", "명동", "여의도"][i % 5]} 디지털 사이니지`,
  playlistId: `pl-${String((i % 20) + 1).padStart(3, "0")}`,
  playlistName: `${["메인 루프", "프리미엄", "청춘 믹스", "관광 패키지", "비즈니스"][i % 5]}`,
  status: statuses[i % statuses.length],
  priority: priorities[i % priorities.length],
  startDate: new Date(2026, 2, 1).toISOString(),
  endDate: new Date(2026, 4, 30).toISOString(),
  timeSlots: ["06:00-12:00", "12:00-18:00", "18:00-24:00"].slice(0, (i % 3) + 1),
  createdAt: new Date(2026, 1, (i % 28) + 1).toISOString(),
}));
