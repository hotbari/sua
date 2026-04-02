-- 00004_create_agencies.sql
-- 대행사 조직 테이블 (운영대행사 / 영업대행사)

CREATE TABLE agencies (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(200) NOT NULL,
  type             agency_type NOT NULL,
  media_company_id UUID NOT NULL REFERENCES media_companies(id) ON DELETE CASCADE,
  contact_name     VARCHAR(100),
  contact_email    VARCHAR(255),
  contact_phone    VARCHAR(20),
  status           advertiser_status NOT NULL DEFAULT 'active',
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- users.agency_id FK 추가
ALTER TABLE users
  ADD CONSTRAINT fk_users_agency
  FOREIGN KEY (agency_id) REFERENCES agencies(id) ON DELETE SET NULL;
