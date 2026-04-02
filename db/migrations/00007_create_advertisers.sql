-- 00007_create_advertisers.sql
-- 광고주 테이블

CREATE TABLE advertisers (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name     VARCHAR(200) NOT NULL,
  industry         VARCHAR(100),
  contact_name     VARCHAR(100),
  contact_email    VARCHAR(255),
  contact_phone    VARCHAR(20),
  status           advertiser_status NOT NULL DEFAULT 'active',
  media_company_id UUID NOT NULL REFERENCES media_companies(id) ON DELETE CASCADE,
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
