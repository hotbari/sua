import type { Campaign } from "@/lib/types";

const types: Campaign["type"][] = ["guaranteed", "programmatic", "direct", "house"];
const statuses: Campaign["status"][] = ["running", "running", "approved", "pending", "draft", "completed", "paused"];

const campaignNames = [
  "삼성 갤럭시 S26 런칭", "현대 아이오닉 7 출시", "LG OLED 봄 프로모션",
  "SK 5G 신규 가입", "카카오페이 리브랜딩", "쿠팡 로켓배송 인지도",
  "넷플릭스 봄 신작", "아모레 설화수 시즌", "신세계 봄맞이 세일",
  "롯데 여름 캠페인", "하이트진로 테라 여름", "오뚜기 신제품",
  "나이키 에어맥스 데이", "배민 봄 할인", "토스 카드 가입",
  "무신사 봄 세일", "야놀자 봄 특가", "마켓컬리 신선 배송",
  "직방 봄 이사 시즌", "리디 웹툰 광고", "두나무 업비트 리브랜딩",
  "넥슨 메이플 20주년", "크래프톤 배그 시즌", "CGV 봄 영화제",
  "이마트 노브랜드 론칭", "삼성 비스포크 홈", "현대 제네시스 GV90",
  "LG 그램 신모델", "SK 브로드밴드", "카카오T 프리미엄",
  "쿠팡이츠 프로모션", "넷플릭스 한국 오리지널", "아모레 이니스프리",
  "신세계 백화점 VIP", "롯데월드 봄 축제",
];

export const mockCampaigns: Campaign[] = campaignNames.map((name, i) => {
  const startMonth = i % 3;
  const budgetBase = (Math.floor(Math.random() * 100) + 10) * 100000;
  return {
    id: `cam-${String(i + 1).padStart(3, "0")}`,
    name,
    type: types[i % types.length],
    status: statuses[i % statuses.length],
    advertiser: ["삼성전자", "현대자동차", "LG전자", "SK텔레콤", "카카오", "쿠팡", "넷플릭스코리아"][i % 7],
    advertiserId: `adv-${String((i % 7) + 1).padStart(3, "0")}`,
    budget: budgetBase,
    spent: Math.floor(budgetBase * (0.1 + Math.random() * 0.7)),
    startDate: new Date(2026, startMonth, 1).toISOString(),
    endDate: new Date(2026, startMonth + 2, 28).toISOString(),
    targetMedia: Math.floor(Math.random() * 15) + 3,
    materialCount: Math.floor(Math.random() * 5) + 1,
    impressions: Math.floor(Math.random() * 500000) + 10000,
    createdBy: ["김민수", "이서연", "박준호"][i % 3],
    createdAt: new Date(2025, 10 + (i % 3), (i % 28) + 1).toISOString(),
  };
});
