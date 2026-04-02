/** 4계층 사용자 역할 (PRD §2.1) */
export type UserRole = "admin" | "media_company" | "operation_agency" | "sales_agency";

export type UserStatus = "active" | "inactive" | "suspended";

/** 영업대행사 소재 접근 범위 */
export type MaterialScope = "all" | "own";

/** 권한 타겟 유형 */
export type PermissionTargetType = "media" | "media_group";

/** 인증된 세션 정보 */
export interface AuthSession {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  mediaCompanyId: string | null;
  agencyId: string | null;
}

/** 사용자 권한 매핑 */
export interface UserPermission {
  targetType: PermissionTargetType;
  targetId: string;
  materialScope: MaterialScope;
}

/** 데이터 스코프 — 쿼리 WHERE 조건 생성에 사용 */
export interface DataScope {
  /** 전체 접근 여부 (admin) */
  isFullAccess: boolean;
  /** 매체사 ID (매체사 역할) */
  mediaCompanyId: string | null;
  /** 접근 가능 매체 ID 목록 (대행사 역할) */
  permittedMediaIds: string[];
  /** 접근 가능 매체그룹 ID 목록 */
  permittedMediaGroupIds: string[];
  /** 소재 접근 범위 (영업대행사) */
  materialScope: MaterialScope;
  /** 현재 사용자 ID (본인 데이터 필터링용) */
  userId: string;
}

/** 메뉴 접근 매트릭스 키 */
export type MenuKey =
  | "dashboard"
  | "media"
  | "advertisers"
  | "materials"
  | "campaigns"
  | "scheduling_playlists"
  | "scheduling_schedules"
  | "scheduling_slots"
  | "reports"
  | "users"
  | "audit_logs"
  | "notifications"
  | "my_page";

/** 메뉴 접근 레벨 */
export type MenuAccess = "full" | "scoped" | "readonly" | "hidden";
