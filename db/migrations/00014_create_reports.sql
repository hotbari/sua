-- 00014_create_reports.sql
-- 리포트 정기 발송 스케줄 및 발송 이력

CREATE TABLE report_schedules (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(200) NOT NULL,
  type             report_type NOT NULL,
  frequency        report_frequency NOT NULL,
  recipients       JSONB NOT NULL DEFAULT '[]'::jsonb,  -- 이메일 배열
  filters          JSONB DEFAULT '{}'::jsonb,
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  last_sent_at     TIMESTAMPTZ,
  next_send_at     TIMESTAMPTZ,
  media_company_id UUID REFERENCES media_companies(id) ON DELETE CASCADE,
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE report_history (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_schedule_id UUID REFERENCES report_schedules(id) ON DELETE SET NULL,
  type               report_type NOT NULL,
  status             report_send_status NOT NULL,
  recipients         JSONB NOT NULL DEFAULT '[]'::jsonb,
  failed_recipients  JSONB DEFAULT '[]'::jsonb,
  file_url           VARCHAR(1000),        -- 생성된 PDF/Excel URL
  error_message      TEXT,
  sent_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
