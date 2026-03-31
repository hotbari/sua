"use client";

import { usePathname } from "next/navigation";
import { NotificationDropdown } from "./notification-dropdown";
import { UserDropdown } from "./user-dropdown";
import { ThemeToggle } from "./theme-toggle";
import { MobileSidebar } from "./mobile-sidebar";

const PAGE_TITLES: Record<string, string> = {
  "/dashboard": "운영 현황",
  "/media": "매체 관리",
  "/content": "콘텐츠 관리",
  "/scheduling": "편성 관리",
  "/campaigns": "캠페인 관리",
  "/reports": "리포트",
  "/admin": "시스템 관리",
  "/notifications": "알림",
  "/my-page": "마이페이지",
};

export function Topbar() {
  const pathname = usePathname();
  const matchedKey = Object.keys(PAGE_TITLES).find((key) => pathname.startsWith(key));
  const title = matchedKey ? PAGE_TITLES[matchedKey] : "DOOH CMS";

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-card px-4 lg:px-7">
      <div className="flex items-center gap-3">
        <MobileSidebar />
        <h1 className="text-[17px] font-bold text-foreground">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <NotificationDropdown />
        <UserDropdown />
      </div>
    </header>
  );
}
