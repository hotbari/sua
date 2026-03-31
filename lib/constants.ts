import {
  LayoutDashboard,
  Monitor,
  Film,
  CalendarDays,
  Megaphone,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface SidebarMenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

export const SIDEBAR_MENU: SidebarMenuItem[] = [
  { label: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { label: "매체", href: "/media", icon: Monitor },
  { label: "콘텐츠", href: "/content", icon: Film },
  { label: "편성", href: "/scheduling", icon: CalendarDays },
  { label: "캠페인", href: "/campaigns", icon: Megaphone },
  { label: "리포트", href: "/reports", icon: BarChart3 },
  { label: "관리", href: "/admin", icon: Settings },
];

export const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  active: { bg: "bg-naver-green-light", text: "text-naver-green", dot: "bg-naver-green" },
  online: { bg: "bg-naver-green-light", text: "text-naver-green", dot: "bg-naver-green" },
  approved: { bg: "bg-naver-green-light", text: "text-naver-green", dot: "bg-naver-green" },
  running: { bg: "bg-naver-blue-light", text: "text-naver-blue", dot: "bg-naver-blue" },
  pending: { bg: "bg-naver-orange-light", text: "text-[#e65100]", dot: "bg-naver-orange" },
  review: { bg: "bg-naver-orange-light", text: "text-[#e65100]", dot: "bg-naver-orange" },
  inspecting: { bg: "bg-naver-orange-light", text: "text-[#e65100]", dot: "bg-naver-orange" },
  offline: { bg: "bg-gray-100 dark:bg-gray-800", text: "text-gray-500", dot: "bg-gray-400" },
  inactive: { bg: "bg-gray-100 dark:bg-gray-800", text: "text-gray-500", dot: "bg-gray-400" },
  draft: { bg: "bg-gray-100 dark:bg-gray-800", text: "text-gray-500", dot: "bg-gray-400" },
  rejected: { bg: "bg-naver-red-light", text: "text-naver-red", dot: "bg-naver-red" },
  anomaly: { bg: "bg-naver-red-light", text: "text-naver-red", dot: "bg-naver-red" },
  error: { bg: "bg-naver-red-light", text: "text-naver-red", dot: "bg-naver-red" },
  paused: { bg: "bg-naver-purple-light", text: "text-naver-purple", dot: "bg-naver-purple" },
  completed: { bg: "bg-naver-cyan/10", text: "text-naver-cyan", dot: "bg-naver-cyan" },
  ended: { bg: "bg-naver-cyan/10", text: "text-naver-cyan", dot: "bg-naver-cyan" },
};

export const ROLE_LABELS: Record<string, string> = {
  super_admin: "슈퍼 관리자",
  admin: "관리자",
  operator: "운영자",
  viewer: "뷰어",
};

export const MEDIA_STATUS_LABELS: Record<string, string> = {
  online: "정상",
  offline: "오프라인",
  anomaly: "이상",
};

export const CAMPAIGN_STATUS_LABELS: Record<string, string> = {
  draft: "초안",
  pending: "승인 대기",
  approved: "승인됨",
  running: "집행중",
  paused: "일시중지",
  completed: "완료",
  rejected: "반려",
};

export const CAMPAIGN_TYPE_LABELS: Record<string, string> = {
  guaranteed: "보장형",
  programmatic: "프로그래매틱",
  direct: "직접 판매",
  house: "자사 광고",
};

export const MATERIAL_STATUS_LABELS: Record<string, string> = {
  draft: "등록 대기",
  inspecting: "검수중",
  approved: "승인",
  rejected: "반려",
};

export const INSPECTION_STATUS_LABELS: Record<string, string> = {
  pending: "대기",
  pass: "통과",
  fail: "실패",
};

export const NOTIFICATION_CATEGORY_LABELS: Record<string, string> = {
  media: "매체",
  material: "소재",
  campaign: "캠페인",
  scheduling: "편성",
  system: "시스템",
  report: "리포트",
};
