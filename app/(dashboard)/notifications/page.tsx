"use client";

import { useState } from "react";
import { mockNotifications } from "@/lib/mock/notifications";
import { PageHeader } from "@/components/common/page-header";
import { FilterSelect } from "@/components/common/filter-bar";
import { NOTIFICATION_CATEGORY_LABELS } from "@/lib/constants";
import { formatDateTime, cn } from "@/lib/utils";
import { Bell, Monitor, Film, Megaphone, CalendarDays, Settings, BarChart3 } from "lucide-react";


const categoryIcons: Record<string, typeof Bell> = {
  media: Monitor,
  material: Film,
  campaign: Megaphone,
  scheduling: CalendarDays,
  system: Settings,
  report: BarChart3,
};

export default function NotificationsPage() {
  const [categoryFilter, setCategoryFilter] = useState("");
  const [readFilter, setReadFilter] = useState("");

  const filtered = mockNotifications.filter((n) => {
    if (categoryFilter && n.category !== categoryFilter) return false;
    if (readFilter === "unread" && n.isRead) return false;
    if (readFilter === "read" && !n.isRead) return false;
    return true;
  });

  return (
    <>
      <PageHeader title="알림" description={`${mockNotifications.filter((n) => !n.isRead).length}개의 읽지 않은 알림`} />
      <div className="mb-4 flex gap-2">
        <FilterSelect
          label="카테고리"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={Object.entries(NOTIFICATION_CATEGORY_LABELS).map(([v, l]) => ({ value: v, label: l }))}
        />
        <FilterSelect
          label="읽음 상태"
          value={readFilter}
          onChange={setReadFilter}
          options={[{ value: "unread", label: "안읽음" }, { value: "read", label: "읽음" }]}
        />
      </div>

      <div className="space-y-1">
        {filtered.map((n) => {
          const Icon = categoryIcons[n.category] ?? Bell;
          return (
            <div
              key={n.id}
              className={cn(
                "flex gap-3 rounded-xl border border-border/50 p-4 transition-colors hover:bg-muted/30",
                !n.isRead && "bg-primary/5 border-primary/20"
              )}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="mr-2 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                      {NOTIFICATION_CATEGORY_LABELS[n.category]}
                    </span>
                    <span className="text-[13px] font-semibold text-foreground">{n.title}</span>
                  </div>
                  {!n.isRead && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </div>
                <p className="mt-1 text-[12px] text-muted-foreground">{n.message}</p>
                <p className="mt-1.5 text-[11px] text-muted-foreground">{formatDateTime(n.createdAt)}</p>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="py-16 text-center text-sm text-muted-foreground">알림이 없습니다</div>
        )}
      </div>
    </>
  );
}
