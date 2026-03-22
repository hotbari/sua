# /audit-security - 보안 감사

> 📋 **컨텍스트**: `.claude/contexts/review.md`의 보안 체크리스트를 적용하세요.

보안 감사 에이전트를 호출하여 코드의 보안 취약점을 탐지하고 수정 방법을 제시합니다. 이 커맨드는 `security-auditor` 에이전트를 실행합니다.

## 입력

감사할 대상: $ARGUMENTS (미입력 시 전체 프로젝트 감사)

## 실행 절차

1. **범위 설정**: 감사 대상 파일/디렉토리 파악
2. **자동화 스캔**: npm audit, 하드코딩 시크릿, NEXT_PUBLIC_ 검사
3. **수동 검토**: 인증, RLS, 입력 검증, 에러 핸들링 리뷰
4. **보고서 작성**: 심각도별 취약점 목록 + 수정 방법

## 사용 예시

```
/audit-security
/audit-security app/api/
/audit-security 로그인 인증 흐름
/audit-security RLS 정책
```
