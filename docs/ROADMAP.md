# DOOH CMS 개발 로드맵

옥외 디지털 광고(DOOH) 매체의 소재 등록, 편성, 송출, 캠페인 관리를 통합하는 CMS 플랫폼 개발 로드맵.

## 개요

DOOH CMS는 매체사, 대행사, 운영사가 협업하여 광고 운영 전 과정을 관리하는 통합 플랫폼으로 다음 기능을 제공합니다:

- **통합 관리**: 매체, 소재, 캠페인, 편성을 하나의 플랫폼에서 운영
- **역할 기반 협업**: 4개 사용자 유형(어드민/매체사/운영대행사/영업대행사)의 계층적 ABAC 권한 모델
- **자동화**: 소재 검수 자동화, 편성 상태 자동 전이, 알림 자동 발행
- **확장성**: 네이버 SSP 등 외부 Ad Server 연동 구조

## 모듈 의존성 그래프

```
사용자 관리 (USR) -- 인증, 초대, 권한
    |
    +-- 매체 관리 (MED) -- 매체사, 매체, 그룹
    |       |
    |       +-- 광고주 관리 (ADV) -- 독립, 캠페인에 필요
    |       |
    |       +-- 소재 관리 (MAT) -- 매체/광고주 의존
    |       |       |
    |       |       +-- 소재 검수 (INS) -- 소재 + 매체 규격 의존
    |       |
    |       +-- 캠페인 관리 (CAM) -- 광고주/매체/소재 의존
    |       |
    |       +-- 편성 관리 (SCH) -- 매체/소재 의존
    |
    +-- 감사 로그 (AUD) -- 사용자 관리 이후, 병렬 가능
    +-- 알림 시스템 (NTF) -- 사용자 관리 이후, 병렬 가능
    +-- 마이페이지 (MYP) -- 사용자 관리 이후, 병렬 가능

대시보드 (DSH) -- 전체 모듈 집계
리포트 (RPT) -- 전체 모듈 집계
```

## 개발 워크플로우

1. **작업 계획**

   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**

   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - `/tasks` 디렉토리에 새 작업 파일 생성
   - 명명 형식: `XXX-description.md` (예: `001-route-structure.md`)
   - 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
   - **API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함**
   - 예시를 위해 `/tasks` 디렉토리의 마지막 완료된 작업 참조
   - 초기 상태의 샘플로 `000-sample.md` 참조

3. **작업 구현**

   - 작업 파일의 명세서를 따름
   - 기능과 기능성 구현
   - 구현 완료 후 테스트 수행
   - 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
   - 구현 완료 후 E2E 테스트 실행
   - 테스트 통과 확인 후 다음 단계로 진행
   - 각 단계 완료 후 중단하고 추가 지시를 기다림

4. **로드맵 업데이트**

   - 로드맵에서 완료된 작업을 완료로 표시

## Task 파일 생성 전략

| 배치 | Task 범위 | 생성 시점 |
|------|----------|----------|
| Batch 1 | 001-006 (기반 구축) | 즉시 생성 |
| Batch 2 | 007-018 (전체 모듈 UI) | Phase 1 완료 시 |
| Batch 3 | 019-031 (백엔드 통합) | Phase 2 완료 시 |
| Batch 4 | 032-038 (고급 기능) | Phase 3 완료 시 |

---

## 개발 단계

### Phase 1: 기반 구축 (골격 + 핵심 인프라)

- **Task 001: 프로젝트 구조 및 라우팅 설정** - 우선순위
  - Next.js App Router 기반 전체 라우트 구조 생성
  - 주요 페이지 빈 껍데기 파일 생성: `/login`, `/signup`, `/dashboard`, `/media`, `/advertisers`, `/materials`, `/campaigns`, `/scheduling`, `/reports`, `/users`, `/audit-logs`, `/notifications`, `/my-page`
  - `(dashboard)` 라우트 그룹 + 공통 레이아웃 (사이드바 + 헤더) 골격 구현
  - 사이드바 네비게이션 메뉴 구조 (PRD 5절 통합 메뉴 구조 반영)
  - `loading.tsx`, `error.tsx` 세그먼트 파일 기본 생성
  - Feature ID: 없음 (인프라)

- **Task 002: 전체 모듈 TypeScript 타입 정의**
  - PRD 7절 데이터 모델 기반 전체 엔티티 인터페이스 정의
  - `lib/types/` 디렉토리 구조: `users.ts`, `media.ts`, `advertisers.ts`, `materials.ts`, `campaigns.ts`, `schedules.ts`, `reports.ts`, `audit-logs.ts`, `notifications.ts`
  - 4계층 역할 타입: `UserRole = 'admin' | 'media_company' | 'operation_agency' | 'sales_agency'`
  - ABAC 권한 모델 타입 (사용자 유형, 데이터 스코프, 메뉴 접근 매트릭스)
  - API 응답 타입 `ApiResponse<T>`, 페이지네이션 타입, 필터 타입
  - Zod 스키마 정의 (클라이언트/서버 공유)
  - Feature ID: 없음 (인프라)

- **Task 003: PostgreSQL DB 스키마 설계 + 마이그레이션**
  - PRD 7절 핵심 엔티티 관계 기반 전체 테이블 설계
  - 핵심 테이블: `users`, `media_companies`, `agencies`, `media`, `media_groups`, `media_group_members`, `user_permissions`
  - 비즈니스 테이블: `advertisers`, `materials`, `material_files`, `inspection_results`, `campaigns`, `campaign_materials`
  - 편성 테이블: `playlists`, `playlist_items`, `schedules`
  - 운영 테이블: `audit_logs`, `notifications`, `notification_preferences`, `slack_webhooks`, `invitations`, `report_schedules`, `report_history`
  - 인덱스, 제약조건, 외래키 관계 설정
  - SQL 마이그레이션 파일 생성 및 적용
  - Feature ID: 없음 (인프라)

- **Task 004: ABAC 권한 모델 + API 미들웨어**
  - PRD 2절 권한 모델 기반 접근 제어 구현
  - 4계층 역할별 데이터 접근 범위 정의 (어드민: 전체, 매체사: 소속, 운영대행사: 부여받은 매체, 영업대행사: 부여받은 매체 + 소재 권한)
  - 메뉴 접근 매트릭스 미들웨어 (PRD 2.2절)
  - 매체/매체그룹 단위 권한 부여 로직
  - 영업대행사 소재 접근 범위 (전체 vs 본인 소속)
  - `lib/auth/` 권한 유틸리티 함수
  - Feature ID: USR-008 관련

- **Task 005: 인증 시스템 (JWT + 초대 플로우)**
  - 인증 클라이언트 설정 및 미들웨어
  - 이메일/비밀번호 로그인 (동시 로그인 차단)
  - 초대 기반 회원가입 (초대 토큰 검증, 유효기간 3일)
  - 초대 발송/내역 관리 (메일 발송, 토큰 생성/검증)
  - 비밀번호 찾기/재설정 (이메일 링크, 유효 24시간)
  - 어드민 강제 비밀번호 초기화
  - 세션 관리 (활성 세션 목록, 다른 기기 로그아웃)
  - 인증 미들웨어 (보호 라우트, 리다이렉션)
  - Feature ID: USR-001, USR-002, USR-005, USR-011, USR-012, USR-013

- **Task 006: 공통 UI 컴포넌트**
  - 오픈캔버스 패널 컴포넌트 (우측 슬라이드 패널, MED-019 패턴)
  - 데이터테이블 컴포넌트 (정렬, 필터, 페이지네이션, 체크박스 선택, 일괄 작업)
  - 폼 위저드 컴포넌트 (3단계 스텝 진행, MAT/CAM/SCH 패턴)
  - 고급 필터 컴포넌트 (다중 조건, 날짜 범위, 상태 필터)
  - 토스트/알림 컴포넌트
  - 확인 다이얼로그 (삭제/비활성화 등 위험 액션용)
  - 빈 상태(Empty State) 컴포넌트
  - 더미 데이터 생성 유틸리티 (`lib/mock/`)
  - Feature ID: 없음 (공통 인프라)

### Phase 2: 전체 모듈 UI (더미 데이터 활용)

> Task 파일 상세 내용은 Phase 1 완료 시 Batch 2로 생성

- **Task 007: 로그인/회원가입 UI**
  - 로그인 페이지 (`/login`): 이메일/비밀번호 폼, 비밀번호 찾기 링크, 비활성 계정 안내
  - 회원가입 페이지 (`/signup?token=...`): 초대 토큰 검증 UI, 이름/연락처/비밀번호 입력
  - 비밀번호 재설정 페이지
  - Feature ID: USR-001, USR-002, USR-011

- **Task 008: 사용자 관리 UI**
  - 계정 목록 페이지 (`/users`): 데이터테이블, 유형/상태 필터, 키워드 검색
  - 매체사 등록/관리 (오픈캔버스)
  - 대행사 조직 등록/관리 (오픈캔버스)
  - 계정 초대 폼 (사용자 유형/조직/매체 권한 설정)
  - 초대 내역 조회/재발송/취소
  - 계정 상세/수정 (권한 수정, 활성화/비활성화)
  - Feature ID: USR-003~USR-010, USR-012, USR-013

- **Task 009: 매체 관리 UI**
  - 매체 목록 페이지 (`/media`): 리스트 뷰 (스크롤, 총 매체 수 표시)
  - 지도 뷰 (카카오맵 연동, 헬스체크 상태 마커, 클러스터링)
  - 리스트/지도 뷰 전환
  - 매체 등록/수정 (오픈캔버스): 기본 정보, 디스플레이 설정, LED 특수 설정, 설치 정보, 운영 시간
  - 디바이스 연동 설정 UI
  - 매체 그룹 관리 UI
  - 편성표 연결 조회
  - Feature ID: MED-001~MED-019

- **Task 010: 광고주 관리 UI**
  - 광고주 목록 페이지 (`/advertisers`): 데이터테이블, 검색/필터/정렬
  - 광고주 등록 (오픈캔버스): 회사명 필수, 업종 선택
  - 광고주 상세/수정 (오픈캔버스): 바로 수정, 연결 캠페인 목록
  - 광고주 삭제 (집행중 캠페인 연결 시 차단)
  - 활성/비활성 일괄 변경
  - Feature ID: ADV-001~ADV-005

- **Task 011: 소재 관리 UI**
  - 소재 목록 페이지 (`/materials`): 썸네일, 검수 상태, 송출 상태, 등록 유형(CMS/NAVER)
  - 소재 등록 3단계 위저드: 기본 정보(매체 선택, 광고 유형, 광고주, 캠페인 선택, 파일 첨부) -> 파일 검수(영상 재생 확인) -> 등록 완료
  - 소재 상세/수정 (오픈캔버스): 바로 수정, 소재명 분리, 연결 재생목록
  - 소재 일괄 작업 (삭제, 매체 변경, 광고유형 변경, 태그 변경)
  - 소재 파일 교체 UI
  - Feature ID: MAT-001~MAT-010

- **Task 012: 소재 검수 UI**
  - 검수 결과 표시 (파일별 x 항목별 통과/실패/사유)
  - 사용자 확인 화면 (매체 비율 미리보기, 전체 파일 재생 필수)
  - 검수 실패 대응 UI (파일 교체, 매체 변경, 삭제)
  - 검수 진행률 표시
  - Feature ID: INS-001~INS-008

- **Task 013: 캠페인 관리 UI**
  - 캠페인 목록 페이지 (`/campaigns`): 데이터테이블, 상태별 필터, 검색/정렬
  - 캠페인 등록 3단계 위저드: 기본 정보(유형, 광고주) -> 매체 및 기간 -> 예산 및 확인
  - 캠페인 상세/수정 (상태별 수정 범위 제어 UI)
  - 소재 연결/해제 UI
  - 캠페인 삭제(초안만)/취소(모든 상태)
  - 네이버 캠페인 수동 등록 UI
  - Feature ID: CAM-001~CAM-009

- **Task 014: 편성 관리 UI**
  - 재생목록 관리 (`/scheduling/playlists`): CRUD, 소재 배치, 드래그앤드롭 순서 변경
  - 네이버 연동 구좌 UI (fallback 소재 설정)
  - 편성표 관리 (`/scheduling/schedules`): 3단계 등록 (기본정보 -> 재생목록 선택 -> 기간/우선순위)
  - 편성 우선순위 UI (1~4, 충돌 경고 표시)
  - 구좌 현황 대시보드 (`/scheduling/slots`): 매체별 배정 현황
  - Feature ID: SCH-001~SCH-007

- **Task 015: 대시보드 UI**
  - 어드민 대시보드 (`/dashboard`): KPI 카드, 전체 통계 8개 위젯
  - 사용자 대시보드: 역할별 위젯 자동 전환 (매체사 6~7개, 영업대행사 5개)
  - 매체 현황 지도 (카카오맵, 상태별 마커, 클러스터링, 호버/클릭)
  - 캠페인 상태/유형 분포 도넛 차트
  - 월별 매출 추이 영역 차트
  - 구좌 점유율/상위 광고주 바 차트
  - 액션 필요 목록 (검수실패, 미편성 매체)
  - Feature ID: DSH-001~DSH-008

- **Task 016: 리포트 UI**
  - 리포트 페이지 (`/reports`): 4종 리포트 탭 (매체 송출, 캠페인 실적, 소재 재생, 광고주 종합)
  - 차트 + 테이블 조합 레이아웃
  - 기간 선택 (일/주/월)
  - PDF/Excel 다운로드 UI
  - 이메일 수동 발송 UI
  - 정기 발송 스케줄 CRUD UI (매일/매주/매월)
  - 발송 이력 관리 UI (성공/부분실패/실패, 재발송)
  - Feature ID: RPT-001~RPT-008

- **Task 017: 감사 로그 UI**
  - 감사 로그 페이지 (`/audit-logs`): 카테고리/액션/행위자/날짜 필터, 페이지네이션
  - 상세 보기 (오픈캔버스, before/after JSON diff 뷰, 리소스 이동 링크)
  - CSV/Excel 내보내기 UI
  - 리소스별 변경 이력 타임라인
  - Feature ID: AUD-001~AUD-008

- **Task 018: 알림 + 마이페이지 UI**
  - 인앱 알림 센터: bell 아이콘, 뱃지, 드롭다운 (Navbar 통합)
  - 전체 알림 페이지 (`/notifications`): 필터/페이지네이션, 읽음 처리, 그룹핑
  - Slack Webhook 관리 UI (어드민 전용)
  - 카테고리x채널 알림 설정 UI
  - 마이페이지 (`/my-page`): 기본 정보 조회/수정, 비밀번호 변경
  - 세션 관리 UI (활성 세션 목록)
  - 내 활동 내역 (감사 로그 타임라인)
  - 계정 비활성화 (2단계 확인)
  - Feature ID: NTF-001~NTF-009, MYP-001~MYP-006

### Phase 3: 백엔드 통합 (API + 비즈니스 로직)

> Task 파일 상세 내용은 Phase 2 완료 시 Batch 3으로 생성

- **Task 019: 사용자 관리 API**
  - 계정 CRUD API (`/api/v1/users`)
  - 초대 API (`/api/v1/invitations`): 메일 발송, 토큰 생성/검증
  - 매체사 CRUD API (`/api/v1/media-companies`)
  - 대행사 CRUD API (`/api/v1/agencies`)
  - 권한 수정 API (`/api/v1/users/[id]/permissions`)
  - 어드민 비밀번호 강제 초기화 API
  - 더미 데이터를 실제 API로 교체
  - Feature ID: USR-003~USR-013

- **Task 020: 매체 관리 API**
  - 매체 CRUD API (`/api/v1/media`): 기본 정보, 디스플레이 설정, LED 설정, 설치 정보, 운영 시간
  - 매체 그룹 CRUD API (`/api/v1/media-groups`)
  - 디바이스 ID 자동 발급 API
  - 헬스체크 상태 조회 API
  - 지도 데이터 API (위치, 상태 마커)
  - Feature ID: MED-001~MED-019

- **Task 021: 광고주 관리 API**
  - 광고주 CRUD API (`/api/v1/advertisers`)
  - 활성/비활성 일괄 변경 API
  - 연결 캠페인 조회 API
  - 삭제 시 집행중 캠페인 검증 로직
  - Feature ID: ADV-001~ADV-005

- **Task 022: 소재 관리 API**
  - 소재 CRUD API (`/api/v1/materials`)
  - 파일 스토리지 업로드/다운로드
  - 썸네일 자동 생성
  - 소재 일괄 작업 API
  - 소재 파일 교체 API (원자적 처리, 교체 후 재검수 트리거)
  - 소재 등록 시 캠페인 선택 API (선택사항, 광고주 자동 설정)
  - Feature ID: MAT-001~MAT-010

- **Task 023: 소재 검수 시스템**
  - mp4box.js 기반 영상 스펙 추출 (해상도, 코덱, fps, 재생시간)
  - 매체 스펙 자동 대조 (5개 항목)
  - 검수 결과 저장 API (`/api/v1/materials/[id]/inspection`)
  - 소재 상태 자동 전환 (검수중/검수완료/검수실패)
  - 재생목록 배치 차단 로직 (검수완료 아닌 소재)
  - 클라이언트 사전 체크 (확장자, 사이즈, 재생 가능 여부)
  - Feature ID: INS-001~INS-008

- **Task 024: 캠페인 관리 API**
  - 캠페인 CRUD API (`/api/v1/campaigns`)
  - 캠페인 유형 관리 (직접판매/자사광고/필러/네이버)
  - 상태 자동 전이 (시작일 -> 집행중, 종료일 -> 완료)
  - 상태별 수정 범위 제어 로직
  - 소재 연결/해제 API (`/api/v1/campaigns/[id]/materials`)
  - 캠페인 삭제(초안)/취소(모든 상태) 로직
  - Feature ID: CAM-001~CAM-009

- **Task 025: 편성 관리 API**
  - 재생목록 CRUD API (`/api/v1/playlists`)
  - 재생항목(구좌) 관리 API (순서 변경, 네이버 구좌 설정)
  - 편성표 CRUD API (`/api/v1/schedules`)
  - 편성 우선순위 관리 (1~4)
  - 편성 상태 자동 전이 (예정 -> 진행중 -> 종료)
  - 편성 충돌 감지 및 경고 API
  - 구좌 현황 집계 API
  - Feature ID: SCH-001~SCH-007

- **Task 026: 대시보드 API**
  - KPI 집계 API (`/api/v1/dashboard/kpi`)
  - 역할별 위젯 데이터 API
  - 매체 현황 지도 데이터 API
  - 캠페인 상태/유형 분포 API
  - 월별 매출 추이 API
  - 구좌 점유율/상위 광고주 API
  - 액션 필요 목록 API
  - Feature ID: DSH-001~DSH-008

- **Task 027: 리포트 API**
  - 4종 리포트 조회 API (`/api/v1/reports/media`, `/campaigns`, `/materials`, `/advertisers`)
  - PDF/Excel 생성 및 다운로드 API
  - 이메일 발송 API (수동 즉시/정기)
  - 정기 발송 스케줄 CRUD API (`/api/v1/report-schedules`)
  - 발송 이력 관리 API
  - Feature ID: RPT-001~RPT-008

- **Task 028: 감사 로그 시스템**
  - 미들웨어 자동 캡처 (모든 mutation API)
  - before/after JSON diff 자동 기록
  - 행위자 정보 기록 (ID, 역할, IP, User-Agent)
  - 감사 로그 조회 API (`/api/v1/audit-logs`): 필터, 페이지네이션, 스코프 적용
  - CSV/Excel 내보내기 API (최대 10,000행)
  - 리소스별 변경 이력 API
  - Feature ID: AUD-001~AUD-008

- **Task 029: 알림 시스템**
  - SSE 기반 실시간 알림 전달 (`/api/v1/notifications/sse`)
  - 17개 이벤트 알림 트리거 구현
  - 인앱 알림 CRUD API (`/api/v1/notifications`)
  - 읽음 처리 API (개별/전체)
  - 알림 그룹핑 로직
  - 브라우저 푸시 (Service Worker, 권한 요청)
  - Slack Webhook 관리 API (`/api/v1/slack-webhooks`)
  - 카테고리x채널 알림 설정 API
  - 방해금지 시간 설정
  - Feature ID: NTF-001~NTF-009

- **Task 030: 마이페이지 API**
  - 프로필 조회/수정 API (`/api/v1/my-page/profile`)
  - 비밀번호 변경 API (현재 비밀번호 확인, 복잡도 검증, 최근 3개 중복 방지)
  - 세션 관리 API (활성 세션 목록, 다른 기기 로그아웃)
  - 활동 내역 API (감사 로그 타임라인, 최근 20건)
  - 계정 비활성화 API (2단계 확인)
  - Feature ID: MYP-001~MYP-006

- **Task 031: 핵심 기능 통합 테스트**
  - 크로스모듈 플로우 테스트 (PRD 4.4절): 광고주 등록 -> 캠페인 -> 소재 -> 검수 -> 연결 -> 재생목록 -> 편성표 -> 리포트
  - 어드민 초기 설정 여정 테스트 (PRD 4.1절)
  - 매체사 온보딩 여정 테스트 (PRD 4.2절)
  - 영업대행사 광고 운영 여정 테스트 (PRD 4.3절)
  - ABAC 권한 모델 전체 검증 (4계층 역할별 데이터 접근)
  - API 에러 핸들링 및 엣지 케이스 테스트
  - Feature ID: 전체 모듈 통합

### Phase 4: 고급 기능 + 프로덕션

> Task 파일 상세 내용은 Phase 3 완료 시 Batch 4로 생성

- **Task 032: 네이버 SSP 수동 연동**
  - 네이버 캠페인 수동 등록 API 완성
  - 네이버 연동 구좌 설정 (Ad Server 실시간 결정, fallback 소재)
  - SSP 시스템 연동 설정 API (`/api/v1/media/[id]/ssp`)
  - Feature ID: MED-009, CAM-009, SCH-002

- **Task 033: 성능 최적화**
  - 데이터테이블 가상 스크롤링 (대량 데이터)
  - 지도 마커 클러스터링 최적화
  - 이미지/썸네일 lazy loading + Next.js Image 최적화
  - DB 쿼리 최적화 (인덱스 튜닝, 쿼리 분석)
  - API 응답 캐싱 전략 (ISR, SWR)
  - 번들 사이즈 최적화 (코드 스플리팅, 트리 쉐이킹)
  - Feature ID: 없음 (비기능)

- **Task 034: 보안 강화**
  - CSRF 보호 및 레이트 리미팅 적용
  - SQL 인젝션/XSS 방지 검증
  - 민감 데이터 마스킹 (감사 로그 PII)
  - 환경변수 및 시크릿 관리 검증
  - 보안 헤더 설정 (CSP, HSTS 등)
  - 인증/권한 관련 코드 100% 테스트 커버리지
  - Feature ID: 없음 (비기능)

- **Task 035: E2E 테스트 (Playwright)**
  - 로그인/회원가입 플로우 E2E
  - 매체 등록 -> 소재 등록 -> 검수 -> 캠페인 -> 편성 전체 플로우 E2E
  - 4계층 역할별 접근 제어 E2E
  - 대시보드/리포트 데이터 표시 E2E
  - 반응형 디자인 (Desktop/Tablet/Mobile) E2E
  - Feature ID: 전체 모듈

- **Task 036: 반응형 디자인 + UX 개선**
  - 모바일 사이드바 (햄버거 메뉴, 드로어)
  - 데이터테이블 모바일 대응 (카드 뷰 전환)
  - 오픈캔버스 모바일 대응 (풀스크린)
  - 터치 인터랙션 최적화 (드래그앤드롭 등)
  - 접근성(a11y) 개선 (키보드 네비게이션, 스크린 리더)
  - Feature ID: 없음 (비기능)

- **Task 037: 모니터링 + 로깅 시스템**
  - 에러 트래킹 설정 (Sentry 등)
  - 서버 로깅 구성
  - 헬스체크 엔드포인트
  - 성능 모니터링 (Core Web Vitals)
  - Feature ID: 없음 (비기능)

- **Task 038: 프로덕션 배포**
  - Vercel 프로덕션 배포 설정
  - 환경변수 관리 (Vercel Environment Variables)
  - 프로덕션 데이터베이스 설정
  - CI/CD 파이프라인 (GitHub Actions -> Vercel)
  - 도메인 설정 및 SSL
  - Feature ID: 없음 (인프라)

---

## Feature ID 매핑 요약

| 모듈 | Feature ID | UI Task | API Task |
|------|-----------|---------|----------|
| USR (사용자 관리) | USR-001~013 | Task 007, 008 | Task 004, 005, 019 |
| MED (매체 관리) | MED-001~019 | Task 009 | Task 020 |
| ADV (광고주 관리) | ADV-001~005 | Task 010 | Task 021 |
| MAT (소재 관리) | MAT-001~010 | Task 011 | Task 022 |
| INS (소재 검수) | INS-001~008 | Task 012 | Task 023 |
| CAM (캠페인 관리) | CAM-001~009 | Task 013 | Task 024 |
| SCH (편성 관리) | SCH-001~007 | Task 014 | Task 025 |
| DSH (대시보드) | DSH-001~008 | Task 015 | Task 026 |
| RPT (리포트) | RPT-001~008 | Task 016 | Task 027 |
| AUD (감사 로그) | AUD-001~008 | Task 017 | Task 028 |
| NTF (알림 관리) | NTF-001~009 | Task 018 | Task 029 |
| MYP (마이페이지) | MYP-001~006 | Task 018 | Task 030 |
