import type { AuthSession } from "./types";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-change-in-production";
const ACCESS_TOKEN_EXPIRES = 60 * 60;        // 1시간
const REFRESH_TOKEN_EXPIRES = 7 * 24 * 60 * 60; // 7일

interface TokenPayload {
  userId: string;
  email: string;
  role: string;
  type: "access" | "refresh";
  exp: number;
  iat: number;
}

/**
 * Access Token 발급
 * TODO: Phase 3에서 jose 또는 jsonwebtoken 라이브러리로 교체
 */
export function signAccessToken(session: AuthSession): string {
  const payload: TokenPayload = {
    userId: session.userId,
    email: session.email,
    role: session.role,
    type: "access",
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + ACCESS_TOKEN_EXPIRES,
  };
  // Mock: base64 인코딩 (프로덕션에서는 실제 JWT 서명)
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

/**
 * Refresh Token 발급
 */
export function signRefreshToken(session: AuthSession): string {
  const payload: TokenPayload = {
    userId: session.userId,
    email: session.email,
    role: session.role,
    type: "refresh",
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + REFRESH_TOKEN_EXPIRES,
  };
  return Buffer.from(JSON.stringify(payload)).toString("base64url");
}

/**
 * 토큰 검증 및 디코드
 */
export function verifyToken(token: string): TokenPayload | null {
  try {
    const payload = JSON.parse(Buffer.from(token, "base64url").toString()) as TokenPayload;
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      return null; // 만료
    }
    return payload;
  } catch {
    return null;
  }
}

/**
 * 비밀번호 해싱 (mock — Phase 3에서 bcrypt로 교체)
 */
export async function hashPassword(password: string): Promise<string> {
  // TODO: bcrypt.hash(password, 12)
  return `hashed_${password}`;
}

/**
 * 비밀번호 비교
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  // TODO: bcrypt.compare(password, hash)
  return hash === `hashed_${password}`;
}

export { JWT_SECRET, ACCESS_TOKEN_EXPIRES, REFRESH_TOKEN_EXPIRES };
