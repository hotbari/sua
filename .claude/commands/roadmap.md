# /roadmap - 로드맵 생성

> 📋 **컨텍스트**: `.claude/contexts/planning.md`의 기획 원칙을 적용하세요.

개발 로드맵 에이전트를 호출하여 PRD 기반 ROADMAP.md를 생성합니다. 이 커맨드는 `development-planner` 에이전트를 실행합니다.

## 입력

로드맵 작업: $ARGUMENTS (미입력 시 PRD 기반 전체 로드맵 생성)

## 실행 절차

1. **PRD 분석**: docs/PRD.md 분석하여 기능/의존성 파악
2. **Phase 설계**: 골격 → UI → 핵심 기능 → 최적화 단계 구성
3. **Task 분해**: 각 Phase 내 Task 생성 (의존성, 복잡도, 완료 기준)
4. **ROADMAP.md 생성/업데이트**: docs/ROADMAP.md 파일 작성

## 사용 예시

```
/roadmap
/roadmap Phase 3 API 구현 Task 분해
/roadmap 새 기능 추가에 따른 로드맵 업데이트
```
