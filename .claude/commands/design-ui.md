# /design-ui - UI 디자인

> 📋 **컨텍스트**: `.claude/contexts/dev.md` + `.claude/contexts/review.md`를 적용하세요.

UI/UX 디자인 전문 에이전트를 호출하여 페이지 또는 컴포넌트를 디자인합니다. 이 커맨드는 `ui-designer` 에이전트를 실행합니다.

## 입력

디자인할 대상: $ARGUMENTS

## 실행 절차

1. **요구사항 분석**: 대상 페이지/컴포넌트, 제품 타입, 사용자 세그먼트 파악
2. **디자인 결정**: 스타일/색상/레이아웃 선택 후 사용자에게 제시
3. **구현**: shadcn/ui + TailwindCSS v4로 디자인 적용
4. **검증**: 접근성, 반응형, 다크모드 테스트

## 사용 예시

```
/design-ui 로그인 페이지
/design-ui 대시보드 사이드바
/design-ui 견적서 테이블 컴포넌트
/design-ui 모바일 네비게이션
```
