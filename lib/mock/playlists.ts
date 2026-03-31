import type { Playlist } from "@/lib/types";

const playlistNames = [
  "강남역 메인 루프", "코엑스 프리미엄", "홍대 청춘 믹스", "명동 관광 패키지",
  "여의도 비즈니스", "판교 IT 존", "잠실 엔터 루프", "신촌 대학가",
  "가로수길 패션", "압구정 럭셔리", "건대 핫플", "성수 힙스터",
  "이태원 글로벌", "광화문 공공", "서울역 교통", "용산 디지털",
  "청담 브랜드", "을지로 레트로", "시청 문화", "동대문 패션",
];

const statuses: Playlist["status"][] = ["active", "active", "active", "inactive", "draft"];

export const mockPlaylists: Playlist[] = playlistNames.map((name, i) => {
  const itemCount = Math.floor(Math.random() * 8) + 2;
  return {
    id: `pl-${String(i + 1).padStart(3, "0")}`,
    name,
    status: statuses[i % statuses.length],
    items: Array.from({ length: itemCount }, (_, j) => ({
      materialId: `mat-${String(j + 1 + i * 2).padStart(3, "0")}`,
      materialName: `소재 ${j + 1}`,
      duration: Math.floor(Math.random() * 20) + 5,
      order: j + 1,
    })),
    totalDuration: itemCount * 15,
    naverSlots: Math.floor(Math.random() * 4) + 1,
    createdBy: ["김민수", "이서연", "박준호"][i % 3],
    createdAt: new Date(2026, 0, (i % 28) + 1).toISOString(),
    updatedAt: new Date(2026, 2, (i % 28) + 1).toISOString(),
  };
});
