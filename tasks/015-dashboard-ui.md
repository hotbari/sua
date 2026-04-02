# Task 015: 대시보드 UI

## 명세

어드민/사용자 역할별 대시보드, KPI 카드, 8개 위젯, 매체 현황 지도, 차트 4종, 액션 필요 목록 등 대시보드 전체 UI를 더미 데이터 기반으로 구현한다. 역할에 따라 위젯이 자동 전환되며 빈 상태를 포함한다.

## 관련 Feature ID

- DSH-001 (어드민 대시보드)
- DSH-002 (사용자 대시보드)
- DSH-003 (매체 현황 지도)
- DSH-004 (캠페인 상태/유형 분포 도넛 차트)
- DSH-005 (월별 매출 추이 영역 차트)
- DSH-006 (구좌 점유율/상위 광고주 바 차트)
- DSH-007 (액션 필요 목록)
- DSH-008 (빈 상태)

## 관련 파일

```
app/(dashboard)/dashboard/
├── page.tsx                           # 대시보드 메인 페이지
├── loading.tsx
├── error.tsx
components/dashboard/
├── dashboard-layout.tsx               # 대시보드 위젯 그리드 레이아웃
├── kpi-card.tsx                       # KPI 카드 컴포넌트 (수치, 증감률)
├── kpi-card-group.tsx                 # KPI 카드 그룹 (어드민 8개, 매체사 6~7개 등)
├── widget-media-map.tsx               # 매체 현황 지도 (카카오맵)
├── widget-campaign-donut.tsx          # 캠페인 상태/유형 분포 도넛 차트
├── widget-revenue-area.tsx            # 월별 매출 추이 영역 차트
├── widget-slot-bar.tsx                # 구좌 점유율 바 차트
├── widget-top-advertisers-bar.tsx     # 상위 광고주 바 차트
├── widget-action-required.tsx         # 액션 필요 목록
├── widget-recent-activity.tsx         # 최근 활동 위젯
├── dashboard-role-switcher.tsx        # 역할별 위젯 전환 로직
├── dashboard-empty-widget.tsx         # 데이터 없음 위젯 빈 상태
├── dashboard-empty-map.tsx            # 지도 매체 없음 빈 상태
lib/mock/
├── dashboard.ts                       # 대시보드 더미 데이터
```

## 구현 단계

### 1단계: 더미 데이터 및 기본 구조

- [ ] `lib/mock/dashboard.ts`에 더미 데이터 생성 (KPI 수치, 차트 데이터, 액션 필요 목록, 최근 활동)
- [ ] 대시보드 페이지 레이아웃 설정 (위젯 그리드)
- [ ] `loading.tsx`, `error.tsx` 세그먼트 파일 생성

### 2단계: KPI 카드

- [ ] `kpi-card.tsx` — 단일 KPI 카드 (아이콘, 라벨, 수치, 전월 대비 증감률 표시, 증가/감소 색상 구분)
- [ ] `kpi-card-group.tsx` — 역할별 KPI 카드 그룹 구성
  - 어드민: 총 매체, 활성 캠페인, 금일 송출 건, 월 매출, 검수 대기, 미편성 매체, 신규 광고주, 활성 사용자 (8개)
  - 매체사: 내 매체, 활성 캠페인, 금일 송출, 월 매출, 검수 대기, 구좌 점유율 (6~7개)
  - 영업대행사: 담당 매체, 활성 캠페인, 등록 소재, 금일 송출, 월 매출 (5개)

### 3단계: 매체 현황 지도

- [ ] `widget-media-map.tsx` — 카카오맵 연동 (스크립트 로딩, 지도 초기화)
- [ ] 상태별 마커 표시 (정상: 녹색, 오프라인: 회색, 장애: 빨간색)
- [ ] 마커 클러스터링 (줌 레벨에 따라 그룹핑)
- [ ] 마커 호버 시 매체명 + 상태 툴팁 표시
- [ ] 마커 클릭 시 매체 상세 페이지 이동 또는 미니 정보 팝업
- [ ] `dashboard-empty-map.tsx` — 매체 없음 빈 상태 ("등록된 매체가 없습니다")

### 4단계: 차트 위젯 (billboard.js)

- [ ] `widget-campaign-donut.tsx` — 캠페인 상태별 도넛 차트 (초안/승인대기/진행중/완료/취소) + 유형별 도넛 차트 (직접/네이버)
- [ ] `widget-revenue-area.tsx` — 최근 12개월 매출 추이 영역 차트 (월별 집계, 전년 대비 라인 오버레이)
- [ ] `widget-slot-bar.tsx` — 구좌 점유율 수평 바 차트 (배정/미배정 비율)
- [ ] `widget-top-advertisers-bar.tsx` — 상위 5개 광고주 바 차트 (매출 기준 정렬)
- [ ] 각 차트 반응형 리사이즈 처리
- [ ] 차트 로딩 스켈레톤 상태

### 5단계: 액션 필요 목록 및 역할 전환

- [ ] `widget-action-required.tsx` — 검수 실패 소재, 미편성 매체, 만료 임박 캠페인 등 즉시 처리 필요 항목 리스트
- [ ] 각 항목 클릭 시 해당 리소스 페이지로 이동 (링크)
- [ ] 항목 유형별 아이콘 + 색상 뱃지
- [ ] `widget-recent-activity.tsx` — 최근 활동 타임라인 (등록/수정/삭제 이벤트)
- [ ] `dashboard-role-switcher.tsx` — 현재 사용자 역할에 따라 표시 위젯 자동 전환 로직

### 6단계: 빈 상태

- [ ] `dashboard-empty-widget.tsx` — 데이터 없음 위젯 (신규 계정 최초 진입 시 "아직 데이터가 없습니다" + 관련 페이지 CTA)
- [ ] 각 위젯에 데이터 유무 체크 → 빈 상태 컴포넌트 렌더링 분기
- [ ] 전체 대시보드 빈 상태 (모든 위젯 데이터 없음 시 온보딩 가이드 표시)

## 수락 기준

1. 어드민 역할로 대시보드 진입 시 8개 KPI 카드와 전체 위젯이 표시된다
2. 매체사/영업대행사 역할에 따라 KPI 카드 수와 위젯 구성이 자동 전환된다
3. 매체 현황 지도에 상태별 마커가 정상 표시되고 클러스터링이 동작한다
4. billboard.js 기반 차트 4종이 더미 데이터로 정상 렌더링된다
5. 액션 필요 목록의 항목 클릭 시 해당 페이지로 정상 이동한다
6. 신규 계정(데이터 없음) 시 빈 상태 위젯과 CTA가 올바르게 표시된다
7. 지도에 매체가 없을 때 빈 상태가 표시된다

## 의존성

- Task 001 (프로젝트 구조 및 라우팅 설정)
- Task 006 (공통 UI 컴포넌트 — EmptyState, 차트 래퍼)
