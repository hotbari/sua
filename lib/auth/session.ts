import { db } from "@/lib/db/client";
import type { AuthSession } from "./types";

/**
 * 세션 생성 — 기존 세션 모두 무효화 후 새 세션 생성 (동시 로그인 차단)
 */
export async function createSession(
  session: AuthSession,
  tokenHash: string,
  ipAddress?: string,
  userAgent?: string
): Promise<void> {
  // 1. 기존 세션 모두 삭제 (동시 로그인 차단)
  await db.execute(
    "DELETE FROM user_sessions WHERE user_id = $1",
    [session.userId]
  );

  // 2. 새 세션 생성
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7일
  await db.execute(
    `INSERT INTO user_sessions (user_id, token_hash, ip_address, user_agent, expires_at)
     VALUES ($1, $2, $3, $4, $5)`,
    [session.userId, tokenHash, ipAddress, userAgent, expiresAt.toISOString()]
  );
}

/**
 * 세션 검증 — 토큰 해시로 유효 세션 확인
 */
export async function validateSession(tokenHash: string): Promise<AuthSession | null> {
  const row = await db.queryOne<{
    user_id: string;
    email: string;
    name: string;
    role: string;
    status: string;
    media_company_id: string | null;
    agency_id: string | null;
    expires_at: string;
  }>(
    `SELECT u.id as user_id, u.email, u.name, u.role, u.status,
            u.media_company_id, u.agency_id, s.expires_at
     FROM user_sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > NOW()`,
    [tokenHash]
  );

  if (!row) return null;

  return {
    userId: row.user_id,
    email: row.email,
    name: row.name,
    role: row.role as AuthSession["role"],
    status: row.status as AuthSession["status"],
    mediaCompanyId: row.media_company_id,
    agencyId: row.agency_id,
  };
}

/**
 * 세션 삭제 (로그아웃)
 */
export async function destroySession(tokenHash: string): Promise<void> {
  await db.execute("DELETE FROM user_sessions WHERE token_hash = $1", [tokenHash]);
}

/**
 * 사용자의 활성 세션 목록 조회
 */
export async function getActiveSessions(userId: string) {
  return db.query<{
    id: string;
    ip_address: string;
    user_agent: string;
    created_at: string;
    expires_at: string;
  }>(
    "SELECT id, ip_address, user_agent, created_at, expires_at FROM user_sessions WHERE user_id = $1 AND expires_at > NOW() ORDER BY created_at DESC",
    [userId]
  );
}

/**
 * 다른 기기 세션 모두 삭제 (현재 세션 제외)
 */
export async function destroyOtherSessions(userId: string, currentTokenHash: string): Promise<void> {
  await db.execute(
    "DELETE FROM user_sessions WHERE user_id = $1 AND token_hash != $2",
    [userId, currentTokenHash]
  );
}
