"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { mockNotifications } from "@/lib/mock/notifications";
import { formatDateTime } from "@/lib/utils";
import { NOTIFICATION_CATEGORY_LABELS } from "@/lib/constants";

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const unreadCount = mockNotifications.filter((n) => !n.isRead).length;
  const recent = mockNotifications.slice(0, 8);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="relative flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-secondary"
      >
        <Bell className="h-[18px] w-[18px] text-muted-foreground" />
        {unreadCount > 0 && (
          <span className="absolute right-1.5 top-1.5 h-[7px] w-[7px] rounded-full border-[1.5px] border-card bg-destructive" />
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-[360px] rounded-xl border border-border bg-card shadow-lg">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="text-sm font-semibold text-foreground">알림</span>
            {unreadCount > 0 && (
              <span className="rounded-full bg-destructive px-2 py-0.5 text-[10px] font-bold text-destructive-foreground">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="max-h-[400px] overflow-y-auto">
            {recent.map((n) => (
              <div
                key={n.id}
                className={`border-b border-border/50 px-4 py-3 transition-colors hover:bg-secondary/50 ${!n.isRead ? "bg-primary/5" : ""}`}
              >
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {NOTIFICATION_CATEGORY_LABELS[n.category] ?? n.category}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-foreground">{n.title}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground">{n.message}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{formatDateTime(n.createdAt)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/notifications"
            onClick={() => setOpen(false)}
            className="block border-t border-border px-4 py-2.5 text-center text-[13px] font-medium text-primary hover:bg-secondary/50"
          >
            모든 알림 보기
          </Link>
        </div>
      )}
    </div>
  );
}
