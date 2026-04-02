import { randomUUID } from "crypto";
import { db } from "@/lib/db/client";
import type { UserRole, MaterialScope } from "./types";

const INVITATION_EXPIRES_DAYS = 3;

interface InvitationInput {
  email: string;
  role: UserRole;
  mediaCompanyId?: string;
  agencyId?: string;
  permissions?: { targetType: "media" | "media_group"; targetId: string }[];
  materialScope?: MaterialScope;
  invitedBy: string;
}

/**
 * 초대 토큰 생성 (유효기간 3일)
 */
export async function createInvitation(input: InvitationInput): Promise<{ token: string; expiresAt: Date }> {
  const token = randomUUID();
  const tokenHash = await hashToken(token);
  const expiresAt = new Date(Date.now() + INVITATION_EXPIRES_DAYS * 24 * 60 * 60 * 1000);

  await db.execute(
    `INSERT INTO invitations (email, role, media_company_id, agency_id, permissions, material_scope, token_hash, expires_at, invited_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      input.email,
      input.role,
      input.mediaCompanyId ?? null,
      input.agencyId ?? null,
      JSON.stringify(input.permissions ?? []),
      input.materialScope ?? "all",
      tokenHash,
      expiresAt.toISOString(),
      input.invitedBy,
    ]
  );

  return { token, expiresAt };
}

/**
 * 초대 토큰 검증
 */
export async function verifyInvitation(token: string): Promise<{
  valid: boolean;
  email?: string;
  role?: UserRole;
  error?: string;
}> {
  const tokenHash = await hashToken(token);
  const row = await db.queryOne<{
    email: string;
    role: string;
    status: string;
    expires_at: string;
  }>(
    "SELECT email, role, status, expires_at FROM invitations WHERE token_hash = $1",
    [tokenHash]
  );

  if (!row) {
    return { valid: false, error: "유효하지 않은 초대 링크입니다" };
  }

  if (row.status !== "pending") {
    return { valid: false, error: "이미 사용되었거나 취소된 초대입니다" };
  }

  if (new Date(row.expires_at) < new Date()) {
    return { valid: false, error: "초대 링크가 만료되었습니다. 관리자에게 재발송을 요청하세요" };
  }

  return { valid: true, email: row.email, role: row.role as UserRole };
}

/**
 * 초대 수락 처리 (회원가입 완료 시)
 */
export async function acceptInvitation(token: string): Promise<void> {
  const tokenHash = await hashToken(token);
  await db.execute(
    "UPDATE invitations SET status = 'accepted', accepted_at = NOW() WHERE token_hash = $1",
    [tokenHash]
  );
}

/**
 * 초대 취소
 */
export async function cancelInvitation(invitationId: string): Promise<void> {
  await db.execute(
    "UPDATE invitations SET status = 'cancelled' WHERE id = $1 AND status = 'pending'",
    [invitationId]
  );
}

/**
 * 초대 재발송 (기존 토큰 만료 처리 + 새 토큰)
 */
export async function resendInvitation(invitationId: string, invitedBy: string): Promise<{ token: string; expiresAt: Date } | null> {
  const existing = await db.queryOne<{ email: string; role: string; media_company_id: string; agency_id: string }>(
    "SELECT email, role, media_company_id, agency_id FROM invitations WHERE id = $1",
    [invitationId]
  );

  if (!existing) return null;

  // 기존 초대 만료 처리
  await db.execute(
    "UPDATE invitations SET status = 'expired' WHERE id = $1",
    [invitationId]
  );

  // 새 초대 생성
  return createInvitation({
    email: existing.email,
    role: existing.role as UserRole,
    mediaCompanyId: existing.media_company_id,
    agencyId: existing.agency_id,
    invitedBy,
  });
}

/** 토큰 해싱 (간단한 해시 — 프로덕션에서는 SHA-256 사용) */
async function hashToken(token: string): Promise<string> {
  // TODO: crypto.createHash('sha256').update(token).digest('hex')
  return `hash_${token}`;
}
