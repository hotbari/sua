# Task 004: ABAC 권한 모델 + API 미들웨어

## 명세

4개 사용자 역할(어드민/매체사/운영대행사/영업대행사)의 매체 기반 권한 모델(ABAC)을 API 미들웨어와 서비스 레이어에서 구현한다. 데이터 접근 범위를 서버 레벨에서 강제한다.

## 관련 Feature ID

- USR-008 (계정 권한 수정)
- §2.3 데이터 접근 범위
- §2.4 권한 부여 메커니즘

## 관련 파일

```
lib/
├── auth/
│   ├── permissions.ts                   # 권한 확인 유틸리티
│   ├── middleware.ts                    # API 미들웨어 (인증 + 권한)
│   ├── scope-filter.ts                 # 데이터 스코프 필터 (쿼리 조건 생성)
│   └── types.ts                        # 세션, 토큰 타입
app/api/v1/_shared/
├── auth-middleware.ts                   # API Route 인증 미들웨어
└── permission-guard.ts                  # 리소스별 권한 가드
```

## 구현 단계

### 1단계: 권한 확인 유틸리티 (서버 사이드)

- [x] `getUserRole(session)` — 현재 사용자의 역할 반환
- [x] `getUserMediaCompanyId(session)` — 소속 매체사 ID 반환
- [x] `buildDataScope(session)` → `getPermittedMediaIds` 포함, DataScope 객체 반환
- [x] `getMaterialScope(scope)` — 영업대행사의 소재 접근 범위(all/own) 반환
- [x] `hasMediaAccess(scope, mediaId)` — 특정 매체 접근 권한 확인
- [x] `isAdmin(session)` — 어드민 여부

### 2단계: 데이터 스코프 필터 (서비스 레이어)

- [x] `scope-filter.ts` — 역할별 쿼리 WHERE 조건 생성 유틸리티 (ScopeCondition 타입)
- [x] users 스코프: 어드민=전체, 매체사=본인 매체 소속, 운영대행사=하위 계정, 영업대행사=본인만
- [x] media 스코프: 어드민=전체, 매체사=본인 매체, 운영대행사=부여받은 매체
- [x] materials 스코프: 어드민=전체, 매체사=본인 매체, 영업대행사=scope별(all/own)
- [x] campaigns 스코프: 어드민=전체, 매체사=본인 매체, 영업대행사=scope별
- [x] playlists/schedules 스코프: 어드민/매체사/운영대행사만 (영업대행사 구좌현황 조회만)
- [x] audit_logs 스코프: 어드민=전체, 매체사/운영대행사=매체 스코프, 영업대행사=본인만
- [x] notifications 스코프: 본인 알림만

### 3단계: API 미들웨어

- [x] `auth-middleware.ts` — withAuth 래퍼 (401/403 처리), re-export
- [x] `permission-guard.ts` — canAccessMedia, canAccessCampaign, canManageUser
- [x] API Route에서 미들웨어 적용 패턴 정의 (withAuth + requireRole)

### 4단계: 클라이언트 유틸리티

- [x] `lib/auth/permissions.ts` — getMenuAccess, isMenuVisible, getVisibleMenuKeys
- [ ] 사이드바 메뉴 역할별 필터링 (Task 007~018 UI 구현 시 적용)

## 수락 기준

1. 어드민은 모든 데이터에 접근 가능하다
2. 매체사는 본인 매체사 소속 데이터만 조회/수정할 수 있다
3. 운영대행사는 부여받은 매체 범위 내 데이터만 접근 가능하다
4. 영업대행사는 소재 권한(전체/본인 소속만)에 따라 데이터가 필터링된다
5. 스코프 필터가 적용된 쿼리에서 권한 없는 데이터가 결과에 포함되지 않는다
6. API 미들웨어가 인증되지 않은 요청을 401로 차단한다
7. 사이드바 메뉴가 역할에 따라 표시/숨김된다

## 테스트 체크리스트

- [ ] 어드민 계정으로 전체 매체 조회 → 전체 반환
- [ ] 매체사 계정으로 타 매체사 데이터 조회 → 빈 결과
- [ ] 운영대행사 계정으로 미부여 매체 데이터 조회 → 빈 결과
- [ ] 영업대행사(scope=own) 계정으로 타인 소재 조회 → 빈 결과
- [ ] 영업대행사(scope=all) 계정으로 전체 소재 조회 → 해당 매체 전체 반환
- [ ] 미인증 API 요청 → 401 응답
- [ ] 권한 없는 리소스 수정 시도 → 403 응답

## 의존성

- Task 003 (DB 스키마 — 테이블 존재)
- Task 002 (타입 정의 — UserRole, UserScope)
