# Task 005: 인증 시스템 (JWT + 초대 플로우)

## 명세

JWT 기반 이메일/비밀번호 인증 시스템을 구현한다. 초대 기반 회원가입, 동시 로그인 차단, 비밀번호 재설정을 포함한다.

## 관련 Feature ID

- USR-001 (로그인)
- USR-002 (초대 기반 회원가입)
- USR-005 (계정 초대)
- USR-011 (비밀번호 찾기/재설정)
- USR-012 (어드민 강제 비밀번호 초기화)
- USR-013 (초대 내역 관리)

## 관련 파일

```
lib/
├── db/
│   ├── client.ts               # DB 클라이언트 (ORM / query builder)
│   └── connection.ts           # DB 연결 설정
├── auth/
│   ├── session.ts              # 세션 관리 (동시 로그인 차단)
│   └── invitation.ts           # 초대 토큰 생성/검증
app/(auth)/
├── login/page.tsx              # 로그인 페이지
├── signup/page.tsx             # 회원가입 페이지 (초대 토큰 필수)
├── forgot-password/page.tsx    # 비밀번호 찾기
└── reset-password/page.tsx     # 비밀번호 재설정
app/api/v1/auth/
├── login/route.ts
├── logout/route.ts
├── signup/route.ts
├── forgot-password/route.ts
├── reset-password/route.ts
└── verify-invitation/route.ts
app/api/v1/users/
├── invite/route.ts             # 초대 발송
└── invitations/route.ts        # 초대 내역 조회
```

## 구현 단계

### 1단계: 인증 인프라 설정

- [x] DB 클라이언트 설정 (`lib/db/client.ts` — mock, Phase 3에서 실제 연결)
- [x] 환경변수 설정 (`DATABASE_URL`, `JWT_SECRET`)
- [x] JWT 토큰 발급/검증 유틸리티 (`lib/auth/jwt.ts` — access + refresh)
- [x] 비밀번호 해싱 (`hashPassword`/`comparePassword` — mock, Phase 3에서 bcrypt)

### 2단계: 로그인/로그아웃

- [x] 로그인 API (`POST /api/v1/auth/login`) — Zod 검증, 세션 생성
- [x] 동시 로그인 차단 로직 (`createSession`에서 기존 세션 삭제)
- [x] 비활성 계정 로그인 차단 (status !== 'active' → 403)
- [x] 로그아웃 API (`POST /api/v1/auth/logout`) — 세션 즉시 파기

### 3단계: 초대 기반 회원가입

- [x] 초대 토큰 생성 (`lib/auth/invitation.ts` — 유효기간 3일)
- [ ] 초대 메일 발송 (이메일 템플릿 — Phase 3에서 구현)
- [x] 초대 토큰 검증 API (`GET /api/v1/auth/verify-invitation`)
- [x] 회원가입 API (`POST /api/v1/auth/signup`) — 프로필 생성, 초대 수락
- [x] 비밀번호 복잡도 검증 (Zod: 8자+, 대소문자+숫자+특수문자)
- [x] 이미 가입된 이메일 처리 (409 응답)
- [x] 만료된 초대 처리 (에러 메시지)

### 4단계: 비밀번호 재설정

- [x] 비밀번호 찾기 페이지 UI (`/forgot-password`)
- [x] 비밀번호 찾기 API (`POST /api/v1/auth/forgot-password`) — 24시간 토큰
- [x] 비밀번호 재설정 페이지 UI (`/reset-password?token=...`)
- [x] 비밀번호 재설정 API (`POST /api/v1/auth/reset-password`)
- [x] 최근 3개 비밀번호 중복 방지 (`previous_passwords` JSONB)

### 5단계: 초대 관리

- [x] 초대 생성 함수 (`createInvitation`)
- [x] 초대 검증 함수 (`verifyInvitation`)
- [x] 초대 수락 함수 (`acceptInvitation`)
- [x] 초대 재발송 함수 (`resendInvitation`)
- [x] 초대 취소 함수 (`cancelInvitation`)
- [ ] 초대 API 라우트 (`/api/v1/users/invite`, `/invitations`) — Phase 3에서 연결

### 6단계: 미들웨어

- [x] Next.js 미들웨어 (`middleware.ts`) — 미인증 → /login 리다이렉트
- [x] (auth) 라우트는 인증 사용자를 /dashboard로 리다이렉트

## 수락 기준

1. 이메일/비밀번호로 로그인/로그아웃이 정상 동작한다
2. 초대 메일의 링크로만 회원가입이 가능하다
3. 초대 토큰 만료(3일) 후 회원가입 시도 시 오류 메시지가 표시된다
4. 동시 로그인 시 기존 세션이 자동 만료된다
5. 비활성 계정은 로그인할 수 없다
6. 비밀번호 재설정 링크가 24시간 후 만료된다
7. 인증되지 않은 사용자가 대시보드 접근 시 로그인으로 리다이렉트된다

## 테스트 체크리스트

- [ ] 정상 로그인/로그아웃 플로우
- [ ] 잘못된 비밀번호로 로그인 시도 → 에러 메시지
- [ ] 비활성 계정 로그인 시도 → 차단
- [ ] 유효한 초대 토큰으로 회원가입 → 성공
- [ ] 만료된 초대 토큰으로 회원가입 → 실패
- [ ] 이미 가입된 이메일로 초대 → 에러 메시지
- [ ] 동시 로그인 → 기존 세션 만료 확인
- [ ] 비밀번호 재설정 이메일 수신 → 재설정 성공
- [ ] 복잡도 미충족 비밀번호 → 거부
- [ ] 최근 3개 비밀번호와 동일 → 거부

## 의존성

- Task 003 (DB 스키마 — invitations, users 테이블)
- Task 004 (권한 모델 — 회원가입 시 권한 매핑)
