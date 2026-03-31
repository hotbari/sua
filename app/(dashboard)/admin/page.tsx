"use client";

import { useState } from "react";
import { mockUsers } from "@/lib/mock/users";
import { mockAuditLogs } from "@/lib/mock/audit-logs";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { OpenCanvas } from "@/components/common/open-canvas";
import { PageHeader } from "@/components/common/page-header";
import { PageTabs } from "@/components/common/page-tabs";
import { ROLE_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";
import type { User, AuditLog } from "@/lib/types";

const userCols: Column<User>[] = [
  { key: "name", label: "이름", sortable: true },
  { key: "email", label: "이메일", sortable: true },
  { key: "role", label: "역할", render: (r) => ROLE_LABELS[r.role] ?? r.role },
  { key: "status", label: "상태", render: (r) => <StatusBadge status={r.status} label={r.status === "active" ? "활성" : r.status === "inactive" ? "비활성" : "정지"} /> },
  { key: "organization", label: "소속" },
];

const auditCols: Column<AuditLog>[] = [
  { key: "timestamp", label: "일시", sortable: true, render: (r) => formatDateTime(r.timestamp) },
  { key: "category", label: "카테고리", sortable: true },
  { key: "action", label: "액션" },
  { key: "actor", label: "수행자" },
  { key: "description", label: "설명" },
];

const tabs = [
  { id: "users", label: "사용자 관리", count: mockUsers.length },
  { id: "audit", label: "감사 로그", count: mockAuditLogs.length },
];

export default function AdminPage() {
  const [tab, setTab] = useState("users");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  return (
    <>
      <PageHeader title="시스템 관리" />
      <PageTabs tabs={tabs} activeTab={tab} onTabChange={setTab} />

      {tab === "users" && (
        <DataTable
          columns={userCols}
          data={mockUsers}
          onRowClick={(r) => setSelectedUser(r)}
          searchKey="name"
          searchPlaceholder="이름 검색..."
        />
      )}
      {tab === "audit" && (
        <DataTable
          columns={auditCols}
          data={mockAuditLogs}
          onRowClick={(r) => setSelectedLog(r)}
          searchKey="description"
          searchPlaceholder="설명 검색..."
        />
      )}

      <OpenCanvas open={!!selectedUser} onClose={() => setSelectedUser(null)} title="사용자 상세">
        {selectedUser && (
          <dl className="space-y-2 text-[13px]">
            <div className="flex justify-between"><dt className="text-muted-foreground">이름</dt><dd className="font-medium">{selectedUser.name}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">이메일</dt><dd className="font-medium">{selectedUser.email}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">역할</dt><dd className="font-medium">{ROLE_LABELS[selectedUser.role]}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">상태</dt><dd><StatusBadge status={selectedUser.status} label={selectedUser.status === "active" ? "활성" : "비활성"} /></dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">소속</dt><dd className="font-medium">{selectedUser.organization}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">부서</dt><dd className="font-medium">{selectedUser.department}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">전화</dt><dd className="font-medium">{selectedUser.phone}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">마지막 로그인</dt><dd className="font-medium">{formatDateTime(selectedUser.lastLoginAt)}</dd></div>
          </dl>
        )}
      </OpenCanvas>

      <OpenCanvas open={!!selectedLog} onClose={() => setSelectedLog(null)} title="감사 로그 상세">
        {selectedLog && (
          <div className="space-y-5">
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between"><dt className="text-muted-foreground">일시</dt><dd className="font-medium">{formatDateTime(selectedLog.timestamp)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">카테고리</dt><dd className="font-medium">{selectedLog.category}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">액션</dt><dd className="font-medium">{selectedLog.action}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">수행자</dt><dd className="font-medium">{selectedLog.actor} ({selectedLog.actorRole})</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">리소스</dt><dd className="font-medium">{selectedLog.resourceName}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">IP</dt><dd className="font-medium">{selectedLog.ipAddress}</dd></div>
            </dl>
            {selectedLog.before && selectedLog.after && (
              <div>
                <h4 className="text-[13px] font-semibold text-muted-foreground mb-3">변경 내역</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-naver-red-light p-3">
                    <p className="text-[11px] font-semibold text-naver-red mb-1">변경 전</p>
                    <pre className="text-[11px] text-foreground whitespace-pre-wrap">{JSON.stringify(selectedLog.before, null, 2)}</pre>
                  </div>
                  <div className="rounded-lg bg-naver-green-light p-3">
                    <p className="text-[11px] font-semibold text-naver-green mb-1">변경 후</p>
                    <pre className="text-[11px] text-foreground whitespace-pre-wrap">{JSON.stringify(selectedLog.after, null, 2)}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </OpenCanvas>
    </>
  );
}
