# Task 017: 감사 로그 UI

## 명세

감사 로그 목록(필터/페이지네이션), 상세 오픈캔버스(diff 뷰, 바로가기 링크), CSV/Excel 내보내기, 리소스별 변경 이력 타임라인 등 감사 로그 전체 UI를 더미 데이터 기반으로 구현한다.

## 관련 Feature ID

- AUD-001 (감사 로그 자동 기록)
- AUD-002 (감사 로그 조회)
- AUD-003 (카테고리별 필터)
- AUD-004 (액션별 필터)
- AUD-005 (행위자/날짜 필터)
- AUD-006 (상세 보기 — diff 뷰)
- AUD-007 (CSV/Excel 내보내기)
- AUD-008 (리소스별 변경 이력)

## 관련 파일

```
app/(dashboard)/audit-logs/
├── page.tsx                           # 감사 로그 목록 페이지
├── loading.tsx
├── error.tsx
components/audit-logs/
├── audit-log-table.tsx                # 감사 로그 데이터테이블
├── audit-log-filters.tsx              # 필터 (카테고리, 액션, 행위자, 날짜)
├── audit-log-detail-panel.tsx         # 상세 오픈캔버스 패널
├── audit-log-diff-view.tsx            # before/after JSON diff 뷰
├── audit-log-resource-link.tsx        # 리소스 바로가기 링크 버튼
├── audit-log-export-button.tsx        # CSV/Excel 내보내기 버튼
├── audit-log-timeline.tsx             # 리소스별 변경 이력 타임라인
├── audit-log-empty-state.tsx          # 빈 상태 2종
lib/mock/
├── audit-logs.ts                      # 감사 로그 더미 데이터
```

## 구현 단계

### 1단계: 더미 데이터 및 기본 구조

- [ ] `lib/mock/audit-logs.ts`에 더미 데이터 생성 (카테고리별: 사용자/매체/소재/캠페인/편성, 액션별: 생성/수정/삭제/상태변경, 총 30건 이상)
- [ ] 각 로그 항목에 before/after 스냅샷 데이터 포함
- [ ] 감사 로그 페이지 라우트 및 레이아웃 설정
- [ ] `loading.tsx`, `error.tsx` 세그먼트 파일 생성

### 2단계: 감사 로그 목록

- [ ] `audit-log-table.tsx` — 공통 DataTable 활용, 컬럼 정의 (일시, 카테고리, 액션, 리소스, 행위자, 요약)
- [ ] 행 클릭 시 오픈캔버스 상세 패널 열기
- [ ] 페이지네이션 (페이지당 20건, 총 건수 표시)
- [ ] 일시 기준 기본 내림차순 정렬

### 3단계: 필터

- [ ] `audit-log-filters.tsx` — 다중 필터 조합:
  - 카테고리 필터 (전체/사용자/매체/소재/캠페인/편성/시스템) — 드롭다운
  - 액션 필터 (전체/생성/수정/삭제/상태변경/로그인/로그아웃) — 드롭다운
  - 행위자 필터 — 사용자 검색 (자동완성)
  - 날짜 범위 필터 — date-fns 날짜 범위 피커
- [ ] 필터 적용 시 URL 쿼리 파라미터와 동기화
- [ ] 필터 초기화 버튼

### 4단계: 상세 오픈캔버스

- [ ] `audit-log-detail-panel.tsx` — 우측 슬라이드 오픈캔버스 패널 (공통 OpenCanvas 컴포넌트 활용)
- [ ] 상단: 액션 뱃지, 일시, 행위자 정보
- [ ] 중단: `audit-log-diff-view.tsx` — before/after JSON diff 뷰 (변경 필드 하이라이트, 추가: 녹색, 삭제: 빨간색, 수정: 노란색)
- [ ] 하단: `audit-log-resource-link.tsx` — 해당 리소스 페이지로 이동하는 `[바로가기]` 링크 버튼 (리소스 타입에 따라 URL 동적 생성)

### 5단계: CSV/Excel 내보내기

- [ ] `audit-log-export-button.tsx` — `[내보내기]` 드롭다운 버튼 (CSV / Excel 선택)
- [ ] 현재 필터 조건이 적용된 데이터를 내보내기
- [ ] CSV 내보내기 — 브라우저에서 CSV 문자열 생성 후 다운로드
- [ ] Excel 내보내기 — xlsx 파일 생성 후 다운로드
- [ ] 내보내기 완료 시 성공 토스트

### 6단계: 리소스별 변경 이력 및 빈 상태

- [ ] `audit-log-timeline.tsx` — 특정 리소스의 변경 이력 타임라인 뷰 (세로 타임라인, 각 이벤트에 시간/행위자/변경 요약)
- [ ] 타임라인 항목 클릭 시 해당 로그 상세 패널 열기
- [ ] 리소스별 변경 이력은 다른 모듈 상세 페이지에서 임베드 가능한 구조로 설계
- [ ] `audit-log-empty-state.tsx` — 2종 빈 상태 분기:
  - 감사 로그 없음 (필터 조건): "조건에 맞는 감사 로그가 없습니다" + 필터 초기화 링크
  - 변경 이력 없음: "이 리소스의 변경 이력이 없습니다" 안내

## 수락 기준

1. 감사 로그 목록에서 카테고리/액션/행위자/날짜 필터가 조합 적용된다
2. 페이지네이션이 정상 동작한다 (페이지 이동, 총 건수 표시)
3. 로그 행 클릭 시 오픈캔버스에 before/after diff 뷰가 표시된다
4. diff 뷰에서 변경된 필드가 색상으로 하이라이트된다
5. `[바로가기]` 클릭 시 해당 리소스 페이지로 정상 이동한다
6. `[내보내기]` 클릭 시 현재 필터 조건의 데이터가 CSV/Excel로 다운로드된다
7. 필터 결과 없음 / 변경 이력 없음 각각 빈 상태가 올바르게 표시된다

## 의존성

- Task 001 (프로젝트 구조 및 라우팅 설정)
- Task 006 (공통 UI 컴포넌트 — DataTable, OpenCanvas, EmptyState)
