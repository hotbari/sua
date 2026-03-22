# /develop-frontend - 프론트엔드 구현

> 📋 **컨텍스트**: `.claude/contexts/dev.md`의 개발 체크리스트를 적용하세요.

프론트엔드 개발자 에이전트를 호출하여 페이지/컴포넌트를 구현합니다. 이 커맨드는 `frontend-developer` 에이전트를 실행합니다.

## 입력

구현할 대상: $ARGUMENTS

## 실행 절차

1. **요구사항 확인**: 페이지/기능, 디자인 결정, 데이터 소스 파악
2. **아키텍처 결정**: Server/Client 분리, 데이터 페칭, 상태 관리 설계
3. **구현**: 컴포넌트 생성, loading/error 처리, shadcn/ui 활용
4. **검증**: 타입 체크, 린트, 빌드 확인

## 사용 예시

```
/develop-frontend 대시보드 페이지
/develop-frontend 부품 관리 CRUD
/develop-frontend 견적서 생성 폼
/develop-frontend 사이드바 네비게이션
```
