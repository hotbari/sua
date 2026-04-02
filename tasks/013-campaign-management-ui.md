# Task 013: 캠페인 관리 UI

## 명세

캠페인 목록, 등록 위저드, 상세/수정, 소재 연결, 삭제/취소 플로우, 네이버 수동 등록 등 캠페인 전체 CRUD UI를 더미 데이터 기반으로 구현한다. 상태별 수정 범위 제어와 빈 상태 CTA를 포함한다.

## 관련 Feature ID

- CAM-001 (캠페인 등록 위저드)
- CAM-002 (캠페인 목록 조회)
- CAM-003 (캠페인 상세 조회)
- CAM-004 (캠페인 수정)
- CAM-005 (캠페인 상태 관리)
- CAM-006 (상태별 수정 범위 제어)
- CAM-007 (소재 연결/해제)
- CAM-008 (캠페인 삭제/취소)
- CAM-009 (네이버 캠페인 수동 등록)

## 관련 파일

```
app/(dashboard)/campaigns/
├── page.tsx                       # 캠페인 목록 페이지
├── loading.tsx                    # 로딩 상태
├── error.tsx                      # 에러 상태
├── new/
│   └── page.tsx                   # 캠페인 등록 3단계 위저드
├── [id]/
│   └── page.tsx                   # 캠페인 상세/수정 페이지
components/campaigns/
├── campaign-list-table.tsx        # 캠페인 데이터테이블
├── campaign-filters.tsx           # 상태별 필터, 검색, 정렬
├── campaign-wizard/
│   ├── step-basic-info.tsx        # 1단계: 기본 정보 (유형, 광고주)
│   ├── step-media-period.tsx      # 2단계: 매체 및 기간
│   ├── step-budget-confirm.tsx    # 3단계: 예산 및 확인
│   └── index.tsx                  # 위저드 컨테이너
├── campaign-detail.tsx            # 캠페인 상세 뷰
├── campaign-edit-form.tsx         # 수정 폼 (상태별 필드 비활성)
├── campaign-material-linker.tsx   # 소재 연결/해제 UI
├── campaign-delete-modal.tsx      # 삭제 확인 모달 (초안만)
├── campaign-cancel-modal.tsx      # 취소 확인 모달 (2단계)
├── campaign-naver-register.tsx    # 네이버 수동 등록 폼
├── campaign-empty-state.tsx       # 빈 상태 + CTA
lib/mock/
├── campaigns.ts                   # 캠페인 더미 데이터
```

## 구현 단계

### 1단계: 더미 데이터 및 기본 구조

- [ ] `lib/mock/campaigns.ts`에 캠페인 더미 데이터 생성 (상태별: 초안, 승인대기, 진행중, 완료, 취소 각 3건 이상)
- [ ] 캠페인 목록 페이지 라우트 및 레이아웃 설정
- [ ] `loading.tsx`, `error.tsx` 세그먼트 파일 생성

### 2단계: 캠페인 목록 페이지

- [ ] `campaign-list-table.tsx` — 공통 DataTable 컴포넌트 활용, 컬럼 정의 (캠페인명, 광고주, 유형, 상태, 기간, 예산)
- [ ] `campaign-filters.tsx` — 상태 필터 (전체/초안/승인대기/진행중/완료/취소), 키워드 검색, 정렬 드롭다운
- [ ] 목록 페이지에 `[+ 캠페인 등록]` 버튼 배치 (리스트 상단 우측)
- [ ] 페이지네이션 연동
- [ ] 목록 행 클릭 시 상세 페이지 이동

### 3단계: 캠페인 등록 3단계 위저드

- [ ] `campaign-wizard/index.tsx` — 공통 FormWizard 컴포넌트 활용, 3단계 스텝 구성
- [ ] `step-basic-info.tsx` — 캠페인명, 유형 선택 (직접/네이버), 광고주 선택 (검색 가능 셀렉트), Zod 스키마 검증
- [ ] `step-media-period.tsx` — 대상 매체/매체그룹 선택 (다중 선택), 시작일/종료일 날짜 범위 선택
- [ ] `step-budget-confirm.tsx` — 예산 입력, 입력 내용 요약 확인, `[등록]` 버튼
- [ ] 위저드 완료 후 캠페인 목록으로 리다이렉트 + 성공 토스트

### 4단계: 캠페인 상세/수정

- [ ] `campaign-detail.tsx` — 캠페인 기본 정보, 상태 뱃지, 기간, 예산, 연결 소재 목록 표시
- [ ] `campaign-edit-form.tsx` — `[수정]` 버튼 클릭 시 인라인 수정 모드 전환
- [ ] 상태별 수정 범위 제어 로직 — 초안: 전체 수정 가능, 승인대기: 제한적, 진행중: 기간/예산만, 완료/취소: 수정 불가
- [ ] 비활성 필드에 시각적 표시 (회색 배경 + 툴팁으로 사유 안내)

### 5단계: 소재 연결/해제

- [ ] `campaign-material-linker.tsx` — 연결 가능한 소재 목록 표시 (검수 완료 소재만)
- [ ] 소재 검색/필터 기능 (소재명, 광고주, 매체)
- [ ] 소재 연결 (`[+ 소재 연결]`) / 해제 (`[x]`) UI
- [ ] 연결된 소재 목록 표시 (썸네일, 소재명, 상태)

### 6단계: 삭제/취소 모달

- [ ] `campaign-delete-modal.tsx` — 초안 상태만 삭제 가능, 비초안 시 "초안 상태에서만 삭제 가능합니다" 안내
- [ ] `campaign-cancel-modal.tsx` — 2단계 확인: 1차 "캠페인을 취소하시겠습니까?", 2차 "취소하면 되돌릴 수 없습니다" + 사유 입력
- [ ] 삭제/취소 완료 후 목록으로 리다이렉트 + 토스트

### 7단계: 네이버 수동 등록 및 빈 상태

- [ ] `campaign-naver-register.tsx` — 네이버 캠페인 ID 입력, 매핑 정보 폼
- [ ] `campaign-empty-state.tsx` — "등록된 캠페인이 없습니다" 안내 + `[+ 캠페인 등록]` CTA 버튼
- [ ] 필터 결과 없음 빈 상태 ("검색 결과가 없습니다" + 필터 초기화 링크)

## 수락 기준

1. 캠페인 목록에서 상태별 필터링, 키워드 검색, 정렬이 정상 동작한다
2. 3단계 위저드를 통해 캠페인 등록이 완료되고 목록에 반영된다
3. 캠페인 상태에 따라 수정 가능 필드가 올바르게 제어된다 (비활성 필드 시각적 구분)
4. 소재 연결/해제 시 연결된 소재 목록이 즉시 갱신된다
5. 초안 상태 캠페인만 삭제 가능하며, 비초안 시 차단 안내가 표시된다
6. 캠페인 취소 시 2단계 확인 모달이 순서대로 표시된다
7. 네이버 캠페인 수동 등록 폼이 정상 렌더링된다
8. 캠페인이 없을 때 빈 상태 + CTA가 표시된다

## 의존성

- Task 001 (프로젝트 구조 및 라우팅 설정)
- Task 006 (공통 UI 컴포넌트 — DataTable, FormWizard, ConfirmDialog, EmptyState)
