# Task 001: 프로젝트 구조 및 라우팅 설정

## 명세

Next.js App Router 기반으로 DOOH CMS의 전체 라우팅 구조와 레이아웃을 설정한다. 14개 모듈의 페이지 라우트, 대시보드 레이아웃(사이드바 + 메인), API 라우트 디렉토리를 생성한다.

## 관련 Feature ID

- 전체 모듈의 라우팅 기반
- DSH (대시보드 레이아웃)
- 전체 API `/api/v1/` 구조

## 관련 파일

```
app/
├── (auth)/
│   ├── login/page.tsx
│   └── signup/page.tsx
├── (dashboard)/
│   ├── layout.tsx                    # 사이드바 + 메인 레이아웃
│   ├── dashboard/page.tsx
│   ├── media/
│   │   └── page.tsx
│   ├── advertisers/
│   │   └── page.tsx
│   ├── materials/
│   │   ├── page.tsx
│   │   └── new/page.tsx
│   ├── campaigns/
│   │   ├── page.tsx
│   │   └── new/page.tsx
│   ├── scheduling/
│   │   ├── playlists/page.tsx
│   │   ├── schedules/page.tsx
│   │   └── slot-status/page.tsx
│   ├── reports/
│   │   └── page.tsx
│   ├── users/
│   │   └── page.tsx
│   ├── audit-logs/
│   │   └── page.tsx
│   ├── notifications/
│   │   └── page.tsx
│   └── my-page/
│       └── page.tsx
├── api/v1/
│   ├── _shared/                      # 공통 미들웨어
│   ├── auth/
│   ├── me/
│   ├── users/
│   ├── media-companies/
│   ├── agencies/
│   ├── media/
│   ├── media-groups/
│   ├── advertisers/
│   ├── materials/
│   ├── campaigns/
│   ├── playlists/
│   ├── schedules/
│   ├── dashboard/
│   ├── reports/
│   ├── audit-logs/
│   ├── notifications/
│   └── admin/
├── layout.tsx
├── page.tsx                          # → /login 리다이렉트
└── globals.css
components/
├── layout/
│   ├── sidebar.tsx                   # 사이드바 네비게이션
│   ├── header.tsx                    # 상단 헤더 (bell 아이콘, 아바타)
│   └── theme-toggle.tsx
└── providers/
    └── theme-provider.tsx
```

## 구현 단계

- [ ] 기존 보일러플레이트 정리 (삭제된 파일 참조 제거)
- [ ] `app/(auth)/` 라우트 그룹 생성 (login, signup)
- [ ] `app/(dashboard)/layout.tsx` 생성 — 사이드바 + 메인 콘텐츠 레이아웃
- [ ] 사이드바 컴포넌트 생성 — 메뉴 항목, 역할별 표시/숨김 준비
- [ ] 상단 헤더 컴포넌트 생성 — bell 아이콘, 아바타 드롭다운 자리
- [ ] 14개 모듈 페이지 파일 생성 (빈 페이지 with 제목)
- [ ] API 라우트 디렉토리 구조 생성 (`api/v1/{resource}/route.ts` 스켈레톤)
- [ ] `api/v1/_shared/` 공통 미들웨어 디렉토리 생성
- [ ] 루트 페이지 → 로그인 리다이렉트 설정
- [ ] `npm run dev` 정상 실행 확인
- [ ] `npx tsc --noEmit` 타입 에러 없음 확인

## 수락 기준

1. 모든 라우트에 접근 시 빈 페이지가 렌더링된다
2. 대시보드 레이아웃에 사이드바와 메인 콘텐츠 영역이 표시된다
3. 사이드바에 7개 1depth 메뉴 항목이 나열된다 (PRD §5 기준)
4. API 라우트 디렉토리 구조가 CLAUDE.md REST 규칙을 따른다
5. `npm run build` 성공
6. `npm run lint` 통과

## 의존성

- 없음 (최초 Task)
