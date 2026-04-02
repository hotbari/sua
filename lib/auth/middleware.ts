import { NextRequest, NextResponse } from "next/server";
import type { AuthSession, UserRole, MenuKey } from "./types";
import { getMenuAccess } from "./permissions";

// ─── 세션 추출 (Phase 5에서 JWT 검증으로 교체) ─────────

/**
 * 요청에서 세션 정보를 추출한다.
 * 현재는 mock 세션 반환, Phase 5에서 JWT 검증으로 교체.
 */
export async function getSession(request: NextRequest): Promise<AuthSession | null> {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  // TODO: Phase 5에서 JWT 디코드 + DB 세션 검증으로 교체
  // 현재는 mock 세션 반환
  return {
    userId: "mock-user-id",
    email: "admin@example.com",
    name: "관리자",
    role: "admin",
    status: "active",
    mediaCompanyId: null,
    agencyId: null,
  };
}

// ─── API 인증 미들웨어 ─────────────────────────────────

/**
 * API Route 인증 래퍼
 * - 인증되지 않으면 401
 * - 비활성 계정이면 403
 * - 인증 성공 시 handler에 session 전달
 */
export function withAuth<T>(
  handler: (request: NextRequest, session: AuthSession) => Promise<NextResponse<T>>
) {
  return async (request: NextRequest): Promise<NextResponse<T | { success: false; error: { code: string; message: string } }>> => {
    const session = await getSession(request);

    if (!session) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "인증이 필요합니다" } },
        { status: 401 }
      ) as NextResponse<{ success: false; error: { code: string; message: string } }>;
    }

    if (session.status !== "active") {
      return NextResponse.json(
        { success: false, error: { code: "FORBIDDEN", message: "비활성 계정입니다" } },
        { status: 403 }
      ) as NextResponse<{ success: false; error: { code: string; message: string } }>;
    }

    return handler(request, session);
  };
}

// ─── 역할 기반 권한 가드 ───────────────────────────────

/**
 * 특정 역할만 접근 가능한 API Route 가드
 */
export function requireRole(session: AuthSession, ...allowedRoles: UserRole[]): boolean {
  return allowedRoles.includes(session.role);
}

/**
 * 특정 메뉴 접근 가능 여부 확인
 */
export function requireMenuAccess(session: AuthSession, menu: MenuKey): boolean {
  return getMenuAccess(session.role, menu) !== "hidden";
}

/**
 * 역할 미충족 시 403 응답 생성
 */
export function forbiddenResponse(message = "접근 권한이 없습니다") {
  return NextResponse.json(
    { success: false, error: { code: "FORBIDDEN", message } },
    { status: 403 }
  );
}
