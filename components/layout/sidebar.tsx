"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SIDEBAR_MENU } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-[220px] shrink-0 border-r border-sidebar-border bg-sidebar-bg lg:block sticky top-0 h-screen overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-extrabold text-primary-foreground">
          D
        </div>
        <div>
          <h2 className="text-[15px] font-bold leading-tight text-foreground">DOOH CMS</h2>
          <span className="text-[10px] text-muted-foreground">ADVoost Screen</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="py-3">
        <div className="px-4 pb-1.5 pt-4 text-[11px] font-semibold tracking-wide text-muted-foreground">
          메뉴
        </div>
        {SIDEBAR_MENU.map((item) => {
          const prefix = item.activePrefix ?? item.href;
          const isActive = pathname.startsWith(prefix) || (
            prefix === "/users" && pathname.startsWith("/audit-logs")
          ) || (
            prefix === "/campaigns" && pathname.startsWith("/advertisers")
          );
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "mx-2 my-0.5 flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-all",
                isActive
                  ? "bg-sidebar-active font-semibold text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
