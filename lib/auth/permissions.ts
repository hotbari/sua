import type {
  AuthSession,
  UserRole,
  DataScope,
  MaterialScope,
  MenuKey,
  MenuAccess,
} from "./types";

// ─── 세션 헬퍼 ────────────────────────────────────────

export function isAdmin(session: AuthSession): boolean {
  return session.role === "admin";
}

export function getUserRole(session: AuthSession): UserRole {
  return session.role;
}

export function getUserMediaCompanyId(session: AuthSession): string | null {
  return session.mediaCompanyId;
}

// ─── 권한 확인 유틸리티 ────────────────────────────────

/**
 * 특정 매체에 대한 접근 권한 확인
 * - admin: 항상 true
 * - media_company: 본인 매체사 소속 매체만
 * - operation_agency / sales_agency: 부여받은 매체만
 */
export function hasMediaAccess(
  scope: DataScope,
  mediaId: string,
  mediaCompanyId?: string
): boolean {
  if (scope.isFullAccess) return true;
  if (scope.mediaCompanyId && scope.mediaCompanyId === mediaCompanyId) return true;
  return scope.permittedMediaIds.includes(mediaId);
}

/**
 * 영업대행사 소재 접근 범위 반환
 */
export function getMaterialScope(scope: DataScope): MaterialScope {
  return scope.materialScope;
}

// ─── 메뉴 접근 매트릭스 (PRD §2.2) ───────────────────

const MENU_ACCESS_MATRIX: Record<UserRole, Record<MenuKey, MenuAccess>> = {
  admin: {
    dashboard: "full",
    media: "full",
    advertisers: "full",
    materials: "full",
    campaigns: "full",
    scheduling_playlists: "full",
    scheduling_schedules: "full",
    scheduling_slots: "full",
    reports: "full",
    users: "full",
    audit_logs: "full",
    notifications: "full",
    my_page: "full",
  },
  media_company: {
    dashboard: "scoped",
    media: "scoped",
    advertisers: "scoped",
    materials: "scoped",
    campaigns: "scoped",
    scheduling_playlists: "scoped",
    scheduling_schedules: "scoped",
    scheduling_slots: "scoped",
    reports: "scoped",
    users: "scoped",
    audit_logs: "scoped",
    notifications: "scoped",
    my_page: "full",
  },
  operation_agency: {
    dashboard: "scoped",
    media: "scoped",
    advertisers: "scoped",
    materials: "scoped",
    campaigns: "scoped",
    scheduling_playlists: "scoped",
    scheduling_schedules: "scoped",
    scheduling_slots: "scoped",
    reports: "scoped",
    users: "scoped",
    audit_logs: "scoped",
    notifications: "scoped",
    my_page: "full",
  },
  sales_agency: {
    dashboard: "scoped",
    media: "hidden",
    advertisers: "scoped",
    materials: "scoped",
    campaigns: "scoped",
    scheduling_playlists: "hidden",
    scheduling_schedules: "hidden",
    scheduling_slots: "readonly",
    reports: "scoped",
    users: "hidden",
    audit_logs: "scoped",
    notifications: "scoped",
    my_page: "full",
  },
};

/**
 * 메뉴 접근 레벨 조회
 */
export function getMenuAccess(role: UserRole, menu: MenuKey): MenuAccess {
  return MENU_ACCESS_MATRIX[role][menu];
}

/**
 * 메뉴가 표시되어야 하는지 확인 (hidden이 아니면 표시)
 */
export function isMenuVisible(role: UserRole, menu: MenuKey): boolean {
  return getMenuAccess(role, menu) !== "hidden";
}

/**
 * 사이드바에 표시할 메뉴 목록 필터링
 */
export function getVisibleMenuKeys(role: UserRole): MenuKey[] {
  return (Object.keys(MENU_ACCESS_MATRIX[role]) as MenuKey[]).filter(
    (key) => isMenuVisible(role, key)
  );
}
