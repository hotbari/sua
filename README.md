# JakePlanner

Claude Code 에이전트 팀 + Next.js 기반 개발 스타터킷

## 개요

JakePlanner는 **Claude Code의 에이전트 시스템**과 **Next.js v15 스타터킷**을 결합한 개발 환경입니다. 리더 에이전트가 팀을 조율하고, 전문 에이전트들이 기획/설계/제안서 작성 등의 업무를 수행합니다.

## 에이전트 팀 구성

```
                    ┌──────────┐
                    │  Leader  │  /lead
                    │ (리더/총괄)│
                    └────┬─────┘
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
    ┌── 기획팀 ──┐ ┌── 설계팀 ──┐ ┌── 제안팀 ──┐
    │            │ │            │ │            │
    └────────────┘ └────────────┘ └────────────┘
```

| 팀 | 에이전트 | 커맨드 | 역할 |
|----|---------|--------|------|
| 총괄 | leader | `/lead` | 팀 조율, 업무 위임, 결과 취합 |
| 기획 | service-analyst | `/analyze-service` | 시장/경쟁/SWOT 분석 |
| 기획 | prd-generator | `/prd-generate` | PRD 작성 |
| 기획 | prd-validator | `/prd-validate` | PRD 기술 검증 |
| 설계 | planner | `/plan` | 기능 구현 계획 |
| 설계 | api-designer | `/design-api` | REST API 설계 |
| 제안 | rfp-analyzer | `/analyze-rfp` | RFP 분석, 요구사항 도출 |
| 제안 | proposal-writer | `/write-proposal` | 기술 제안서 작성 |
| 제안 | proposal-reviewer | `/review-proposal` | 제안서 품질 검토 |
| 운영 | agent-creator | `/create-agent` | 새 에이전트 생성 |

## 기술 스택

- **프레임워크**: Next.js v15 (App Router, Turbopack)
- **언어**: TypeScript
- **스타일링**: TailwindCSS v4 + shadcn/ui
- **테마**: next-themes (라이트/다크/시스템)

## 시작하기

```bash
# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env.local

# 개발 서버 실행
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인

## 슬래시 커맨드

```bash
# 리더에게 업무 지시 (자동 위임)
/lead [지시사항]

# 개별 에이전트 직접 호출
/analyze-rfp [RFP 분석 요청]
/write-proposal [제안서 작성 요청]
/plan [기능 기획 요청]
/design-api [API 설계 요청]

# 유틸리티
/verify          # 빌드/린트/타입체크 검증
/checkpoint      # 진행 상황 저장
/init-project    # 프로젝트 초기화
```

## 개발 명령어

```bash
npm run dev        # 개발 서버 (Turbopack)
npm run build      # 프로덕션 빌드
npm run start      # 프로덕션 서버
npm run lint       # 린트 검사
npx tsc --noEmit   # 타입 체크
```

## 프로젝트 구조

```
.claude/
├── agents/        # 에이전트 정의 (leader, rfp-analyzer 등)
├── commands/      # 슬래시 커맨드 정의
└── skills/        # 스킬 정의 (init-project 등)
app/
├── (dashboard)/   # 대시보드 라우트 그룹 (스켈레톤)
├── api/v1/        # REST API (버전 관리)
├── login/         # 로그인
└── setup/         # 초기 설정
components/
├── ui/            # shadcn/ui 컴포넌트
├── layout/        # 레이아웃 (navbar, footer)
└── providers/     # Context Provider
lib/
└── types/         # TypeScript 타입 정의
docs/
└── proposals/     # 에이전트 산출물
```

## 문서

- [CLAUDE.md](CLAUDE.md) — Claude Code 개발 지침
- [CMDHelp.md](CMDHelp.md) — 커맨드 도움말
