import type { AuthSession, DataScope, UserPermission } from "./types";

// ─── Mock 권한 조회 (Phase 3에서 실제 DB 조회로 교체) ──

/** 사용자의 권한 매핑 조회 (DB 조회 대행) */
async function fetchUserPermissions(_userId: string): Promise<UserPermission[]> {
  // TODO: Phase 3에서 DB 조회로 교체
  // SELECT target_type, target_id, material_scope FROM user_permissions WHERE user_id = $1
  return [];
}

// ─── DataScope 빌더 ────────────────────────────────────

/**
 * 세션 정보로부터 DataScope 생성
 * - admin: 전체 접근
 * - media_company: 본인 매체사 범위
 * - operation_agency / sales_agency: 부여받은 매체/그룹 범위
 */
export async function buildDataScope(session: AuthSession): Promise<DataScope> {
  if (session.role === "admin") {
    return {
      isFullAccess: true,
      mediaCompanyId: null,
      permittedMediaIds: [],
      permittedMediaGroupIds: [],
      materialScope: "all",
      userId: session.userId,
    };
  }

  if (session.role === "media_company") {
    return {
      isFullAccess: false,
      mediaCompanyId: session.mediaCompanyId,
      permittedMediaIds: [],
      permittedMediaGroupIds: [],
      materialScope: "all",
      userId: session.userId,
    };
  }

  // 대행사 역할: 부여받은 매체/그룹 조회
  const permissions = await fetchUserPermissions(session.userId);
  const mediaIds = permissions
    .filter((p) => p.targetType === "media")
    .map((p) => p.targetId);
  const groupIds = permissions
    .filter((p) => p.targetType === "media_group")
    .map((p) => p.targetId);
  const materialScope = permissions[0]?.materialScope ?? "all";

  return {
    isFullAccess: false,
    mediaCompanyId: session.mediaCompanyId,
    permittedMediaIds: mediaIds,
    permittedMediaGroupIds: groupIds,
    materialScope,
    userId: session.userId,
  };
}

// ─── 리소스별 스코프 필터 ──────────────────────────────

/** 타입 안전한 WHERE 조건 빌더 */
export interface ScopeCondition {
  /** SQL WHERE 절 (파라미터화) */
  where: string;
  /** 바인딩 파라미터 */
  params: unknown[];
}

/**
 * users 스코프 필터
 * - admin: 전체
 * - media_company: 본인 매체사 소속
 * - operation_agency: 하위 계정 (본인 agency 소속)
 * - sales_agency: 본인만
 */
export function usersScope(scope: DataScope, session: AuthSession): ScopeCondition {
  if (scope.isFullAccess) return { where: "1=1", params: [] };

  switch (session.role) {
    case "media_company":
      return { where: "users.media_company_id = $1", params: [scope.mediaCompanyId] };
    case "operation_agency":
      return { where: "users.agency_id = $1", params: [session.agencyId] };
    case "sales_agency":
      return { where: "users.id = $1", params: [scope.userId] };
    default:
      return { where: "1=0", params: [] };
  }
}

/**
 * media 스코프 필터
 * - admin: 전체
 * - media_company: 본인 매체사 매체
 * - operation_agency: 부여받은 매체
 * - sales_agency: 접근 불가 (hidden)
 */
export function mediaScope(scope: DataScope, session: AuthSession): ScopeCondition {
  if (scope.isFullAccess) return { where: "1=1", params: [] };

  if (session.role === "media_company") {
    return { where: "media.media_company_id = $1", params: [scope.mediaCompanyId] };
  }

  if (session.role === "operation_agency") {
    if (scope.permittedMediaIds.length === 0) return { where: "1=0", params: [] };
    return {
      where: `media.id = ANY($1)`,
      params: [scope.permittedMediaIds],
    };
  }

  return { where: "1=0", params: [] };
}

/**
 * materials 스코프 필터
 * - admin: 전체
 * - media_company: 본인 매체사 매체의 소재
 * - operation_agency: 부여받은 매체의 소재
 * - sales_agency: scope=all → 해당 매체 전체, scope=own → 본인 등록만
 */
export function materialsScope(scope: DataScope, session: AuthSession): ScopeCondition {
  if (scope.isFullAccess) return { where: "1=1", params: [] };

  if (session.role === "media_company") {
    return {
      where: "materials.media_id IN (SELECT id FROM media WHERE media_company_id = $1)",
      params: [scope.mediaCompanyId],
    };
  }

  if (session.role === "operation_agency") {
    if (scope.permittedMediaIds.length === 0) return { where: "1=0", params: [] };
    return {
      where: "materials.media_id = ANY($1)",
      params: [scope.permittedMediaIds],
    };
  }

  if (session.role === "sales_agency") {
    const mediaFilter = scope.permittedMediaIds.length > 0
      ? "materials.media_id = ANY($1)"
      : "1=0";

    if (scope.materialScope === "own") {
      return {
        where: `(${mediaFilter}) AND materials.created_by = $${scope.permittedMediaIds.length > 0 ? 2 : 1}`,
        params: scope.permittedMediaIds.length > 0
          ? [scope.permittedMediaIds, scope.userId]
          : [scope.userId],
      };
    }
    return { where: mediaFilter, params: [scope.permittedMediaIds] };
  }

  return { where: "1=0", params: [] };
}

/**
 * campaigns 스코프 필터
 */
export function campaignsScope(scope: DataScope, session: AuthSession): ScopeCondition {
  if (scope.isFullAccess) return { where: "1=1", params: [] };

  if (session.role === "media_company") {
    return { where: "campaigns.media_company_id = $1", params: [scope.mediaCompanyId] };
  }

  // 대행사: 부여받은 매체에 연결된 캠페인
  if (scope.permittedMediaIds.length === 0) return { where: "1=0", params: [] };
  return {
    where: `campaigns.id IN (
      SELECT campaign_id FROM campaign_targets
      WHERE target_type = 'media' AND target_id = ANY($1)
    )`,
    params: [scope.permittedMediaIds],
  };
}

/**
 * schedules/playlists 스코프 필터
 * - 영업대행사: 구좌현황만 readonly
 */
export function schedulingScope(scope: DataScope, session: AuthSession): ScopeCondition {
  if (scope.isFullAccess) return { where: "1=1", params: [] };

  if (session.role === "sales_agency") {
    return { where: "1=0", params: [] }; // hidden (구좌현황은 별도 처리)
  }

  if (session.role === "media_company") {
    return { where: "playlists.media_company_id = $1", params: [scope.mediaCompanyId] };
  }

  // operation_agency: 부여받은 매체의 편성만
  return {
    where: `schedules.target_type = 'media' AND schedules.target_id = ANY($1)`,
    params: [scope.permittedMediaIds],
  };
}

/**
 * audit_logs 스코프 필터
 * - admin: 전체
 * - 매체사/운영대행사: 매체 스코프 내
 * - 영업대행사: 본인 액션만
 */
export function auditLogsScope(scope: DataScope, session: AuthSession): ScopeCondition {
  if (scope.isFullAccess) return { where: "1=1", params: [] };

  if (session.role === "sales_agency") {
    return { where: "audit_logs.actor_id = $1", params: [scope.userId] };
  }

  if (session.role === "media_company") {
    return {
      where: `audit_logs.actor_id IN (SELECT id FROM users WHERE media_company_id = $1)`,
      params: [scope.mediaCompanyId],
    };
  }

  // operation_agency
  return {
    where: "audit_logs.actor_id = $1",
    params: [scope.userId],
  };
}

/**
 * notifications 스코프 필터 — 항상 본인 알림만
 */
export function notificationsScope(scope: DataScope): ScopeCondition {
  return { where: "notifications.recipient_id = $1", params: [scope.userId] };
}
