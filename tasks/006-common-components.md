# Task 006: 공통 UI 컴포넌트

## 명세

DOOH CMS 전체에서 반복 사용되는 공통 UI 컴포넌트를 구현한다. 오픈캔버스(슬라이드 패널), 데이터 테이블, 멀티스텝 폼 위저드, 필터/검색 바, 토스트 알림 등을 포함한다.

## 관련 Feature ID

- MED-019 (오픈캔버스 UI)
- MAT-001~003, CAM-001 (멀티스텝 위저드)
- 전체 목록 페이지 (데이터 테이블, 필터, 검색)
- 전체 CRUD (토스트 피드백)

## 관련 파일

```
components/
├── ui/                              # shadcn/ui 컴포넌트 (추가 설치)
│   ├── sheet.tsx                    # 오픈캔버스 기반
│   ├── data-table.tsx              # 데이터 테이블
│   ├── table.tsx
│   ├── dialog.tsx
│   ├── select.tsx
│   ├── checkbox.tsx
│   ├── calendar.tsx
│   ├── popover.tsx
│   ├── toast.tsx / toaster.tsx / sonner.tsx
│   ├── skeleton.tsx
│   ├── tabs.tsx
│   ├── tooltip.tsx
│   ├── separator.tsx
│   ├── avatar.tsx
│   ├── switch.tsx
│   └── progress.tsx
├── common/
│   ├── open-canvas.tsx              # 오픈캔버스 (우→좌 슬라이드 패널)
│   ├── data-table/
│   │   ├── data-table.tsx           # 정렬, 페이지네이션, 행 선택
│   │   ├── data-table-toolbar.tsx   # 검색 + 필터 + 액션 버튼
│   │   ├── data-table-pagination.tsx
│   │   ├── data-table-column-header.tsx
│   │   └── data-table-row-actions.tsx
│   ├── form-wizard/
│   │   ├── form-wizard.tsx          # 멀티스텝 컨테이너
│   │   ├── wizard-step.tsx          # 개별 스텝
│   │   └── wizard-progress.tsx      # 스텝 진행 표시
│   ├── filter-bar/
│   │   ├── filter-bar.tsx           # 필터 컨테이너
│   │   ├── filter-select.tsx        # 드롭다운 필터
│   │   ├── filter-date-range.tsx    # 날짜 범위 필터
│   │   └── search-input.tsx         # 키워드 검색 입력
│   ├── confirm-dialog.tsx           # 삭제/취소 확인 모달
│   ├── page-header.tsx              # 페이지 제목 + 액션 버튼
│   ├── empty-state.tsx              # 빈 상태 표시
│   ├── loading-state.tsx            # 로딩 상태 (스켈레톤)
│   ├── status-badge.tsx             # 상태 뱃지 (색상별)
│   ├── unsaved-changes-guard.tsx    # 페이지 이탈 경고
│   └── resource-link.tsx            # 리소스 상세 이동 링크 (전 메뉴 공통)
hooks/
├── use-data-table.ts                # 데이터 테이블 상태 관리
├── use-form-wizard.ts               # 위저드 스텝 관리
├── use-unsaved-changes.ts           # 미저장 변경 감지
└── use-debounced-search.ts          # 검색 디바운스
```

## 구현 단계

### 1단계: shadcn/ui 컴포넌트 설치

- [ ] `npx shadcn@latest add sheet table dialog select checkbox calendar popover sonner skeleton tabs tooltip separator avatar switch progress badge`

### 2단계: 오픈캔버스

- [ ] `open-canvas.tsx` — Sheet 기반, 우→좌 슬라이드, 너비 조절 가능
- [ ] 목록 유지한 채 상세 정보 표시 패턴
- [ ] 닫기 버튼, ESC 키 닫기
- [ ] 반응형 (모바일: 전체 너비)

### 3단계: 데이터 테이블

- [ ] `data-table.tsx` — TanStack Table 기반, 정렬/페이지네이션/행 선택
- [ ] `data-table-toolbar.tsx` — 검색 입력 + 필터 드롭다운 + 일괄 액션 버튼
- [ ] `data-table-pagination.tsx` — 페이지 크기 선택, 페이지 네비게이션
- [ ] `data-table-column-header.tsx` — 정렬 아이콘 토글
- [ ] `use-data-table.ts` — 상태 관리 (정렬, 필터, 페이지, 선택)

### 4단계: 폼 위저드

- [ ] `form-wizard.tsx` — 멀티스텝 컨테이너 (이전/다음/등록)
- [ ] `wizard-step.tsx` — 개별 스텝 콘텐츠
- [ ] `wizard-progress.tsx` — 상단 스텝 진행 인디케이터
- [ ] `use-form-wizard.ts` — 스텝 관리, 검증 상태, 네비게이션
- [ ] 필수 정보 입력 시에만 다음 버튼 활성화

### 5단계: 필터/검색

- [ ] `filter-bar.tsx` — 필터 컨테이너
- [ ] `filter-select.tsx` — 드롭다운 필터 (복수 선택 지원)
- [ ] `filter-date-range.tsx` — 시작일~종료일 선택
- [ ] `search-input.tsx` — 디바운스 검색 (300ms)
- [ ] `use-debounced-search.ts`

### 6단계: 공통 유틸리티 컴포넌트

- [ ] `confirm-dialog.tsx` — 삭제/취소/비활성화 확인 모달 (2차 확인)
- [ ] `page-header.tsx` — 페이지 제목 + 우측 액션 버튼(등록 등)
- [ ] `empty-state.tsx` — 데이터 없음 표시
- [ ] `loading-state.tsx` — 스켈레톤 로딩
- [ ] `status-badge.tsx` — 상태별 색상 뱃지 (활성/비활성, 검수중/검수완료 등)
- [ ] `unsaved-changes-guard.tsx` — 미저장 변경 시 페이지 이탈 경고
- [ ] `resource-link.tsx` — 타 모듈 리소스 상세 페이지 이동 링크

## 수락 기준

1. 오픈캔버스가 우→좌 슬라이드로 열리고, 목록을 유지한 채 상세 정보를 표시한다
2. 데이터 테이블이 정렬, 페이지네이션, 행 선택, 일괄 액션을 지원한다
3. 폼 위저드가 이전/다음 네비게이션과 스텝 진행 표시를 제공한다
4. 필수 입력 미완료 시 다음 버튼이 비활성화된다
5. 검색 입력이 300ms 디바운스로 동작한다
6. 확인 모달이 삭제/취소 등 위험 액션 전에 표시된다
7. 미저장 변경 시 페이지 이탈 경고가 동작한다
8. 모든 컴포넌트가 라이트/다크 모드를 지원한다
9. 모바일 반응형이 적용된다
10. `npm run build` 및 `npm run lint` 통과

## 의존성

- Task 001 (프로젝트 구조)
- Task 002 (타입 정의 — 컴포넌트 Props 타입)
