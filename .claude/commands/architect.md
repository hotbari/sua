# /architect - 아키텍처 결정

> 📋 **컨텍스트**: `.claude/contexts/review.md`의 보안/성능 체크리스트를 적용하세요.

시스템 설계 에이전트를 호출하여 아키텍처 결정과 ADR을 작성합니다. 이 커맨드는 `architect` 에이전트를 실행합니다.

## 입력

결정할 아키텍처 주제: $ARGUMENTS

## 실행 절차

1. **현재 상태 분석**: 기존 아키텍처 파악
2. **대안 검토**: 트레이드오프 분석 (장단점/대안/근거)
3. **결정 및 ADR 작성**: Architecture Decision Record 문서화
4. **영향 범위 제시**: 변경으로 영향받는 컴포넌트 목록

## 사용 예시

```
/architect Server vs Client Component 분리 전략
/architect 인증 미들웨어 설계
/architect 캐싱 전략 (Redis vs SWR)
/architect 멀티테넌시 데이터 격리 방식
```
