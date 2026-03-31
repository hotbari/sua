"use client";

import { useState } from "react";
import { mockCampaigns } from "@/lib/mock/campaigns";
import { mockAdvertisers } from "@/lib/mock/advertisers";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { OpenCanvas } from "@/components/common/open-canvas";
import { PageHeader } from "@/components/common/page-header";
import { PageTabs } from "@/components/common/page-tabs";
import { CAMPAIGN_STATUS_LABELS, CAMPAIGN_TYPE_LABELS } from "@/lib/constants";
import { formatDate, formatNumber } from "@/lib/utils";
import type { Campaign, Advertiser } from "@/lib/types";

const campaignCols: Column<Campaign>[] = [
  { key: "name", label: "캠페인명", sortable: true },
  { key: "type", label: "유형", render: (r) => CAMPAIGN_TYPE_LABELS[r.type] ?? r.type },
  { key: "status", label: "상태", render: (r) => <StatusBadge status={r.status} label={CAMPAIGN_STATUS_LABELS[r.status] ?? r.status} /> },
  { key: "advertiser", label: "광고주", sortable: true },
  { key: "budget", label: "예산", sortable: true, render: (r) => `${formatNumber(Math.round(r.budget / 10000))}만원` },
  { key: "startDate", label: "기간", render: (r) => `${formatDate(r.startDate)} ~ ${formatDate(r.endDate)}` },
];

const advertiserCols: Column<Advertiser>[] = [
  { key: "companyName", label: "회사명", sortable: true },
  { key: "industry", label: "업종", sortable: true },
  { key: "activeCampaigns", label: "활성 캠페인", sortable: true },
  { key: "status", label: "상태", render: (r) => <StatusBadge status={r.status} label={r.status === "active" ? "활성" : "비활성"} /> },
  { key: "totalBudget", label: "총 예산", sortable: true, render: (r) => `${formatNumber(Math.round(r.totalBudget / 10000))}만원` },
];

const tabs = [
  { id: "campaigns", label: "캠페인", count: mockCampaigns.length },
  { id: "advertisers", label: "광고주", count: mockAdvertisers.length },
];

export default function CampaignsPage() {
  const [tab, setTab] = useState("campaigns");
  const [selectedCam, setSelectedCam] = useState<Campaign | null>(null);
  const [selectedAdv, setSelectedAdv] = useState<Advertiser | null>(null);

  return (
    <>
      <PageHeader title="캠페인 관리" />
      <PageTabs tabs={tabs} activeTab={tab} onTabChange={setTab} />

      {tab === "campaigns" && (
        <DataTable
          columns={campaignCols}
          data={mockCampaigns}
          onRowClick={(r) => setSelectedCam(r)}
          searchKey="name"
          searchPlaceholder="캠페인명 검색..."
        />
      )}
      {tab === "advertisers" && (
        <DataTable
          columns={advertiserCols}
          data={mockAdvertisers}
          onRowClick={(r) => setSelectedAdv(r)}
          searchKey="companyName"
          searchPlaceholder="광고주 검색..."
        />
      )}

      <OpenCanvas open={!!selectedCam} onClose={() => setSelectedCam(null)} title="캠페인 상세">
        {selectedCam && (
          <div className="space-y-5">
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted-foreground">캠페인명</dt><dd className="font-medium">{selectedCam.name}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">유형</dt><dd className="font-medium">{CAMPAIGN_TYPE_LABELS[selectedCam.type]}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">상태</dt><dd><StatusBadge status={selectedCam.status} label={CAMPAIGN_STATUS_LABELS[selectedCam.status] ?? selectedCam.status} /></dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">광고주</dt><dd className="font-medium">{selectedCam.advertiser}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">예산</dt><dd className="font-medium">{formatNumber(selectedCam.budget)}원</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">집행액</dt><dd className="font-medium">{formatNumber(selectedCam.spent)}원</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">기간</dt><dd className="font-medium">{formatDate(selectedCam.startDate)} ~ {formatDate(selectedCam.endDate)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">타겟 매체</dt><dd className="font-medium">{selectedCam.targetMedia}개</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">소재 수</dt><dd className="font-medium">{selectedCam.materialCount}개</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">노출수</dt><dd className="font-medium">{formatNumber(selectedCam.impressions)}</dd></div>
            </dl>
            <div>
              <h4 className="text-[13px] font-semibold text-muted-foreground mb-2">예산 소진률</h4>
              <div className="h-3 w-full rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary" style={{ width: `${Math.round((selectedCam.spent / selectedCam.budget) * 100)}%` }} />
              </div>
              <p className="mt-1 text-[12px] text-muted-foreground text-right">{Math.round((selectedCam.spent / selectedCam.budget) * 100)}%</p>
            </div>
          </div>
        )}
      </OpenCanvas>

      <OpenCanvas open={!!selectedAdv} onClose={() => setSelectedAdv(null)} title="광고주 상세">
        {selectedAdv && (
          <dl className="space-y-2 text-[13px]">
            <div className="flex justify-between"><dt className="text-muted-foreground">회사명</dt><dd className="font-medium">{selectedAdv.companyName}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">업종</dt><dd className="font-medium">{selectedAdv.industry}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">담당자</dt><dd className="font-medium">{selectedAdv.contactName}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">이메일</dt><dd className="font-medium">{selectedAdv.contactEmail}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">전화</dt><dd className="font-medium">{selectedAdv.contactPhone}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">상태</dt><dd><StatusBadge status={selectedAdv.status} label={selectedAdv.status === "active" ? "활성" : "비활성"} /></dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">활성 캠페인</dt><dd className="font-medium">{selectedAdv.activeCampaigns}건</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">총 예산</dt><dd className="font-medium">{formatNumber(selectedAdv.totalBudget)}원</dd></div>
          </dl>
        )}
      </OpenCanvas>
    </>
  );
}
