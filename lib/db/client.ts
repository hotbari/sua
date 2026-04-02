/**
 * DB 클라이언트 설정
 * MVP: Next.js API Routes에서 직접 PostgreSQL 연결
 * 추후: Spring Boot 백엔드로 전환
 */

// TODO: Phase 3에서 실제 PostgreSQL 연결로 교체
// import { Pool } from 'pg';
// const pool = new Pool({ connectionString: process.env.DATABASE_URL });

/**
 * Mock DB 클라이언트 (Phase 1~2 개발용)
 * Phase 3에서 실제 query builder로 교체
 */
export const db = {
  async query<T>(_sql: string, _params?: unknown[]): Promise<T[]> {
    // TODO: 실제 DB 쿼리 실행
    return [] as T[];
  },

  async queryOne<T>(_sql: string, _params?: unknown[]): Promise<T | null> {
    return null;
  },

  async execute(_sql: string, _params?: unknown[]): Promise<{ rowCount: number }> {
    return { rowCount: 0 };
  },
};
