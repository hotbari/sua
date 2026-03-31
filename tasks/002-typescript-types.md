# Task 002: 전체 모듈 TypeScript 타입 정의

## 명세

DOOH CMS의 14개 모듈에 필요한 모든 TypeScript 타입, 인터페이스, 스키마를 정의한다. Zod 스키마와 TypeScript 타입을 함께 정의하여 클라이언트/서버 검증을 공유한다.

## 관련 Feature ID

- 전체 모듈 타입 기반

## 관련 파일

```
lib/types/
├── index.ts                    # 공통 타입 (ApiResponse, Pagination)
├── auth.ts                     # 인증 관련 타입
├── user.ts                     # UserRole, UserScope, UserProfile
├── media-company.ts            # 매체사 타입
├── agency.ts                   # 대행사 조직 타입
├── media.ts                    # 매체, 매체그룹, 디스플레이 스펙
├── advertiser.ts               # 광고주 타입
├── material.ts                 # 소재, 소재파일
├── inspection.ts               # 소재 검수 결과
├── campaign.ts                 # 캠페인, 상태, 유형
├── scheduling.ts               # 재생목록, 편성표, 구좌
├── dashboard.ts                # 대시보드 위젯 데이터
├── report.ts                   # 리포트 유형, 발송 스케줄
├── audit-log.ts                # 감사 로그
├── notification.ts             # 알림, 알림 설정, Slack Webhook
├── permission.ts               # 사용자 권한 매핑
lib/schemas/
├── auth.schema.ts              # 로그인/회원가입 Zod 스키마
├── user.schema.ts              # 사용자 CRUD 스키마
├── media.schema.ts             # 매체 등록/수정 스키마
├── advertiser.schema.ts        # 광고주 등록/수정 스키마
├── material.schema.ts          # 소재 등록/수정 스키마
├── campaign.schema.ts          # 캠페인 등록/수정 스키마
├── scheduling.schema.ts        # 편성 등록/수정 스키마
├── report.schema.ts            # 리포트 발송 스키마
└── notification.schema.ts      # 알림 설정 스키마
```

## 구현 단계

- [ ] `lib/types/index.ts` — ApiResponse<T>, PaginatedResponse, SortOrder 등 공통 타입
- [ ] `lib/types/user.ts` — UserRole, UserScope, UserProfile, UserSession, LoginHistory
- [ ] `lib/types/auth.ts` — LoginCredentials, SignupData, Invitation
- [ ] `lib/types/media-company.ts` — MediaCompany
- [ ] `lib/types/agency.ts` — Agency (운영/영업 대행사)
- [ ] `lib/types/media.ts` — Media, MediaGroup, DisplaySpec, DeviceStatus, MediaMapMarker
- [ ] `lib/types/advertiser.ts` — Advertiser
- [ ] `lib/types/material.ts` — Material, MaterialFile, MaterialStatus, RegistrationType
- [ ] `lib/types/inspection.ts` — InspectionResult, InspectionItem, InspectionStatus
- [ ] `lib/types/campaign.ts` — Campaign, CampaignType, CampaignStatus, BillingModel
- [ ] `lib/types/scheduling.ts` — Playlist, PlaylistItem, Schedule, ScheduleStatus
- [ ] `lib/types/dashboard.ts` — KpiCard, ChartDataItem, AdminDashboardData, ScopedDashboardData, MediaMapData
- [ ] `lib/types/report.ts` — ReportType, ReportSchedule, ReportHistory, EmailRecipient
- [ ] `lib/types/audit-log.ts` — AuditLog, AuditCategory, AuditAction
- [ ] `lib/types/notification.ts` — Notification, NotificationCategory, NotificationPreferences, SlackWebhook
- [ ] `lib/types/permission.ts` — UserPermission, MediaPermission, MaterialScope
- [ ] Zod 스키마 파일 생성 (핵심 CRUD 스키마)
- [ ] `npx tsc --noEmit` 타입 에러 없음 확인

## 수락 기준

1. 모든 엔티티에 대한 TypeScript 인터페이스가 정의되어 있다
2. `ApiResponse<T>` 제네릭 타입이 CLAUDE.md 규격을 따른다
3. Zod 스키마에서 TypeScript 타입을 추론(`z.infer`)할 수 있다
4. `any` 타입 사용이 없다
5. 문자열 리터럴 유니언으로 enum을 대체한다 (CLAUDE.md 규칙)
6. `npx tsc --noEmit` 통과

## 의존성

- Task 001 (디렉토리 구조)
