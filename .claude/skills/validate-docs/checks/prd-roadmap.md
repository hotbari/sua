# PRD ↔ ROADMAP 정렬 체크 (RM-001 ~ RM-006)

PRD에 정의된 Feature ID가 ROADMAP Task에 빠짐없이 매핑되는지 검증합니다.

## 범위 표기 파싱 규칙

ROADMAP에서 Feature ID를 다양한 형식으로 표기할 수 있습니다:

- **범위**: `MED-001~019` → MED-001, MED-002, ..., MED-019
- **개별 나열**: `MAT-001, MAT-002, MAT-003`
- **혼합**: `USR-001~005, USR-007, USR-009~012`
- **인프라**: `없음 (인프라)` 또는 Feature ID 미기재 → 커버리지 제외

범위의 축약 표기 `MED-001~019`는 접두사(MED)를 유지하고 숫자만 범위로 확장합니다.

## 체크 목록

### RM-001: 전체 커버리지

- **검증**: PRD의 모든 Feature ID가 ROADMAP의 어떤 Task에 1번 이상 등장하는지 확인
- **로직**:
  1. ROADMAP의 모든 Task에서 Feature ID 추출 및 범위 확장
  2. `roadmap_features` 집합 구성
  3. `defined_features - roadmap_features` 계산
  4. 차집합이 비어있지 않으면 미커버
- **판정**:
  - PASS: 모든 Feature ID 커버
  - FAIL: 미커버 ID 존재 → 미커버 ID 목록 출력

### RM-002: 유령 Task 참조

- **검증**: ROADMAP에서 참조하는 Feature ID가 PRD에 실제 정의되어 있는지 확인
- **로직**:
  1. `roadmap_features - defined_features` 계산
  2. 결과가 비어있지 않으면 유령 참조
- **판정**:
  - PASS: 유령 없음
  - FAIL: 유령 ID 존재 → 유령 ID 목록 및 해당 Task 출력

### RM-003: 범위 정확성

- **검증**: Feature ID 범위(`~`) 표기가 PRD의 실제 Feature ID 개수와 일치하는지 확인
- **로직**:
  1. ROADMAP의 각 범위 표기를 확장
  2. 확장된 ID 중 PRD에 존재하지 않는 ID 탐지
  3. 예: `MAT-001~009`인데 PRD에 MAT-010이 존재하면 범위 부족
- **판정**:
  - PASS: 모든 범위가 정확
  - WARN: 불일치 → 범위 표기, 예상 범위, 실제 범위 출력

### RM-004: 매핑 테이블 정합

- **검증**: ROADMAP 하단에 요약 테이블이 있으면, 개별 Task 항목의 Feature ID와 일치하는지 확인
- **로직**:
  1. ROADMAP 하단의 요약 테이블(모듈별 매핑 등) 파싱
  2. 개별 Task 항목의 Feature ID 파싱
  3. 양쪽 비교하여 불일치 탐지
- **판정**:
  - PASS: 일치 또는 요약 테이블 없음
  - WARN: 불일치 → 불일치 항목 출력

### RM-005: 의존성 순서

- **검증**: 의존 모듈이 먼저 등장하는 Phase에 배치되어 있는지 확인
- **로직**:
  1. 각 Task의 의존성 정보 파싱 (예: "Task 003에 의존")
  2. 의존 대상 Task가 동일 또는 이전 Phase에 있는지 확인
  3. 이후 Phase에 있으면 역순 의존
- **판정**:
  - PASS: 모든 의존성이 순방향
  - WARN: 역순 의존 존재 → 해당 Task 쌍 출력

### RM-006: 인프라 Task 허용

- **검증**: Feature ID가 없는 인프라 Task를 식별하고 커버리지 체크에서 제외
- **로직**:
  1. Feature ID가 `없음`, `인프라`, 또는 미기재인 Task 식별
  2. 해당 Task를 RM-001 커버리지 계산에서 제외 확인
  3. 인프라 Task 목록 출력
- **판정**:
  - INFO: 인프라 Task N개 식별 → Task 목록 출력
