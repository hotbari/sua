import type { Advertiser } from "@/lib/types";

const data: [string, string][] = [
  ["삼성전자", "전자/IT"], ["현대자동차", "자동차"], ["LG전자", "전자/IT"],
  ["SK텔레콤", "통신"], ["카카오", "IT/플랫폼"], ["쿠팡", "이커머스"],
  ["넷플릭스코리아", "엔터테인먼트"], ["아모레퍼시픽", "화장품"], ["신세계", "유통"],
  ["롯데그룹", "유통"], ["하이트진로", "식음료"], ["오뚜기", "식품"],
  ["나이키코리아", "스포츠/패션"], ["배달의민족", "IT/플랫폼"], ["토스", "핀테크"],
  ["무신사", "패션/이커머스"], ["야놀자", "여행/숙박"], ["마켓컬리", "이커머스"],
  ["직방", "부동산/IT"], ["리디", "콘텐츠"], ["두나무", "핀테크"],
  ["넥슨", "게임"], ["크래프톤", "게임"], ["CGV", "엔터테인먼트"],
  ["이마트", "유통"],
];

export const mockAdvertisers: Advertiser[] = data.map(([name, industry], i) => ({
  id: `adv-${String(i + 1).padStart(3, "0")}`,
  companyName: name,
  industry,
  contactName: `담당자${i + 1}`,
  contactEmail: `contact${i + 1}@${name.replace(/\s/g, "").toLowerCase()}.com`,
  contactPhone: `02-${String(1000 + i * 11).slice(0, 4)}-${String(2000 + i * 17).slice(0, 4)}`,
  status: i % 5 === 4 ? "inactive" as const : "active" as const,
  activeCampaigns: Math.floor(Math.random() * 4) + 1,
  totalBudget: (Math.floor(Math.random() * 50) + 5) * 1000000,
  createdAt: new Date(2025, i % 12, (i % 28) + 1).toISOString(),
}));
