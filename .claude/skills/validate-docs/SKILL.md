---
description: 'PRD, ROADMAP, Task 파일 간 정합성과 완전성을 검증합니다'
allowed-tools:
  - 'Read'
  - 'Write'
  - 'Glob'
  - 'Grep'
---

# 문서 정합성 검증 (validate-docs)

PRD, ROADMAP, Task 파일 간의 추적성(traceability)과 정합성(consistency)을 자동 검증합니다.

## 사용법

```
/validate-docs [PRD 경로] [ROADMAP 경로] [Task 디렉토리]
```

기본값:
- PRD: `docs/PRD.md`
- ROADMAP: `docs/ROADMAP.md`
- Task: `tasks/*.md`

## 검증 실행 흐름

### Phase A — 인벤토리 추출

1. `docs/PRD.md` 읽기
2. §3(모듈 카탈로그)에서 모든 Feature ID 추출 → `defined_features` 집합
   - Feature ID 패턴: `{PREFIX}-{NNN}` (예: USR-001, MED-003, MAT-010)
   - 각 모듈 접두사별로 ID 범위 파악
3. §5(통합 메뉴 구조)에서 참조된 Feature ID → `menu_features` 집합
4. §6(페이지별 상세)에서 참조된 Feature ID → `page_features` 집합
5. §7(데이터 모델)에서 엔티티 목록 추출 → `entities` 집합

### Phase B — PRD 내부 정합성

이 디렉토리의 `checks/prd-internal.md`를 참조하여 6개 체크(PRD-001 ~ PRD-006) 실행.

각 체크별로:
- 판정: PASS / WARN / FAIL / INFO
- 상세: 해당되는 ID 목록 또는 수치

### Phase C — PRD ↔ ROADMAP 정렬

이 디렉토리의 `checks/prd-roadmap.md`를 참조하여 6개 체크(RM-001 ~ RM-006) 실행.

**범위 표기 확장 규칙**:
- `MED-001~019` → MED-001, MED-002, ..., MED-019 (19개)
- `USR-001~008` → USR-001, USR-002, ..., USR-008 (8개)
- 쉼표 구분도 파싱: `MAT-001, MAT-002, MAT-003`

### Phase D — ROADMAP ↔ Task 정렬

이 디렉토리의 `checks/roadmap-task.md`를 참조하여 7개 체크(TK-001 ~ TK-007) 실행.

**현재 배치 판단 기준**:
- ROADMAP에서 `🔄 진행 중` 또는 `📋 대기` 상태인 Task가 현재 배치
- 이전 Phase의 완료된 Task는 파일 존재 여부만 체크하지 않음

### Phase E — 리포트 생성

1. 이 디렉토리의 `report-template.md` 형식으로 결과 취합
2. 요약 테이블 계산:
   - PASS 건수 및 비율
   - WARN 건수 및 비율
   - FAIL 건수 및 비율
   - INFO 건수 (비율 계산에서 제외)
3. 권장 조치 목록 생성 (FAIL → WARN 우선순위)
4. `docs/validation-report.md`에 Write
5. 콘솔에 요약 테이블 출력

### Phase F — 전문가 역할 리뷰

이 디렉토리의 `checks/expert-review.md`를 참조하여 6개 체크(EX-001 ~ EX-006) 실행.

**실행 조건**: Phase B~D에서 FAIL 또는 WARN이 1건 이상일 때만 실행.
모두 PASS이면 "전문가 리뷰 생략 (이슈 없음)" 출력.

두 전문가 관점으로 분석:

1. **기획 전문가 (Product Planner)** — EX-001 ~ EX-003
   - FAIL 항목의 비즈니스 임팩트 평가
   - MVP 리스크 판단
   - 일정 정합성 검토

2. **UI/UX 전문가 (UX Designer)** — EX-004 ~ EX-006
   - 네비게이션 사용성 평가
   - 접근성 갭 분석
   - 정보 구조 일관성 검토

전문가 리뷰 결과는 리포트 §5, §6 섹션으로 출력.

## 콘솔 출력 형식

```
=== 문서 정합성 검증 결과 ===

| 등급      | 건수 | 비율   |
|-----------|------|--------|
| ✅ PASS   | N    | NN.N%  |
| ⚠️ WARN   | N    | NN.N%  |
| ❌ FAIL   | N    | NN.N%  |
| ℹ️ INFO   | N    | —      |

주요 이슈:
- ❌ RM-001: Feature ID 3개 미커버 (MAT-010, ...)
- ⚠️ PRD-004: 메뉴 깊이 4depth 감지
- ...

전체 리포트: docs/validation-report.md
=============================
```

## 규칙

- 모든 검증 내용은 **한국어**로 작성
- Feature ID 패턴 매칭은 정규식 `[A-Z]{2,4}-\d{3}` 사용
- 범위 표기(`~`)는 반드시 개별 ID로 확장하여 검증
- 인프라 Task(Feature ID 없음)는 커버리지 계산에서 제외
- 각 체크는 독립적으로 PASS/WARN/FAIL/INFO 판정
