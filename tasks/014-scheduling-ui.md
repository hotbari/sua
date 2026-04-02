# Task 014: 편성 관리 UI

## 명세

재생목록 CRUD, 편성표 등록 위저드, 네이버 구좌 관리, 편성 우선순위, 구좌 현황 대시보드 등 편성 관리 전체 UI를 더미 데이터 기반으로 구현한다. 드래그앤드롭 소재 순서 변경과 우선순위 충돌 경고를 포함한다.

## 관련 Feature ID

- SCH-001 (재생목록 관리)
- SCH-002 (네이버 연동 구좌)
- SCH-003 (편성표 등록 위저드)
- SCH-004 (편성 우선순위)
- SCH-005 (편성표 수정/삭제)
- SCH-006 (구좌 현황)
- SCH-007 (편성표 목록 조회)

## 관련 파일

```
app/(dashboard)/scheduling/
├── page.tsx                             # 편성 관리 인덱스 (탭 라우팅)
├── loading.tsx
├── error.tsx
├── playlists/
│   └── page.tsx                         # 재생목록 목록 페이지
├── schedules/
│   ├── page.tsx                         # 편성표 목록 페이지
│   └── new/
│       └── page.tsx                     # 편성표 등록 3단계 위저드
├── slots/
│   └── page.tsx                         # 구좌 현황 대시보드
components/scheduling/
├── playlist-list-table.tsx              # 재생목록 데이터테이블
├── playlist-edit-panel.tsx              # 재생목록 수정 (인라인 소재 순서)
├── playlist-material-sorter.tsx         # 드래그앤드롭 소재 순서 변경
├── playlist-delete-modal.tsx            # 재생목록 삭제 확인 모달
├── naver-slot-panel.tsx                 # 네이버 구좌 관리 (fallback 소재)
├── schedule-list-table.tsx              # 편성표 데이터테이블
├── schedule-wizard/
│   ├── step-basic-info.tsx              # 1단계: 기본 정보
│   ├── step-playlist-select.tsx         # 2단계: 재생목록 선택
│   ├── step-period-priority.tsx         # 3단계: 기간/우선순위
│   └── index.tsx                        # 위저드 컨테이너
├── schedule-edit-form.tsx               # 편성표 수정 폼
├── schedule-delete-modal.tsx            # 편성표 삭제 확인 모달
├── schedule-priority-badge.tsx          # 우선순위 UI (1~4, 충돌 경고)
├── slot-overview-dashboard.tsx          # 구좌 현황 대시보드
├── scheduling-empty-state.tsx           # 빈 상태 3종
lib/mock/
├── scheduling.ts                        # 편성 관련 더미 데이터
```

## 구현 단계

### 1단계: 더미 데이터 및 기본 구조

- [ ] `lib/mock/scheduling.ts`에 더미 데이터 생성 (재생목록 5건, 편성표 8건, 구좌 현황 데이터)
- [ ] 편성 관리 탭 라우팅 설정 (재생목록 / 편성표 / 구좌 현황)
- [ ] `loading.tsx`, `error.tsx` 세그먼트 파일 생성

### 2단계: 재생목록 관리

- [ ] `playlist-list-table.tsx` — 재생목록 목록 (이름, 소재 수, 총 재생시간, 생성일, 상태)
- [ ] 목록 상단 우측 `[+ 재생목록 생성]` 버튼 → 생성 모달/폼
- [ ] 재생목록 생성 폼 — 이름 입력, 소재 선택 (다중 선택, 검색 가능)
- [ ] `playlist-edit-panel.tsx` — 재생목록 클릭 시 오픈캔버스로 수정 패널 표시
- [ ] `playlist-material-sorter.tsx` — 드래그앤드롭으로 소재 순서 변경 (리스트 아이템 핸들)
- [ ] 인라인 소재 추가 (`[+ 소재 추가]`) / 제거 (`[x]`) UI
- [ ] `playlist-delete-modal.tsx` — 삭제 확인, 연결된 편성표 존재 시 경고 문구 표시

### 3단계: 네이버 연동 구좌

- [ ] `naver-slot-panel.tsx` — 네이버 구좌 목록 표시 (구좌명, 매체, 기간, 상태)
- [ ] fallback 소재 설정 UI (소재 선택 드롭다운)
- [ ] 구좌 상세 정보 표시 (연동 상태, 마지막 동기화 시간)

### 4단계: 편성표 목록 및 등록 위저드

- [ ] `schedule-list-table.tsx` — 편성표 목록 (이름, 대상 매체, 기간, 우선순위, 상태)
- [ ] 목록 상단 우측 `[+ 편성표 등록]` 버튼 → `/scheduling/schedules/new` 이동
- [ ] `schedule-wizard/index.tsx` — 공통 FormWizard 활용, 3단계 구성
- [ ] `step-basic-info.tsx` — 편성표명, 대상 매체/매체그룹 선택, Zod 스키마 검증
- [ ] `step-playlist-select.tsx` — 재생목록 목록에서 선택, 미리보기 (소재 목록, 총 시간)
- [ ] `step-period-priority.tsx` — 시작일/종료일, 우선순위 1~4 선택, 충돌 감지 경고
- [ ] 위저드 완료 후 편성표 목록으로 리다이렉트 + 성공 토스트

### 5단계: 편성표 수정/삭제

- [ ] `schedule-edit-form.tsx` — `[수정]` 버튼 클릭 시 인라인 수정 모드, 상태별 수정 범위 제어
- [ ] `schedule-delete-modal.tsx` — 삭제 확인, 진행중 편성은 삭제 차단 + 안내 메시지
- [ ] 수정/삭제 완료 후 토스트 알림

### 6단계: 우선순위 및 구좌 현황

- [ ] `schedule-priority-badge.tsx` — 우선순위 1~4 시각적 뱃지 (색상 구분), 동일 매체/시간대 충돌 시 경고 아이콘
- [ ] `slot-overview-dashboard.tsx` — 매체별 구좌 배정 현황 (테이블 또는 캘린더 뷰)
- [ ] 매체 선택 필터, 기간 필터

### 7단계: 빈 상태

- [ ] `scheduling-empty-state.tsx` — 3종 빈 상태 분기:
  - 재생목록 없음: "재생목록이 없습니다" + `[+ 재생목록 생성]` CTA
  - 편성표 없음: "편성표가 없습니다" + `[+ 편성표 등록]` CTA
  - 구좌 배정 없음: "배정된 구좌가 없습니다" 안내

## 수락 기준

1. 재생목록 CRUD가 정상 동작하고 소재 드래그앤드롭 순서 변경이 반영된다
2. 재생목록 삭제 시 연결된 편성표 존재 여부에 따라 경고/차단이 동작한다
3. 편성표 3단계 위저드를 통해 등록이 완료되고 목록에 반영된다
4. 우선순위 충돌 시 경고가 시각적으로 표시된다
5. 진행중 편성표 삭제 시도 시 차단 안내가 표시된다
6. 구좌 현황 대시보드에서 매체별 배정 현황이 정상 표시된다
7. 재생목록/편성표/구좌 현황 각각 빈 상태가 올바르게 표시된다

## 의존성

- Task 001 (프로젝트 구조 및 라우팅 설정)
- Task 006 (공통 UI 컴포넌트 — DataTable, FormWizard, OpenCanvas, ConfirmDialog, EmptyState)
