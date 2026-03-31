"use client";

import { useState } from "react";
import { mockMaterials, mockInspections } from "@/lib/mock/materials";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { OpenCanvas } from "@/components/common/open-canvas";
import { PageHeader } from "@/components/common/page-header";
import { PageTabs } from "@/components/common/page-tabs";
import { MATERIAL_STATUS_LABELS, INSPECTION_STATUS_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { Material, InspectionResult } from "@/lib/types";

const materialColumns: Column<Material>[] = [
  { key: "name", label: "소재명", sortable: true },
  { key: "type", label: "유형", render: (r) => ({ image: "이미지", video: "영상", html5: "HTML5" }[r.type]) },
  { key: "advertiser", label: "광고주", sortable: true },
  { key: "status", label: "상태", render: (r) => <StatusBadge status={r.status} label={MATERIAL_STATUS_LABELS[r.status] ?? r.status} /> },
  { key: "registeredAt", label: "등록일", sortable: true, render: (r) => formatDate(r.registeredAt) },
];

const inspectionColumns: Column<InspectionResult>[] = [
  { key: "materialName", label: "소재명", sortable: true },
  { key: "status", label: "검수상태", render: (r) => <StatusBadge status={r.status} label={MATERIAL_STATUS_LABELS[r.status] ?? r.status} /> },
  { key: "inspector", label: "검수자" },
  { key: "inspectedAt", label: "검수일시", sortable: true, render: (r) => formatDate(r.inspectedAt) },
];

const tabs = [
  { id: "materials", label: "소재 목록", count: mockMaterials.length },
  { id: "inspections", label: "검수 현황", count: mockInspections.length },
];

export default function ContentPage() {
  const [tab, setTab] = useState("materials");
  const [selectedMat, setSelectedMat] = useState<Material | null>(null);
  const [selectedInsp, setSelectedInsp] = useState<InspectionResult | null>(null);

  return (
    <>
      <PageHeader title="콘텐츠 관리" />
      <PageTabs tabs={tabs} activeTab={tab} onTabChange={setTab} />

      {tab === "materials" && (
        <DataTable
          columns={materialColumns}
          data={mockMaterials}
          onRowClick={(r) => setSelectedMat(r)}
          searchKey="name"
          searchPlaceholder="소재명 검색..."
        />
      )}

      {tab === "inspections" && (
        <DataTable
          columns={inspectionColumns}
          data={mockInspections}
          onRowClick={(r) => setSelectedInsp(r)}
          searchKey="materialName"
          searchPlaceholder="소재명 검색..."
        />
      )}

      <OpenCanvas open={!!selectedMat} onClose={() => setSelectedMat(null)} title="소재 상세">
        {selectedMat && (
          <div className="space-y-5">
            <div className="aspect-video rounded-lg bg-muted flex items-center justify-center text-muted-foreground text-sm">
              소재 미리보기
            </div>
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted-foreground">소재명</dt><dd className="font-medium">{selectedMat.name}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">유형</dt><dd className="font-medium">{{ image: "이미지", video: "영상", html5: "HTML5" }[selectedMat.type]}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">광고주</dt><dd className="font-medium">{selectedMat.advertiser}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">해상도</dt><dd className="font-medium">{selectedMat.resolution}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">상태</dt><dd><StatusBadge status={selectedMat.status} label={MATERIAL_STATUS_LABELS[selectedMat.status] ?? selectedMat.status} /></dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">등록자</dt><dd className="font-medium">{selectedMat.registeredBy}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">등록일</dt><dd className="font-medium">{formatDate(selectedMat.registeredAt)}</dd></div>
            </dl>
          </div>
        )}
      </OpenCanvas>

      <OpenCanvas open={!!selectedInsp} onClose={() => setSelectedInsp(null)} title="검수 결과 상세">
        {selectedInsp && (
          <div className="space-y-5">
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted-foreground">소재명</dt><dd className="font-medium">{selectedInsp.materialName}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">검수자</dt><dd className="font-medium">{selectedInsp.inspector}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">검수일시</dt><dd className="font-medium">{formatDate(selectedInsp.inspectedAt)}</dd></div>
            </dl>
            <div>
              <h4 className="text-[13px] font-semibold text-muted-foreground mb-3">검수 항목</h4>
              <div className="space-y-2">
                {selectedInsp.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border border-border/50 p-3 text-[13px]">
                    <span className="text-foreground">{item.name}</span>
                    <StatusBadge status={item.status} label={INSPECTION_STATUS_LABELS[item.status] ?? item.status} />
                  </div>
                ))}
              </div>
            </div>
            {selectedInsp.comment && (
              <div>
                <h4 className="text-[13px] font-semibold text-muted-foreground mb-2">코멘트</h4>
                <p className="text-[13px] text-foreground rounded-lg bg-muted p-3">{selectedInsp.comment}</p>
              </div>
            )}
          </div>
        )}
      </OpenCanvas>
    </>
  );
}
