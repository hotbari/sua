# /validate-docs - 문서 정합성 검증

PRD, ROADMAP, Task 파일 간의 추적성과 정합성을 검증합니다.

## 실행

`validate-docs` 스킬을 호출하여 전체 검증을 수행하세요.

### 입력

- **PRD 경로**: `$ARGUMENTS` 첫 번째 인자 (기본: `docs/PRD.md`)
- **ROADMAP 경로**: `$ARGUMENTS` 두 번째 인자 (기본: `docs/ROADMAP.md`)
- **Task 디렉토리**: `$ARGUMENTS` 세 번째 인자 (기본: `tasks/`)

### 검증 단계

1. **Phase A**: PRD에서 Feature ID, 메뉴, 페이지, 엔티티 인벤토리 추출
2. **Phase B**: PRD 내부 정합성 체크 (PRD-001~006)
3. **Phase C**: PRD ↔ ROADMAP 정렬 체크 (RM-001~006)
4. **Phase D**: ROADMAP ↔ Task 정렬 체크 (TK-001~007)
5. **Phase E**: `docs/validation-report.md`에 전체 리포트 생성
6. **Phase F**: FAIL/WARN 발견 시 기획/UX 전문가 리뷰 (EX-001~006)

### 출력

- 콘솔: PASS/WARN/FAIL/INFO 요약 테이블 + 주요 이슈 목록
- 파일: `docs/validation-report.md` (전체 상세 리포트)

### 예시

```
/validate-docs
/validate-docs docs/PRD.md docs/ROADMAP.md tasks/
```
