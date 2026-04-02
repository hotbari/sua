/**
 * DB 연결 설정
 * 환경변수에서 DATABASE_URL 읽어서 connection pool 관리
 */

export function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL 환경변수가 설정되지 않았습니다");
  }
  return url;
}

/**
 * DB 연결 상태 확인 (헬스체크용)
 */
export async function checkConnection(): Promise<boolean> {
  // TODO: Phase 3에서 실제 연결 테스트
  return true;
}
