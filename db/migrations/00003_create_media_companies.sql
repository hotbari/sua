-- 00003_create_media_companies.sql
-- 매체사 조직 테이블

CREATE TABLE media_companies (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(200) NOT NULL,
  business_number VARCHAR(20),
  contact_name    VARCHAR(100),
  contact_email   VARCHAR(255),
  contact_phone   VARCHAR(20),
  address         TEXT,
  status          advertiser_status NOT NULL DEFAULT 'active',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- users.media_company_id FK 추가
ALTER TABLE users
  ADD CONSTRAINT fk_users_media_company
  FOREIGN KEY (media_company_id) REFERENCES media_companies(id) ON DELETE SET NULL;
