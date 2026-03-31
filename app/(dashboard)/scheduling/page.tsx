"use client";

import { useState } from "react";
import { mockPlaylists } from "@/lib/mock/playlists";
import { mockSchedules } from "@/lib/mock/schedules";
import { mockSlots } from "@/lib/mock/slots";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { PageHeader } from "@/components/common/page-header";
import { PageTabs } from "@/components/common/page-tabs";
import { cn } from "@/lib/utils";
import type { Playlist, Schedule, SlotInfo } from "@/lib/types";

const playlistCols: Column<Playlist>[] = [
  { key: "name", label: "이름", sortable: true },
  { key: "items", label: "소재 수", render: (r) => `${r.items.length}개` },
  { key: "totalDuration", label: "총 시간", render: (r) => `${r.totalDuration}초` },
  { key: "naverSlots", label: "네이버 슬롯", sortable: true },
  { key: "status", label: "상태", render: (r) => <StatusBadge status={r.status} label={{ active: "활성", inactive: "비활성", draft: "초안" }[r.status]} /> },
];

const scheduleCols: Column<Schedule>[] = [
  { key: "name", label: "이름", sortable: true },
  { key: "mediaName", label: "매체" },
  { key: "playlistName", label: "재생목록" },
  { key: "priority", label: "우선순위", sortable: true, render: (r) => (
    <span className={cn(
      "rounded-full px-2 py-0.5 text-[11px] font-semibold",
      r.priority === 1 ? "bg-naver-red-light text-naver-red" :
      r.priority === 2 ? "bg-naver-orange-light text-[#e65100]" :
      "bg-gray-100 dark:bg-gray-800 text-gray-500"
    )}>P{r.priority}</span>
  )},
  { key: "status", label: "상태", render: (r) => <StatusBadge status={r.status} label={{ active: "활성", inactive: "비활성", pending: "대기", ended: "종료" }[r.status] ?? r.status} /> },
];

const tabs = [
  { id: "playlists", label: "재생목록", count: mockPlaylists.length },
  { id: "schedules", label: "편성표", count: mockSchedules.length },
  { id: "slots", label: "구좌현황" },
];

export default function SchedulingPage() {
  const [tab, setTab] = useState("playlists");

  return (
    <>
      <PageHeader title="편성 관리" />
      <PageTabs tabs={tabs} activeTab={tab} onTabChange={setTab} />

      {tab === "playlists" && (
        <DataTable columns={playlistCols} data={mockPlaylists} searchKey="name" searchPlaceholder="재생목록 검색..." />
      )}
      {tab === "schedules" && (
        <DataTable columns={scheduleCols} data={mockSchedules} searchKey="name" searchPlaceholder="편성표 검색..." />
      )}
      {tab === "slots" && <SlotDashboard slots={mockSlots} />}
    </>
  );
}

function SlotDashboard({ slots }: { slots: SlotInfo[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {slots.map((s) => (
        <div key={s.mediaId} className="rounded-[14px] border border-border bg-card p-4">
          <h4 className="mb-3 truncate text-[13px] font-semibold text-foreground">{s.mediaName}</h4>
          <div className="mb-3 h-3 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${s.occupancyRate}%` }} />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
            <div>
              <p className="font-semibold text-foreground">{s.occupiedSlots}</p>
              <p className="text-muted-foreground">사용중</p>
            </div>
            <div>
              <p className="font-semibold text-naver-green">{s.availableSlots}</p>
              <p className="text-muted-foreground">가용</p>
            </div>
            <div>
              <p className="font-semibold text-naver-orange">{s.reservedSlots}</p>
              <p className="text-muted-foreground">예약</p>
            </div>
          </div>
          <p className="mt-2 text-center text-[12px] font-semibold text-primary">{s.occupancyRate}% 점유</p>
        </div>
      ))}
    </div>
  );
}
