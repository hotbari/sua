# Task 003: PostgreSQL DB 스키마 설계 + 마이그레이션

## 명세

DOOH CMS의 전체 데이터베이스 스키마를 PostgreSQL에 설계하고, SQL 마이그레이션 파일을 생성한다. PRD §7의 엔티티 관계를 기반으로 정규화된 테이블을 설계한다.

## 관련 Feature ID

- 전체 모듈 데이터 저장 기반

## 관련 파일

```
db/
└── migrations/
    ├── 00001_create_enums.sql
    ├── 00002_create_users_auth.sql
    ├── 00003_create_media_companies.sql
    ├── 00004_create_agencies.sql
    ├── 00005_create_media.sql
    ├── 00006_create_media_groups.sql
    ├── 00007_create_advertisers.sql
    ├── 00008_create_materials.sql
    ├── 00009_create_inspections.sql
    ├── 00010_create_campaigns.sql
    ├── 00011_create_scheduling.sql
    ├── 00012_create_audit_logs.sql
    ├── 00013_create_notifications.sql
    ├── 00014_create_reports.sql
    ├── 00015_create_permissions.sql
    ├── 00016_create_invitations.sql
    └── 00017_create_indexes.sql
```

## 구현 단계

- [x] DB 마이그레이션 디렉토리 구조 생성
- [x] Enum 타입 정의 — 26개 (user_role, campaign_status, inspection_status 등)
- [x] 사용자 테이블 (users, user_sessions, password_reset_tokens)
- [x] 매체사 테이블 (media_companies)
- [x] 대행사 테이블 (agencies — type: operation/sales)
- [x] 매체 테이블 (media — display_spec, LED, location, 디바이스, 헬스체크)
- [x] 매체그룹 테이블 (media_groups, media_group_members N:N 복합PK)
- [x] 광고주 테이블 (advertisers)
- [x] 소재 테이블 (materials, material_files — 영상 스펙, 파일 교체 추적)
- [x] 검수 결과 테이블 (inspection_results — file별 × 항목별, 복합 유니크)
- [x] 캠페인 테이블 (campaigns, campaign_targets, campaign_materials N:N)
- [x] 편성 테이블 (playlists, playlist_items, schedules — 우선순위 1~4 CHECK)
- [x] 감사 로그 테이블 (audit_logs — before/after JSONB, UPDATE/DELETE 차단 트리거)
- [x] 알림 테이블 (notifications, notification_preferences, notification_dnd, slack_webhooks)
- [x] 리포트 테이블 (report_schedules, report_history)
- [x] 권한 매핑 테이블 (user_permissions — target_type, material_scope)
- [x] 초대 테이블 (invitations — token_hash, expires_at, 권한 사전 설정)
- [x] 인덱스 생성 — 60개 (주요 필터링 컬럼, 부분 인덱스 포함)
- [x] 외래 키 및 제약 조건 설정 (CASCADE, RESTRICT, SET NULL 적절 분배)
- [ ] 마이그레이션 스크립트 실행으로 검증 (PostgreSQL 연결 시)

## 수락 기준

1. 모든 마이그레이션이 순서대로 실행 성공한다
2. 외래 키 관계가 PRD §7 엔티티 관계와 일치한다
3. audit_logs 테이블에 UPDATE/DELETE 트리거가 차단되어 있다 (불변성)
4. JSONB 필드(display_spec, before, after)가 적절히 사용된다
5. 인덱스가 주요 필터링 컬럼(status, media_company_id, created_at)에 설정된다
6. N:N 관계 테이블(media_group_members, campaign_materials)에 복합 유니크 제약이 있다
7. 스키마 드리프트 없음 확인

## 테스트 체크리스트

- [ ] 마이그레이션 순방향 실행 성공
- [ ] 외래 키 참조 무결성 확인 (부모 삭제 시 자식 처리)
- [ ] audit_logs INSERT 성공, UPDATE/DELETE 차단 확인
- [ ] 인덱스 생성 확인 (`\di` 명령)

## 의존성

- Task 002 (타입 정의 — 테이블 구조 참조)
