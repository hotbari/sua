import type { Media } from "@/lib/types";

const locations = [
  "강남역 1번 출구", "삼성역 코엑스", "홍대입구역 9번 출구", "명동 중앙로",
  "여의도 IFC몰", "판교 테크노밸리", "잠실 롯데타워", "신촌 연세로",
  "가로수길 입구", "압구정 로데오", "건대입구역 2번 출구", "성수동 카페거리",
  "이태원 해밀턴", "광화문 광장", "서울역 1번 출구", "용산역 아이파크몰",
  "청담동 명품거리", "을지로입구역", "시청역 지하", "동대문 DDP",
  "신사역 가로수길", "교대역 3번 출구", "선릉역 1번 출구", "역삼역 7번 출구",
  "합정역 5번 출구", "망원동 카페거리", "안국역 인사동", "종로3가역",
  "노량진역 수산시장", "영등포 타임스퀘어", "목동 현대백화점", "천호역 현대시티몰",
  "왕십리역 비트플렉스", "수유역 북서울꿈의숲", "불광역 은평뉴타운", "구로디지털단지",
  "가산디지털단지역", "마곡나루역 LG사이언스파크", "김포공항역", "수색역 DMC",
];

const companies = ["미디어윈", "CJ파워캐스트", "SK플래닛", "LG유플러스", "KT미디어"];
const statuses: Media["status"][] = ["online", "online", "online", "offline", "anomaly"];
const resolutions = ["1920x1080", "3840x2160", "1080x1920", "2560x1440"];
const orientations: ("landscape" | "portrait")[] = ["landscape", "landscape", "portrait", "landscape"];

export const mockMedia: Media[] = locations.map((loc, i) => ({
  id: `media-${String(i + 1).padStart(3, "0")}`,
  name: `${loc} 디지털 사이니지`,
  location: loc,
  address: `서울특별시 ${["강남구", "서초구", "마포구", "중구", "영등포구", "성동구", "용산구", "종로구"][i % 8]} ${loc}`,
  status: statuses[i % statuses.length],
  mediaCompany: companies[i % companies.length],
  displaySpec: {
    width: parseInt(resolutions[i % resolutions.length].split("x")[0]),
    height: parseInt(resolutions[i % resolutions.length].split("x")[1]),
    resolution: resolutions[i % resolutions.length],
    orientation: orientations[i % orientations.length],
  },
  latitude: 37.49 + (i * 0.005),
  longitude: 126.97 + (i * 0.003),
  installedAt: new Date(2024, i % 12, (i % 28) + 1).toISOString(),
  lastHeartbeat: statuses[i % statuses.length] === "offline"
    ? new Date(2026, 2, 28).toISOString()
    : new Date(2026, 2, 31, 10, i % 60).toISOString(),
  activeCampaigns: Math.floor(Math.random() * 5) + 1,
  dailyImpressions: Math.floor(Math.random() * 50000) + 5000,
}));
