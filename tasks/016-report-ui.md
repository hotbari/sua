# Task 016: 리포트 UI

## 명세

4종 리포트 탭, 차트+테이블 조합 레이아웃, 기간 선택, PDF/Excel 다운로드, 이메일 발송, 정기 발송 스케줄 CRUD, 발송 이력 관리 등 리포트 전체 UI를 더미 데이터 기반으로 구현한다.

## 관련 Feature ID

- RPT-001 (매체 송출 리포트)
- RPT-002 (캠페인 실적 리포트)
- RPT-003 (소재 재생 리포트)
- RPT-004 (광고주 종합 리포트)
- RPT-005 (PDF/Excel 다운로드)
- RPT-006 (이메일 수동 발송)
- RPT-007 (정기 발송 스케줄)
- RPT-008 (발송 이력 관리)

## 관련 파일

```
app/(dashboard)/reports/
├── page.tsx                             # 리포트 메인 페이지 (4종 탭)
├── loading.tsx
├── error.tsx
components/reports/
├── report-tabs.tsx                      # 4종 리포트 탭 네비게이션
├── report-period-selector.tsx           # 기간 선택 (일/주/월)
├── report-media-broadcast.tsx           # 매체 송출 리포트 (차트+테이블)
├── report-campaign-performance.tsx      # 캠페인 실적 리포트
├── report-material-playback.tsx         # 소재 재생 리포트
├── report-advertiser-summary.tsx        # 광고주 종합 리포트
├── report-chart-table-layout.tsx        # 차트+테이블 조합 공통 레이아웃
├── report-download-actions.tsx          # PDF/Excel 다운로드 버튼 그룹
├── report-email-send-modal.tsx          # 이메일 수동 발송 모달
├── report-schedule-list.tsx             # 정기 발송 스케줄 목록
├── report-schedule-form-modal.tsx       # 스케줄 등록/수정 모달 폼
├── report-schedule-delete-modal.tsx     # 스케줄 삭제 확인 모달
├── report-send-history.tsx              # 발송 이력 목록
├── report-empty-state.tsx               # 빈 상태 3종
lib/mock/
├── reports.ts                           # 리포트 더미 데이터
```

## 구현 단계

### 1단계: 더미 데이터 및 기본 구조

- [ ] `lib/mock/reports.ts`에 더미 데이터 생성 (4종 리포트 데이터, 스케줄 3건, 발송 이력 10건)
- [ ] 리포트 페이지 레이아웃 설정 (탭 + 컨텐츠 영역)
- [ ] `loading.tsx`, `error.tsx` 세그먼트 파일 생성

### 2단계: 탭 네비게이션 및 기간 선택

- [ ] `report-tabs.tsx` — 4종 리포트 탭 (매체 송출 / 캠페인 실적 / 소재 재생 / 광고주 종합), URL 쿼리 파라미터와 동기화
- [ ] `report-period-selector.tsx` — 기간 단위 선택 (일/주/월), date-fns 활용 날짜 범위 피커
- [ ] 기간 변경 시 차트 + 테이블 데이터 갱신 로직

### 3단계: 4종 리포트 컨텐츠

- [ ] `report-chart-table-layout.tsx` — 상단 차트 + 하단 테이블 공통 레이아웃 컴포넌트
- [ ] `report-media-broadcast.tsx` — 매체별 송출 건수/시간 차트 (바 차트), 상세 테이블 (매체명, 일자, 송출 건, 총 재생시간)
- [ ] `report-campaign-performance.tsx` — 캠페인별 노출/클릭/예산 소진율 차트 (라인+바 복합), 상세 테이블
- [ ] `report-material-playback.tsx` — 소재별 재생 횟수/시간 차트 (수평 바), 상세 테이블
- [ ] `report-advertiser-summary.tsx` — 광고주별 종합 실적 차트 (파이+테이블), 상세 테이블
- [ ] 각 리포트 테이블에 정렬, 필터 기능 적용

### 4단계: 다운로드 및 이메일 발송

- [ ] `report-download-actions.tsx` — `[PDF 다운로드]`, `[Excel 다운로드]` 버튼 (리포트 영역 상단 우측)
- [ ] PDF 다운로드 — 현재 보이는 차트+테이블을 PDF로 생성 (클라이언트 사이드 렌더링)
- [ ] Excel 다운로드 — 테이블 데이터를 xlsx 파일로 내보내기
- [ ] `report-email-send-modal.tsx` — `[이메일 발송]` 버튼, 수신자 이메일 입력 (다중), 제목 자동 생성, 메시지 입력, `[발송]` 확인
- [ ] 다운로드/발송 완료 시 성공 토스트

### 5단계: 정기 발송 스케줄 CRUD

- [ ] `report-schedule-list.tsx` — 스케줄 목록 테이블 (리포트 유형, 주기, 수신자, 최근 발송일, 상태)
- [ ] 목록 상단 우측 `[+ 스케줄 등록]` 버튼
- [ ] `report-schedule-form-modal.tsx` — 등록/수정 모달 폼: 리포트 유형 선택, 주기 (매일/매주/매월), 발송 시간, 수신자 이메일 (다중 입력), Zod 스키마 검증
- [ ] 각 스케줄 행에 `[수정]`, `[삭제]` 액션 버튼
- [ ] `report-schedule-delete-modal.tsx` — 삭제 확인 모달 ("이 스케줄을 삭제하시겠습니까?")

### 6단계: 발송 이력 및 빈 상태

- [ ] `report-send-history.tsx` — 발송 이력 테이블 (발송일시, 리포트 유형, 수신자, 상태: 성공/부분실패/실패)
- [ ] 실패/부분실패 행에 `[재발송]` 버튼
- [ ] 재발송 클릭 시 확인 후 재발송 처리 + 토스트
- [ ] `report-empty-state.tsx` — 3종 빈 상태 분기:
  - 리포트 데이터 없음: "선택한 기간에 데이터가 없습니다" + 기간 변경 안내
  - 정기 발송 스케줄 없음: "등록된 스케줄이 없습니다" + `[+ 스케줄 등록]` CTA
  - 발송 이력 없음: "발송 이력이 없습니다" 안내

## 수락 기준

1. 4종 리포트 탭 전환이 정상 동작하고 각 탭의 차트+테이블이 렌더링된다
2. 기간 선택(일/주/월) 변경 시 데이터가 갱신된다
3. PDF/Excel 다운로드 버튼 클릭 시 파일이 생성/다운로드된다
4. 이메일 발송 모달에서 수신자 입력 후 발송 처리가 완료된다
5. 정기 발송 스케줄 CRUD가 정상 동작한다 (등록/수정/삭제)
6. 발송 이력에서 실패 건의 `[재발송]` 버튼이 동작한다
7. 데이터 없음/스케줄 없음/이력 없음 각각 빈 상태가 올바르게 표시된다

## 의존성

- Task 001 (프로젝트 구조 및 라우팅 설정)
- Task 006 (공통 UI 컴포넌트 — DataTable, EmptyState, ConfirmDialog)
