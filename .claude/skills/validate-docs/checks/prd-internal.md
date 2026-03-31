# PRD 내부 정합성 체크 (PRD-001 ~ PRD-006)

PRD 문서 내부의 섹션 간 일관성을 검증합니다.

## 체크 목록

### PRD-001: Feature ID 완전성

- **검증**: §3(모듈 카탈로그)에 정의된 모든 Feature ID가 §5(통합 메뉴 구조) 또는 §6(페이지별 상세)에 1회 이상 등장하는지 확인
- **로직**:
  1. `defined_features` 집합에서 각 ID 순회
  2. `menu_features ∪ page_features`에 포함 여부 확인
  3. 미포함 ID 수집
- **판정**:
  - PASS: 모든 ID가 §5 또는 §6에 등장
  - FAIL: 누락 ID 존재 → 누락 ID 목록 출력

### PRD-002: 고아 Feature 탐지

- **검증**: §3에만 정의되어 있고 §5/§6 어디에도 참조되지 않는 Feature ID 탐지
- **로직**:
  1. `defined_features - (menu_features ∪ page_features)` 계산
  2. 결과가 비어있지 않으면 고아 Feature
- **판정**:
  - PASS: 고아 없음
  - WARN: 고아 ID 존재 → 고아 ID 목록 출력
- **참고**: PRD-001과 유사하나, PRD-001은 FAIL(필수 조치), PRD-002는 WARN(검토 필요)

### PRD-003: 유령 참조 탐지

- **검증**: §5 또는 §6에서 참조되었지만 §3에 정의되지 않은 Feature ID 탐지
- **로직**:
  1. `(menu_features ∪ page_features) - defined_features` 계산
  2. 결과가 비어있지 않으면 유령 참조
- **판정**:
  - PASS: 유령 없음
  - FAIL: 유령 ID 존재 → 유령 ID 목록 출력

### PRD-004: 메뉴 깊이

- **검증**: §5 메뉴 트리에서 최대 depth 계산
- **로직**:
  1. §5 메뉴 구조를 파싱하여 트리 구조 파악
  2. 들여쓰기 수준 또는 번호 체계(1.1.1 등)로 depth 계산
  3. CLAUDE.md 규칙: 최대 3depth
- **판정**:
  - PASS: 최대 depth ≤ 3
  - WARN: depth > 3 → 해당 메뉴 경로 출력

### PRD-005: 사이드바 항목 수

- **검증**: 1depth(최상위) 메뉴 항목 수가 7개 이하인지 확인
- **로직**:
  1. §5 메뉴 구조에서 1depth 항목만 추출
  2. 항목 수 카운트
  3. CLAUDE.md 규칙: 1depth ≤ 7개
- **판정**:
  - PASS: 1depth ≤ 7
  - WARN: > 7개 → 현재 항목 수와 목록 출력

### PRD-006: 데이터 모델 커버리지

- **검증**: 각 모듈 접두사에 대응하는 엔티티가 §7 데이터 모델에 존재하는지 확인
- **로직**:
  1. `defined_features`에서 고유 접두사 추출 (USR, MED, MAT, ...)
  2. §7 엔티티 목록에서 각 접두사에 매핑되는 엔티티 검색
  3. 매핑 기준: 접두사 약어 ↔ 엔티티명 연관성 (예: USR → User, users)
- **판정**:
  - PASS: 모든 모듈에 대응 엔티티 존재
  - WARN: 엔티티 없는 모듈 → 모듈 접두사 목록 출력
