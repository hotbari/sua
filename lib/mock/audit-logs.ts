import type { AuditLog } from "@/lib/types";

const categories: AuditLog["category"][] = ["user", "media", "material", "campaign", "scheduling", "system"];
const actions: AuditLog["action"][] = ["create", "update", "delete", "login", "approve", "reject", "export"];
const actors = ["김민수", "이서연", "박준호", "최유진", "정하늘", "한미래", "조성민"];
const roles = ["super_admin", "admin", "operator", "viewer"];

const descriptions = [
  "사용자 계정 생성", "매체 상태 변경", "소재 등록", "캠페인 승인",
  "편성표 수정", "시스템 설정 변경", "사용자 로그인", "소재 검수 완료",
  "캠페인 반려", "리포트 다운로드", "매체 등록", "재생목록 생성",
  "사용자 권한 변경", "편성 충돌 해결", "소재 삭제", "캠페인 생성",
  "매체 그룹 수정", "편성표 게시", "사용자 비활성화", "시스템 백업",
];

export const mockAuditLogs: AuditLog[] = Array.from({ length: 50 }, (_, i) => {
  const cat = categories[i % categories.length];
  const action = actions[i % actions.length];
  return {
    id: `log-${String(i + 1).padStart(3, "0")}`,
    category: cat,
    action,
    actor: actors[i % actors.length],
    actorRole: roles[i % roles.length],
    resourceType: cat,
    resourceId: `${cat}-${String(i + 1).padStart(3, "0")}`,
    resourceName: `${descriptions[i % descriptions.length]} 리소스`,
    description: descriptions[i % descriptions.length],
    before: action === "update" ? { status: "draft", name: "이전 값" } : undefined,
    after: action === "update" ? { status: "active", name: "변경된 값" } : undefined,
    ipAddress: `192.168.1.${100 + (i % 50)}`,
    timestamp: new Date(2026, 2, 31 - Math.floor(i / 3), 23 - (i % 12), (i * 7) % 60).toISOString(),
  };
});
