# Task 018: 알림 + 마이페이지 UI

## 명세

인앱 알림 센터(bell 아이콘, 드롭다운), 전체 알림 페이지, Slack Webhook 관리, 알림 설정, 마이페이지(프로필 수정, 비밀번호 변경, 세션 관리, 활동 내역, 계정 비활성화) 등 알림 및 마이페이지 전체 UI를 더미 데이터 기반으로 구현한다.

## 관련 Feature ID

- NTF-001 (인앱 알림 센터)
- NTF-002 (알림 목록 조회)
- NTF-003 (알림 읽음 처리)
- NTF-004 (알림 그룹핑)
- NTF-005 (알림 자동 발행)
- NTF-006 (Slack Webhook 관리)
- NTF-007 (알림 설정)
- NTF-008 (이메일 알림)
- NTF-009 (알림 삭제/보관)
- MYP-001 (프로필 조회/수정)
- MYP-002 (비밀번호 변경)
- MYP-003 (알림 설정 — 마이페이지 연동)
- MYP-004 (세션 관리)
- MYP-005 (내 활동 내역)
- MYP-006 (계정 비활성화)

## 관련 파일

```
app/(dashboard)/notifications/
├── page.tsx                              # 전체 알림 페이지
├── loading.tsx
├── error.tsx
app/(dashboard)/my-page/
├── page.tsx                              # 마이페이지
├── loading.tsx
├── error.tsx
components/notifications/
├── notification-bell.tsx                 # bell 아이콘 + 읽지 않은 뱃지
├── notification-dropdown.tsx             # 알림 드롭다운 (최근 5건)
├── notification-list.tsx                 # 전체 알림 목록 (필터/페이지네이션)
├── notification-item.tsx                 # 개별 알림 아이템 (읽음/안읽음)
├── notification-group.tsx                # 알림 그룹핑 (카테고리별)
├── notification-mark-all-read.tsx        # [모두 읽음] 버튼
├── slack-webhook-list.tsx                # Slack Webhook 목록
├── slack-webhook-form-modal.tsx          # Webhook 등록/수정 모달
├── slack-webhook-test-button.tsx         # [테스트] 버튼
├── slack-webhook-delete-modal.tsx        # Webhook 삭제 확인 모달
├── notification-settings.tsx             # 카테고리x채널 알림 설정 (토글)
├── notification-empty-state.tsx          # 알림 빈 상태
components/my-page/
├── profile-form.tsx                      # 프로필 수정 폼 + [저장] 버튼
├── password-change-form.tsx              # 비밀번호 변경 폼
├── session-manager.tsx                   # 세션 관리 (활성 세션 목록)
├── session-logout-button.tsx             # [다른 기기 로그아웃] 버튼
├── activity-timeline.tsx                 # 내 활동 내역 타임라인
├── account-deactivate-modal.tsx          # 계정 비활성화 2단계 모달
├── mypage-empty-state.tsx                # 마이페이지 빈 상태
lib/mock/
├── notifications.ts                      # 알림 더미 데이터
├── mypage.ts                             # 마이페이지 더미 데이터
```

## 구현 단계

### 1단계: 더미 데이터 및 기본 구조

- [ ] `lib/mock/notifications.ts`에 더미 데이터 생성 (알림 20건, 카테고리별 분포, 읽음/안읽음 상태, Slack Webhook 3건)
- [ ] `lib/mock/mypage.ts`에 더미 데이터 생성 (프로필 정보, 활성 세션 3건, 활동 내역 15건)
- [ ] 알림/마이페이지 라우트 및 레이아웃 설정
- [ ] `loading.tsx`, `error.tsx` 세그먼트 파일 생성

### 2단계: 인앱 알림 센터 (Navbar 통합)

- [ ] `notification-bell.tsx` — Navbar에 bell 아이콘 배치, 읽지 않은 알림 수 뱃지 (빨간 원형, 숫자 표시, 99+ 처리)
- [ ] `notification-dropdown.tsx` — bell 클릭 시 드롭다운 패널 (최근 5건 미리보기, 각 항목 클릭 시 해당 리소스 이동)
- [ ] 드롭다운 하단 "전체 알림 보기" 링크 → `/notifications` 이동
- [ ] Navbar 컴포넌트에 알림 bell 통합

### 3단계: 전체 알림 페이지

- [ ] `notification-list.tsx` — 전체 알림 목록 (날짜별 그룹핑, 무한 스크롤 또는 페이지네이션)
- [ ] `notification-item.tsx` — 개별 알림 (아이콘, 제목, 내용 요약, 시간, 읽음/안읽음 시각적 구분)
- [ ] `notification-group.tsx` — 카테고리별 그룹핑 (소재 검수, 캠페인, 편성, 시스템 등)
- [ ] 알림 클릭 시 읽음 처리 + 해당 리소스 페이지 이동
- [ ] `notification-mark-all-read.tsx` — `[모두 읽음]` 버튼 (상단 우측), 클릭 시 전체 읽음 처리 + 뱃지 초기화
- [ ] 알림 필터 (전체/안읽음/카테고리별)
- [ ] `notification-empty-state.tsx` — "알림이 없습니다" 안내

### 4단계: Slack Webhook 관리 (어드민 전용)

- [ ] `slack-webhook-list.tsx` — Webhook 목록 테이블 (이름, URL, 연결 채널, 상태, 최근 발송일)
- [ ] 목록 상단 우측 `[+ Webhook 등록]` 버튼
- [ ] `slack-webhook-form-modal.tsx` — 등록/수정 모달: Webhook 이름, URL 입력, 알림 카테고리 선택 (다중), Zod 스키마 검증
- [ ] `slack-webhook-test-button.tsx` — 각 Webhook 행의 `[테스트]` 버튼, 클릭 시 테스트 메시지 발송 + 결과 토스트 (성공/실패)
- [ ] `slack-webhook-delete-modal.tsx` — 삭제 확인 모달 ("이 Webhook을 삭제하시겠습니까?")
- [ ] Webhook 빈 상태: "등록된 Slack Webhook이 없습니다" + `[+ Webhook 등록]` CTA

### 5단계: 알림 설정

- [ ] `notification-settings.tsx` — 카테고리(소재 검수, 캠페인 상태, 편성 변경, 시스템 등) x 채널(인앱, 이메일, Slack) 매트릭스
- [ ] 각 셀에 토글 스위치 (활성/비활성)
- [ ] 설정 변경 시 자동 저장 + 저장 완료 토스트
- [ ] 마이페이지 알림 설정과 동일 UI 공유

### 6단계: 마이페이지 — 프로필 및 비밀번호

- [ ] `profile-form.tsx` — 기본 정보 표시/수정 (이름, 이메일(읽기전용), 연락처, 소속 조직(읽기전용), 역할(읽기전용))
- [ ] `[저장]` 버튼으로 수정 사항 저장 + 성공 토스트
- [ ] 폼 검증 (Zod) — 이름 필수, 연락처 형식 검증
- [ ] `password-change-form.tsx` — 현재 비밀번호, 새 비밀번호, 새 비밀번호 확인 입력
- [ ] 비밀번호 복잡도 실시간 검증 (8자+, 영문대소문자+숫자+특수문자)
- [ ] 비밀번호 변경 성공 시 토스트 + 폼 초기화

### 7단계: 세션 관리

- [ ] `session-manager.tsx` — 활성 세션 목록 (디바이스 정보, IP, 마지막 접속일, 현재 세션 표시)
- [ ] 각 세션에 디바이스 아이콘 (데스크톱/모바일/태블릿)
- [ ] `session-logout-button.tsx` — `[다른 기기 로그아웃]` 버튼, 클릭 시 확인 모달 → 현재 세션 제외 전체 로그아웃
- [ ] 로그아웃 완료 시 세션 목록 갱신 + 토스트

### 8단계: 활동 내역 및 계정 비활성화

- [ ] `activity-timeline.tsx` — 내 감사 로그 타임라인 (Task 017의 audit-log-timeline과 유사 구조, 본인 활동만 필터)
- [ ] 타임라인 항목: 시간, 액션 유형, 리소스명, 변경 요약
- [ ] 활동 내역 빈 상태: "활동 내역이 없습니다" 안내
- [ ] `account-deactivate-modal.tsx` — 2단계 확인 모달:
  - 1단계: "계정을 비활성화하시겠습니까?" + 비활성화 결과 안내 (로그인 불가, 데이터 보존)
  - 2단계: 비밀번호 재입력으로 본인 확인 → `[비활성화]` 버튼
- [ ] 비활성화 완료 시 로그아웃 + 로그인 페이지 리다이렉트

## 수락 기준

1. Navbar bell 아이콘에 읽지 않은 알림 수 뱃지가 표시된다
2. bell 클릭 시 드롭다운에 최근 5건 알림이 표시되고 클릭 시 해당 페이지로 이동한다
3. 전체 알림 페이지에서 필터/그룹핑/읽음 처리가 정상 동작한다
4. `[모두 읽음]` 클릭 시 전체 알림이 읽음 처리되고 뱃지가 초기화된다
5. Slack Webhook CRUD가 정상 동작하고 `[테스트]` 버튼이 결과를 표시한다
6. 알림 설정 토글 변경 시 자동 저장된다
7. 마이페이지에서 프로필 수정 후 `[저장]`이 정상 동작한다
8. 비밀번호 변경 시 복잡도 검증이 실시간으로 동작한다
9. `[다른 기기 로그아웃]` 클릭 시 현재 세션을 제외한 세션이 종료된다
10. 계정 비활성화 2단계 모달이 순서대로 표시되고 비밀번호 확인 후 비활성화된다
11. 알림 없음 / Webhook 없음 / 활동 내역 없음 각각 빈 상태가 올바르게 표시된다

## 의존성

- Task 001 (프로젝트 구조 및 라우팅 설정)
- Task 006 (공통 UI 컴포넌트 — DataTable, OpenCanvas, ConfirmDialog, EmptyState, Toast)
