# CLAUDE.md

이 프로젝트는 **네이버 CMS MVP 개발**입니다. 리더 에이전트(`/lead`)가 전문 에이전트 팀(기획/설계/제안)을 조율하며, Next.js v15 기반 웹 앱 스타터킷을 포함합니다. 에이전트 정의는 `.claude/agents/`, 커맨드는 `.claude/commands/`에 있습니다.

## 개발 명령어

```bash
# Turbopack을 사용한 개발 서버 실행
npm run dev

# Turbopack을 사용한 프로덕션 빌드  
npm run build

# 프로덕션 서버 실행
npm run start

# 린트 검사
npm run lint

# TypeScript 타입 체크
npx tsc --noEmit

# shadcn/ui 컴포넌트 추가
npx shadcn@latest add [component-name]
```

## 기술 스택 (네이버 RFP 준수)

> 참조: `docs/(제안요청서)_ADVoost_Screen_매체의_효율적인_발굴_및_연동을_위한_제안_요청서_f.pdf` §5

### Frontend

| 분류 | 기술 |
|------|------|
| 언어/프레임워크 | JavaScript(ES6+), TypeScript(TSX), React, Next.js, CSS, HTML |
| 상태관리 | `@tanstack/react-query`, `Jotai` |
| 차트 | `billboard.js` |
| 날짜 | `date-fns` |
| 유틸리티 | `lodash` |
| 데이터 검증 | `zod` |
| 실시간 통신 | `socket.io` |
| 테스트/품질 | Jest, ESLint, Prettier |
| 성능 최적화 | SSR, SSG 활용 |

### Backend

| 분류 | 기술 |
|------|------|
| 언어/프레임워크 | Spring Boot 3.0.6+, Kotlin 1.8.21+, JDK 11+ |
| 데이터베이스 | PostgreSQL (최신 버전) |
| 오브젝트 스토리지 | MinIO (최신 버전) — 소재 파일, 썸네일 저장 |
| ORM | JPA |
| 로깅 | logback |
| 테스트/품질 | Kotest, mockk, KTLint |


## 아키텍처 개요

### 프론트엔드/백엔드 역할 분담

| 구분 | 기술 | 역할 |
|------|------|------|
| **프론트엔드** | Next.js v15 (App Router) | UI 렌더링, 클라이언트 상태 관리, BFF(Backend for Frontend) |
| **백엔드** | Spring Boot 3.0.6+ (Kotlin) | REST API, 비즈니스 로직, DB 접근, 인증/인가 |
| **DB** | PostgreSQL | 관계형 데이터 저장 |
| **스토리지** | MinIO | 소재 파일, 썸네일 (presigned URL 패턴) |

- **MVP 개발 전략**: Next.js API Routes로 프론트엔드 프로토타이핑 후, Spring Boot 백엔드 API로 전환
- **파일 업로드**: Spring Boot에서 MinIO presigned URL 발급 → 클라이언트가 MinIO에 직접 업로드 → 업로드 완료 콜백 → 서버 측 MP4 헤더 파싱
- **실시간 통신**: socket.io 기반 (알림, 헬스체크 등)

이 프로젝트는 한국어를 지원하는 **Next.js v15 스타터 킷**으로, App Router 아키텍처를 사용하여 구축되었습니다. 주요 특징:

### TailwindCSS v4 설정
- **tailwind.config 파일 없음** - CSS 기반 설정 사용
- `app/globals.css`에 `@theme inline` 블록으로 스타일 정의
- 커스텀 다크 모드 variant: `@custom-variant dark (&:is(.dark *))`
- PostCSS는 `@tailwindcss/postcss` 플러그인만 사용하도록 설정
- 추가 애니메이션을 위한 `tw-animate-css` 사용
- 라이트/다크 테마 모두에 OKLCH 값을 사용하는 색상 시스템

### 컴포넌트 아키텍처
- **shadcn/ui 컴포넌트**: `components/ui/`에 위치 (New York 스타일, RSC 활성화, Lucide 아이콘)
- **레이아웃 컴포넌트**: `components/layout/`에 위치 (navbar, footer, theme-toggle)
- **프로바이더**: `components/providers/`에 위치 (테마 프로바이더 래퍼)
- **유틸리티 함수**: `lib/utils.ts`에 위치 (클래스 병합을 위한 cn 함수)
- **컴포넌트 설정**: 커스텀 별칭이 포함된 `components.json`을 통해 관리

### 테마 시스템
- 시스템 감지가 활성화된 `next-themes` 사용
- `attribute="class"` 및 `defaultTheme="system"`으로 설정된 ThemeProvider
- 한국어 라벨(라이트, 다크, 시스템)로 라이트/다크/시스템 옵션을 제공하는 테마 토글 컴포넌트
- 테마 지속성을 위해 루트 레이아웃에 `suppressHydrationWarning` 포함

### 레이아웃 구조
- 루트 레이아웃(`app/layout.tsx`)이 모든 페이지를 ThemeProvider로 감쌈
- 고정된 navbar와 footer, 메인 콘텐츠는 flex-1 컨테이너에 배치
- HTML에 한국어 설정(`lang="ko"`)
- CSS 변수를 사용하는 Geist 폰트(sans 및 mono)

### 스타일링 패턴
- 일관된 중앙 정렬을 위해 모든 컨테이너에 `mx-auto max-w-screen-2xl px-4` 사용
- OKLCH 색상 값으로 라이트/다크 모드 간 더 나은 지각적 균일성 제공
- `cn()` 유틸리티로 클래스 조합하는 shadcn/ui 패턴을 따르는 컴포넌트
- Border radius 시스템: 기본값 `10px`로 `--radius-sm`부터 `--radius-xl`까지

### UI/네비게이션 디자인 규칙

- **메뉴 depth**: 최대 3depth, 가급적 2depth로 설계
  - 1depth: 사이드바 GNB (5~7개 이내)
  - 2depth: 페이지 내 탭/서브 네비게이션
  - 3depth: 모달, 슬라이드 패널 등 (최소화)
- **사이드바 메뉴 수**: 1depth 기준 최대 7개 (인지 부하 최소화)
- **시스템 메뉴**(알림, 마이페이지 등)는 사이드바가 아닌 TopBar에 배치
- **유사 기능 통합**: 동일 워크플로우의 하위 기능은 페이지 내 탭으로 처리
  - 예: 소재 관리 + 소재 검수 → "콘텐츠" 1개 메뉴 + 탭
  - 예: 재생목록 + 편성표 + 구좌현황 → "편성" 1개 메뉴 + 탭
- **네이버 디자인 참조**: 브랜드 컬러 #03C75A, Noto Sans KR, 흰색 사이드바, 카드 radius 14px

### 제품 방향성

#### 멀티 테넌트 구조
- UI는 동일하게 유지, 권한에 따라 데이터와 기능만 제한
  - 시스템 관리자: 전체 접근
  - 매체사: 본인 매체 중심
  - 운영 대행사: 권한이 있는 매체 중심
  - 영업 대행사: 권한이 있는 매체에 송출할 캠페인/소재 중심
- 권한별 기능 숨김/비활성화 처리 (UI 구조는 공통 유지)
- 동일 레벨 조직 간 데이터 격리

#### 자동화 중심 설계
- 광고 자동 편성, 스케줄 자동 생성, 장애 자동 알림
- 미판매 구좌 관리 자동화 (수익 최적화)
- 네이버 SSP 연동을 통한 소재/캠페인/매체그룹 자동 등록

#### UX 원칙
- 어려운 작업 시나리오는 퀵 메뉴 + 위저드 방식
- 리스트 화면: 필터(검색/상태/기간) + 데이터(테이블/카드) + 페이지네이션 일관 구조
- 상태 표현: 색상 + 텍스트 + 아이콘 조합
- 반복 UI 패턴 모든 메뉴에서 동일, 주요 액션(등록/수정/삭제) 일관된 위치
- 위치 기반 시각화 (매체 위치, 장애 위치 지도)
- 감사 로그/추적 강화 (누가 언제 무엇을)

#### 모듈별 핵심 요구
- **대시보드**: 실시간 모니터링(디바이스/장애/알림), 잔여 구좌, 캠페인 현황 한눈에
- **매체 관리**: 등록→상태확인→그룹관리 하나의 흐름, 플레이어 원격제어, 빈 구좌 직관적 파악
- **편성**: 자동+수동 편성, 공익광고 20% 의무, 긴급 중단 시 대체 소재
- **소재**: 다건 업로드, 송출 실패 사전 감지, 시즌별 재사용 관리
- **리포트**: 유동인구 기반 효율 분석, 행동 지시형 인사이트 (성과 낮은 매체 → 교체 추천)
- **캠페인**: 자주 등록하지 않는 매체사 고려(위저드), 광고주/대행사 단위 조회
- **사용자**: 계층형 관리(어드민→매체사→운영대행사→영업대행사), 상위→하위 역할/범위 설정

#### 기술 고려사항
- 플레이어↔CMS 통신 시 부하 분산
- 사이드바 축소(아이콘 모드) UX 지원


## 환경 설정

환경변수를 위해 `.env.example`을 `.env.local`로 복사하세요. 스타터 킷에는 일반적인 서비스(데이터베이스, 인증, API)에 대한 샘플 설정이 포함되어 있습니다.

## Import 별칭

- `@/components` → `./components`
- `@/lib` → `./lib`  
- `@/app` → `./app`
- `@/ui` → `./components/ui`
- `@/hooks` → `./hooks`
- `@/` → `./` (루트)

## 한국어 지원

이 프로젝트는 한국어를 위해 설정되었습니다:
- HTML lang 속성을 "ko"로 설정
- 한국어 라벨(라이트, 다크, 시스템)이 포함된 테마 토글
- 한국어 설명이 포함된 환경변수
- 한국어로 작성된 README 및 문서

---

## 코딩 스타일 규칙

### 일반 원칙

- **불변성**: 항상 새 객체를 생성하고, 기존 객체를 직접 변경하지 않음 (spread 연산자 활용)
- **파일 크기**: 200~400줄 권장, 최대 800줄
- **함수 길이**: 50줄 이내
- **중첩 깊이**: 최대 4단계
- **가독성**: 명확한 변수/함수명 사용, 약어 지양

### TypeScript 규칙

- `any` 사용 금지 → `unknown` + 타입 가드로 안전하게 처리
- `interface`: 확장 가능한 객체 형태에 사용
- `type`: 유니언, 인터섹션, 매핑 타입에 사용
- 문자열 리터럴 유니언을 `enum` 대신 선호
- 내보내는 함수, 공용 유틸리티, 클래스 공개 메서드에는 명시적 타입 지정
- `React.FC` 사용 지양, 일반 함수 컴포넌트 선호
- React Props는 `{ComponentName}Props` 인터페이스로 정의
- `console.log` 프로덕션 코드에 사용 금지
- 입력 검증: Zod 스키마 사용 권장
- 비동기 처리: async/await + try-catch 블록 사용

### API 응답 형식

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string };
  meta?: { page: number; total: number };
}
```

### REST API 설계 규칙

#### 버전 관리 (필수)

모든 API 엔드포인트는 반드시 버전 프리픽스를 포함해야 합니다:

- **경로 형식**: `/api/v{N}/{resource}`
- **현재 버전**: `v1`
- **디렉토리 구조**:

```
app/api/v1/
  _shared/          # 공통 미들웨어 (인증, 에러 핸들링)
  parts/route.ts
  rfp/route.ts
  quotation/[id]/route.ts
```

#### 버전 관리 원칙

1. **신규 API는 항상 최신 버전 디렉토리에 생성**
2. **Breaking Change 발생 시 새 버전(v2) 디렉토리 생성**, 기존 버전은 유지
3. **버전 없는 `/api/resource` 경로 생성 금지**
4. **각 버전 디렉토리에 `_shared/` 폴더로 공통 미들웨어 관리**

#### Breaking Change 정의

다음 변경은 Breaking Change로 간주하여 새 버전이 필요합니다:

- 응답 필드 제거 또는 이름 변경
- 필수 요청 파라미터 추가
- 응답 구조 변경 (중첩 구조 변경 등)
- 인증/권한 방식 변경

다음은 Breaking Change가 아닙니다 (같은 버전에서 가능):

- 응답에 선택적 필드 추가
- 새 엔드포인트 추가
- 선택적 요청 파라미터 추가
- 버그 수정

#### API 엔드포인트 명명 규칙

- **복수형 리소스명**: `/api/v1/parts` (not `/api/v1/part`)
- **케밥케이스**: `/api/v1/bid-results` (not `/api/v1/bidResults`)
- **중첩 리소스**: `/api/v1/quotations/[id]/items`
- **액션 엔드포인트**: `/api/v1/quotations/[id]/export` (동사는 리소스 하위에)

#### API Route 파일 표준 구조

```typescript
// app/api/v1/{resource}/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { ApiResponse } from "@/lib/types";

const requestSchema = z.object({ /* ... */ });

export async function GET(request: NextRequest): Promise<NextResponse<ApiResponse<T>>> {
  try {
    // 1. 인증 확인
    // 2. 입력 검증 (Zod)
    // 3. 비즈니스 로직
    // 4. ApiResponse<T> 형식으로 응답
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "서버 오류가 발생했습니다" } },
      { status: 500 }
    );
  }
}
```

### 커스텀 Hook 패턴

- Hook 이름은 `use` 접두사 필수
- 단일 책임 원칙 준수
- 반환 타입 명시적 정의

### Repository 패턴 (데이터 접근 추상화)

- `findAll`, `findById`, `create`, `update`, `delete` 메서드 구조
- 데이터 소스와 비즈니스 로직 분리

## 보안 규칙

- **시크릿 하드코딩 절대 금지**: API 키, 비밀번호, 토큰은 환경변수 또는 시크릿 매니저 사용
- `NEXT_PUBLIC_` 접두사는 진정 공개되어도 무방한 변수에만 사용
- 커밋 전 `.env.local`, 시크릿 파일 포함 여부 반드시 확인
- SQL 인젝션 방지: 파라미터화 쿼리 사용
- XSS 방지: 사용자 입력 HTML 새니타이징
- `dangerouslySetInnerHTML` 명시적 보안 검토 없이 사용 금지
- CSRF 보호 및 레이트 리미팅 적용
- 에러 메시지에 내부 구현 정보 노출 금지
- 서버 측에서 모든 사용자 입력 검증 (Server Actions, API Routes)

## 테스트 요구사항

- **최소 80% 테스트 커버리지** 목표
- **TDD 워크플로우**: 실패하는 테스트 먼저 작성 → 최소 구현 → 리팩터링
- 테스트 파일 명명: `*.test.ts` / `*.test.tsx` (소스 파일과 같은 위치에 배치)
- 유닛 테스트, 통합 테스트, E2E 테스트 구분하여 작성
- 금융 계산, 인증, 보안 관련 코드는 **100% 커버리지 필수**
- E2E 테스트 프레임워크: Playwright 권장
- 테스트 프레임워크: Vitest 권장

## Task 품질 검증 규칙

### 필수 체크포인트 (4개 모두 충족해야 PASS)

| # | 항목 | PASS 기준 | FAIL 조건 |
|---|------|----------|-----------|
| 1 | **목표 정의** | 한 문장으로 구체적 결과물 명시 | 추상적이거나 범위 불명확 |
| 2 | **현재→목표 상태** | 변경 전/후가 측정 가능하게 정의 | 상태 변화 미정의 |
| 3 | **사용자 시나리오** | 번호 매긴 단계별 흐름, 읽으면 바로 이해 | 시나리오 없거나 모호 |
| 4 | **제약 조건** | 기술/규모/기간 등 범위 한정 | 제약 없이 열린 범위 |

- FAIL 시: 부족한 항목을 명시하여 보고
- 목표 예시:
  - ❌ "SMS 인증 모듈 개발"
  - ✅ "실제 핸드폰 1대에서 SMS를 수신하고, 서버가 자동으로 OTP를 입력하는 시스템"

### Task 작성 흐름

1. 사용자가 목표 + 시나리오를 알려줌
2. `/plan`으로 Task 분해 (작성 후 사용자 확인)
3. Task별 구현 (Plan → 승인 → 구현 → 검증)
4. `/roadmap`으로 ROADMAP.md 업데이트

### Task 요청 템플릿

```
## 만들고 싶은 것 (한 문장)
## 사용 시나리오
1. ...
2. ...
## 제약
- 기술: (Android? 웹? 둘 다?)
- 규모: (1대? 여러대?)
- 기간: (급함? 천천히?)
## 참고
- 기존 XXX 기능을 확장 / 완전 새로 만들기
```

## Git 워크플로우

### 커밋 메시지 형식

프로젝트 기존 이모지 스타일을 따릅니다:

- 🚀 새 기능 (feat)
- 🔧 수정/설정 변경 (fix/chore)
- 📝 문서 (docs)
- 🎨 스타일/UI (style)
- ♻️ 리팩터링 (refactor)
- ✅ 테스트 (test)
- ⚡ 성능 (perf)

### PR 워크플로우

- PR 리뷰 시 최신 커밋만이 아닌 **전체 커밋 히스토리** 확인
- `git diff [base-branch]...HEAD`로 모든 변경사항 검토
- 새 브랜치 push 시 `-u` 플래그 사용
- 커밋 전 `/verify` 실행 권장

## Next.js 패턴

- **Server Components 기본**: `"use client"` 지시자는 필요한 경우에만 추가
- **데이터 페칭**: Server Component에서 직접 수행 (`useEffect` 지양)
- **라우트 세그먼트**: `loading.tsx`, `error.tsx` 적극 활용
- **메타데이터**: `generateMetadata` 또는 정적 `metadata` export 사용
- **이미지 최적화**: `next/image` 컴포넌트 활용
- **Server Actions**: 폼 처리와 데이터 변경에 활용
- **서버 전용 코드**: `server-only` 패키지로 보호

## 프로젝트 구조 규칙

- 새 기능 추가 시: `app/` 내 라우트 그룹 디렉토리 생성
- 공유 로직: `lib/`에 유틸리티, `hooks/`에 커스텀 Hook
- UI 컴포넌트: `components/ui/`에 shadcn/ui 컴포넌트
- 레이아웃: `components/layout/`에 공통 레이아웃
- 프로바이더: `components/providers/`에 Context Provider 래퍼
- 사용자 대면 텍스트는 한국어로 작성



## RFP 참조

- **제안요청서**: `docs/(제안요청서)_ADVoost_Screen_매체의_효율적인_발굴_및_연동을_위한_제안_요청서_f.pdf`
- **발주처**: 네이버 주식회사 (ADVoost Screen)
- **업무 기간**: 계약 후 12개월 (첫 매체사 CMS 구축 3개월 목표)
- **업무 수행 인력**: 네이버 사업장 상주
- **산출물 소유권**: 네이버에 귀속
- **보안 요구사항**: NDA 체결, 개발보안 절차 준수, 취약점 점검, 정보보호 교육

## SKILL, AGENT 참조 규칙
- agent, skill, team 생성시 해당 git 참조하여 작성
CLAUDE_SKILL_GITHUB="https://github.com/anthropics/skills"
NEXT_PUBLIC_APP_DESCRIPTION="네이버 CMS MVP — ADVoost Screen 매체 연동 CMS"

