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
  /** pathname.startsWith 매칭에 사용할 접두사 (기본: href) */
  activePrefix?: string;
}

export const SIDEBAR_MENU: SidebarMenuItem[] = [
  { label: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { label: "매체", href: "/media", icon: Monitor },
  { label: "콘텐츠", href: "/materials", icon: Film },
  { label: "편성", href: "/scheduling/playlists", icon: CalendarDays, activePrefix: "/scheduling" },
  { label: "캠페인", href: "/campaigns", icon: Megaphone, activePrefix: "/campaigns" },
  { label: "리포트", href: "/reports", icon: BarChart3 },
  { label: "관리", href: "/users", icon: Settings, activePrefix: "/users" },
];

export const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  active: { bg: "bg-naver-green-light", text: "text-naver-green", dot: "bg-naver-green" },
  online: { bg: "bg-naver-green-light", text: "text-naver-green", dot: "bg-naver-green" },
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
  cancelled: { bg: "bg-naver-red-light", text: "text-naver-red", dot: "bg-naver-red" },
  paused: { bg: "bg-naver-purple-light", text: "text-naver-purple", dot: "bg-naver-purple" },
  completed: { bg: "bg-naver-cyan/10", text: "text-naver-cyan", dot: "bg-naver-cyan" },
  ended: { bg: "bg-naver-cyan/10", text: "text-naver-cyan", dot: "bg-naver-cyan" },
};

export const ROLE_LABELS: Record<string, string> = {
  admin: "어드민",
  media_company: "매체사",
  operation_agency: "운영대행사",
  sales_agency: "영업대행사",
};

export const MEDIA_STATUS_LABELS: Record<string, string> = {
  online: "정상",
  offline: "오프라인",
  anomaly: "이상",
};

export const CAMPAIGN_STATUS_LABELS: Record<string, string> = {
  draft: "초안",
  running: "집행중",
  completed: "완료",
  cancelled: "취소",
};

export const CAMPAIGN_TYPE_LABELS: Record<string, string> = {
  direct: "직접판매",
  house: "자사광고",
  filler: "필러",
  naver: "네이버",
};

export const MATERIAL_STATUS_LABELS: Record<string, string> = {
  draft: "등록 대기",
  inspecting: "검수중",
  approved: "검수완료",
  rejected: "검수실패",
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
