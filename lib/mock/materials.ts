import type { Material, InspectionResult, InspectionStatus } from "@/lib/types";

const materialNames = [
  "삼성 갤럭시 S26 런칭", "현대 아이오닉 7 광고", "LG 올레드 TV", "SK 5G 프로모션",
  "카카오페이 신규 서비스", "쿠팡 로켓배송", "넷플릭스 신작 홍보", "아모레 설화수",
  "신세계 봄 세일", "롯데 크리스마스", "하이트진로 맥주", "오뚜기 라면",
  "나이키 에어맥스", "배민 배달 할인", "토스 카드 런칭", "무신사 세일",
  "야놀자 여행 특가", "마켓컬리 신선식품", "직방 아파트", "리디 웹툰",
  "두나무 업비트", "넥슨 메이플스토리", "크래프톤 배그", "CGV 영화 할인",
  "이마트 할인 행사", "삼성 비스포크", "현대 제네시스", "LG 그램",
  "SK 브로드밴드", "카카오T 택시", "쿠팡이츠", "넷플릭스 오리지널",
  "아모레 이니스프리", "신세계 백화점", "롯데월드", "하이트 테라",
  "오뚜기 진라면", "나이키 덩크", "배민 라이더스", "토스 증권",
  "무신사 스탠다드", "야놀자 호텔", "마켓컬리 와인", "직방 원룸",
  "리디북스", "두나무 NFT", "넥슨 던파", "크래프톤 배틀그라운드",
  "CGV IMAX", "이마트 노브랜드",
];

const types: Material["type"][] = ["video", "image", "video", "html5", "image"];
const statuses: Material["status"][] = ["approved", "approved", "inspecting", "draft", "rejected"];

export const mockMaterials: Material[] = materialNames.map((name, i) => ({
  id: `mat-${String(i + 1).padStart(3, "0")}`,
  name,
  type: types[i % types.length],
  status: statuses[i % statuses.length],
  advertiser: ["삼성전자", "현대자동차", "LG전자", "SK텔레콤", "카카오"][i % 5],
  campaignId: `cam-${String((i % 35) + 1).padStart(3, "0")}`,
  campaignName: `${name} 캠페인`,
  fileUrl: `/files/material-${i + 1}`,
  thumbnailUrl: ``,
  fileSize: Math.floor(Math.random() * 50000000) + 500000,
  duration: types[i % types.length] === "video" ? Math.floor(Math.random() * 25) + 5 : undefined,
  resolution: i % 3 === 2 ? "1080x1920" : "1920x1080",
  registeredBy: ["김민수", "이서연", "박준호", "최유진", "정하늘"][i % 5],
  registeredAt: new Date(2026, 2, 1 + (i % 28), 9 + (i % 8), i * 3 % 60).toISOString(),
  updatedAt: new Date(2026, 2, 15 + (i % 14), 10 + (i % 6), i * 7 % 60).toISOString(),
}));

const inspectionItems = ["해상도 규격", "파일 포맷", "재생 시간", "광고 심의", "브랜드 가이드"];

export const mockInspections: InspectionResult[] = mockMaterials
  .filter((m) => m.status !== "draft")
  .map((m, i) => ({
    id: `insp-${String(i + 1).padStart(3, "0")}`,
    materialId: m.id,
    materialName: m.name,
    status: m.status,
    inspector: ["한미래", "조성민", "서지은"][i % 3],
    inspectedAt: new Date(2026, 2, 10 + (i % 18), 14, i * 5 % 60).toISOString(),
    items: inspectionItems.map((item, j) => ({
      name: item,
      status: (m.status === "rejected" && j === 3 ? "fail" : m.status === "inspecting" && j >= 3 ? "pending" : "pass") as InspectionStatus,
      note: m.status === "rejected" && j === 3 ? "광고 심의 기준 미충족" : undefined,
    })),
    comment: m.status === "rejected" ? "광고 심의 기준에 부합하지 않습니다. 수정 후 재등록해 주세요." : undefined,
  }));
