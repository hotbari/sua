"use client";

import { useState } from "react";
import { mockMedia } from "@/lib/mock/media";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { OpenCanvas } from "@/components/common/open-canvas";
import { PageHeader } from "@/components/common/page-header";
import { FilterSelect } from "@/components/common/filter-bar";
import { MEDIA_STATUS_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";
import type { Media } from "@/lib/types";

const columns: Column<Media>[] = [
  { key: "name", label: "매체명", sortable: true },
  { key: "location", label: "위치", sortable: true },
  {
    key: "status", label: "상태", sortable: true,
    render: (row) => <StatusBadge status={row.status} label={MEDIA_STATUS_LABELS[row.status] ?? row.status} />,
  },
  { key: "displaySpec", label: "해상도", render: (row) => row.displaySpec.resolution },
  { key: "mediaCompany", label: "매체사", sortable: true },
  { key: "activeCampaigns", label: "활성 캠페인", sortable: true },
];

export default function MediaPage() {
  const [selected, setSelected] = useState<Media | null>(null);
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = statusFilter ? mockMedia.filter((m) => m.status === statusFilter) : mockMedia;

  return (
    <>
      <PageHeader title="매체 관리" description={`전체 ${mockMedia.length}개 매체`} />
      <DataTable
        columns={columns}
        data={filtered}
        onRowClick={(row) => setSelected(row)}
        searchKey="name"
        searchPlaceholder="매체명 검색..."
        filters={
          <FilterSelect
            label="상태"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: "online", label: "정상" },
              { value: "offline", label: "오프라인" },
              { value: "anomaly", label: "이상" },
            ]}
          />
        }
      />
      <OpenCanvas open={!!selected} onClose={() => setSelected(null)} title="매체 상세">
        {selected && (
          <div className="space-y-5">
            <div>
              <h4 className="text-[13px] font-semibold text-muted-foreground mb-2">기본 정보</h4>
              <dl className="space-y-2 text-[13px]">
                <div className="flex justify-between"><dt className="text-muted-foreground">매체명</dt><dd className="font-medium">{selected.name}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">위치</dt><dd className="font-medium">{selected.location}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">주소</dt><dd className="font-medium">{selected.address}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">매체사</dt><dd className="font-medium">{selected.mediaCompany}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">상태</dt><dd><StatusBadge status={selected.status} label={MEDIA_STATUS_LABELS[selected.status] ?? selected.status} /></dd></div>
              </dl>
            </div>
            <div>
              <h4 className="text-[13px] font-semibold text-muted-foreground mb-2">디스플레이 스펙</h4>
              <dl className="space-y-2 text-[13px]">
                <div className="flex justify-between"><dt className="text-muted-foreground">해상도</dt><dd className="font-medium">{selected.displaySpec.resolution}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">방향</dt><dd className="font-medium">{selected.displaySpec.orientation === "landscape" ? "가로" : "세로"}</dd></div>
              </dl>
            </div>
            <div>
              <h4 className="text-[13px] font-semibold text-muted-foreground mb-2">운영 현황</h4>
              <dl className="space-y-2 text-[13px]">
                <div className="flex justify-between"><dt className="text-muted-foreground">활성 캠페인</dt><dd className="font-medium">{selected.activeCampaigns}건</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">일일 노출수</dt><dd className="font-medium">{selected.dailyImpressions.toLocaleString()}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">마지막 연결</dt><dd className="font-medium">{formatDateTime(selected.lastHeartbeat)}</dd></div>
              </dl>
            </div>
          </div>
        )}
      </OpenCanvas>
    </>
  );
}
