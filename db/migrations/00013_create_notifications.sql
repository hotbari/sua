-- 00013_create_notifications.sql
-- 알림, 알림 설정, Slack Webhook

CREATE TABLE notifications (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category       notification_category NOT NULL,
  event_type     VARCHAR(50) NOT NULL,
  title          VARCHAR(300) NOT NULL,
  message        TEXT,
  priority       INT NOT NULL DEFAULT 3 CHECK (priority BETWEEN 1 AND 5),
  is_read        BOOLEAN NOT NULL DEFAULT FALSE,
  read_at        TIMESTAMPTZ,
  resource_type  VARCHAR(50),
  resource_id    UUID,
  -- 그룹핑용
  group_key      VARCHAR(200),
  group_count    INT DEFAULT 1,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 사용자별 알림 설정 (카테고리 × 채널)
CREATE TABLE notification_preferences (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category       notification_category NOT NULL,
  channel        notification_channel NOT NULL,
  enabled        BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (user_id, category, channel)
);

-- 방해금지 시간 설정
CREATE TABLE notification_dnd (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  start_time     TIME,
  end_time       TIME,
  enabled        BOOLEAN NOT NULL DEFAULT FALSE
);

-- Slack Webhook 관리 (어드민 전용)
CREATE TABLE slack_webhooks (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(200) NOT NULL,
  webhook_url      VARCHAR(1000) NOT NULL,
  channel_name     VARCHAR(200),
  categories       JSONB DEFAULT '[]'::jsonb,  -- 매핑 카테고리
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  last_tested_at   TIMESTAMPTZ,
  media_company_id UUID REFERENCES media_companies(id) ON DELETE CASCADE,
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
