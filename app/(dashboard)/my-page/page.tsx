"use client";

import { useState } from "react";
import { currentUser } from "@/lib/mock/users";
import { PageHeader } from "@/components/common/page-header";
import { ROLE_LABELS } from "@/lib/constants";
import { cn, formatDateTime } from "@/lib/utils";
import { User, Lock, Bell, Shield, Clock, Settings } from "lucide-react";

const sidebarTabs = [
  { id: "profile", label: "기본정보", icon: User },
  { id: "password", label: "비밀번호 변경", icon: Lock },
  { id: "notifications", label: "알림 설정", icon: Bell },
  { id: "sessions", label: "세션 관리", icon: Shield },
  { id: "activity", label: "활동 내역", icon: Clock },
  { id: "account", label: "계정 설정", icon: Settings },
];

export default function MyPage() {
  const [tab, setTab] = useState("profile");

  return (
    <>
      <PageHeader title="마이페이지" />
      <div className="flex gap-6">
        <nav className="hidden w-[200px] shrink-0 space-y-1 md:block">
          {sidebarTabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors",
                  tab === t.id ? "bg-accent text-primary font-semibold" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </nav>

        <div className="flex-1 rounded-[14px] border border-border bg-card p-6">
          {tab === "profile" && <ProfileForm />}
          {tab === "password" && <PasswordForm />}
          {tab === "notifications" && <NotificationSettings />}
          {tab === "sessions" && <SessionList />}
          {tab === "activity" && <ActivityTimeline />}
          {tab === "account" && <AccountSettings />}
        </div>
      </div>
    </>
  );
}

function ProfileForm() {
  return (
    <div className="space-y-5">
      <h3 className="text-[15px] font-bold text-foreground">기본정보</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ["이름", currentUser.name],
          ["이메일", currentUser.email],
          ["역할", ROLE_LABELS[currentUser.role]],
          ["소속", currentUser.organization],
          ["부서", currentUser.department],
          ["전화", currentUser.phone],
        ].map(([label, value]) => (
          <div key={label}>
            <label className="text-[12px] font-medium text-muted-foreground">{label}</label>
            <input
              readOnly
              value={value}
              className="mt-1 w-full rounded-lg border border-input bg-muted px-3 py-2 text-[13px] text-foreground"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function PasswordForm() {
  return (
    <div className="space-y-5">
      <h3 className="text-[15px] font-bold text-foreground">비밀번호 변경</h3>
      <div className="max-w-sm space-y-4">
        {["현재 비밀번호", "새 비밀번호", "새 비밀번호 확인"].map((label) => (
          <div key={label}>
            <label className="text-[12px] font-medium text-muted-foreground">{label}</label>
            <input type="password" placeholder="••••••••" className="mt-1 w-full rounded-lg border border-input bg-card px-3 py-2 text-[13px] placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 focus:outline-none" />
          </div>
        ))}
        <button className="rounded-lg bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:bg-naver-green-hover">변경하기</button>
      </div>
    </div>
  );
}

function NotificationSettings() {
  const settings = [
    { label: "매체 상태 변경 알림", desc: "매체가 오프라인/이상 상태로 변경될 때" },
    { label: "소재 검수 결과 알림", desc: "소재 검수 완료 시" },
    { label: "캠페인 상태 변경 알림", desc: "캠페인 시작/종료/일시중지 시" },
    { label: "편성 충돌 알림", desc: "편성표 충돌 발생 시" },
    { label: "시스템 공지", desc: "업데이트, 정기점검 등" },
    { label: "이메일 알림", desc: "주요 알림을 이메일로도 수신" },
  ];
  return (
    <div className="space-y-5">
      <h3 className="text-[15px] font-bold text-foreground">알림 설정</h3>
      <div className="space-y-3">
        {settings.map((s, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-border/50 p-4">
            <div>
              <p className="text-[13px] font-medium text-foreground">{s.label}</p>
              <p className="text-[12px] text-muted-foreground">{s.desc}</p>
            </div>
            <button className={cn(
              "relative h-6 w-11 rounded-full transition-colors",
              i < 4 ? "bg-primary" : "bg-muted"
            )}>
              <span className={cn(
                "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                i < 4 ? "left-[22px]" : "left-0.5"
              )} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SessionList() {
  const sessions = [
    { device: "Chrome / macOS", ip: "192.168.1.100", lastActive: "2026-03-31T10:30:00Z", current: true },
    { device: "Safari / iOS", ip: "192.168.1.105", lastActive: "2026-03-30T18:45:00Z", current: false },
    { device: "Firefox / Windows", ip: "10.0.0.50", lastActive: "2026-03-28T14:20:00Z", current: false },
  ];
  return (
    <div className="space-y-5">
      <h3 className="text-[15px] font-bold text-foreground">세션 관리</h3>
      <div className="space-y-3">
        {sessions.map((s, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-border/50 p-4">
            <div>
              <p className="text-[13px] font-medium text-foreground">
                {s.device}
                {s.current && <span className="ml-2 rounded bg-naver-green-light px-1.5 py-0.5 text-[10px] font-semibold text-naver-green">현재</span>}
              </p>
              <p className="text-[12px] text-muted-foreground">{s.ip} · {formatDateTime(s.lastActive)}</p>
            </div>
            {!s.current && (
              <button className="text-[12px] text-destructive hover:underline">종료</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ActivityTimeline() {
  const activities = [
    { action: "로그인", time: "2026-03-31T10:30:00Z" },
    { action: "캠페인 '삼성 갤럭시 S26' 승인", time: "2026-03-31T09:15:00Z" },
    { action: "소재 검수 완료 (3건)", time: "2026-03-30T16:40:00Z" },
    { action: "편성표 수정 - 강남역", time: "2026-03-30T14:20:00Z" },
    { action: "사용자 '최유진' 초대", time: "2026-03-29T11:00:00Z" },
    { action: "리포트 다운로드 - 매체 송출", time: "2026-03-29T09:30:00Z" },
    { action: "로그인", time: "2026-03-29T09:00:00Z" },
  ];
  return (
    <div className="space-y-5">
      <h3 className="text-[15px] font-bold text-foreground">활동 내역</h3>
      <div className="space-y-0">
        {activities.map((a, i) => (
          <div key={i} className="flex gap-3 border-l-2 border-border pb-5 pl-4 last:pb-0">
            <div className="-ml-[21px] mt-0.5 h-3 w-3 shrink-0 rounded-full border-2 border-primary bg-card" />
            <div>
              <p className="text-[13px] text-foreground">{a.action}</p>
              <p className="text-[11px] text-muted-foreground">{formatDateTime(a.time)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountSettings() {
  return (
    <div className="space-y-5">
      <h3 className="text-[15px] font-bold text-foreground">계정 설정</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border border-border/50 p-4">
          <div>
            <p className="text-[13px] font-medium text-foreground">2단계 인증</p>
            <p className="text-[12px] text-muted-foreground">보안 강화를 위해 2단계 인증을 설정합니다</p>
          </div>
          <button className="rounded-lg border border-border px-3 py-1.5 text-[12px] font-medium text-foreground hover:bg-muted">설정하기</button>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-destructive/30 p-4">
          <div>
            <p className="text-[13px] font-medium text-destructive">계정 비활성화</p>
            <p className="text-[12px] text-muted-foreground">계정을 비활성화하면 시스템 접근이 제한됩니다</p>
          </div>
          <button className="rounded-lg border border-destructive px-3 py-1.5 text-[12px] font-medium text-destructive hover:bg-destructive/10">비활성화</button>
        </div>
      </div>
    </div>
  );
}
