-- 00010_create_campaigns.sql
-- 캠페인 테이블

CREATE TABLE campaigns (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(300) NOT NULL,
  type             campaign_type NOT NULL,
  status           campaign_status NOT NULL DEFAULT 'draft',
  advertiser_id    UUID NOT NULL REFERENCES advertisers(id) ON DELETE RESTRICT,
  media_company_id UUID NOT NULL REFERENCES media_companies(id) ON DELETE CASCADE,
  budget           DECIMAL(15,2) DEFAULT 0,
  spent            DECIMAL(15,2) DEFAULT 0,
  start_date       DATE,
  end_date         DATE,
  description      TEXT,
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 캠페인 ↔ 매체/매체그룹 타겟 (N:N)
CREATE TABLE campaign_targets (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id  UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  target_type  permission_target_type NOT NULL,  -- 'media' or 'media_group'
  target_id    UUID NOT NULL,
  UNIQUE (campaign_id, target_type, target_id)
);

-- 캠페인 ↔ 소재 연결 (N:N)
CREATE TABLE campaign_materials (
  campaign_id  UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  material_id  UUID NOT NULL REFERENCES materials(id) ON DELETE CASCADE,
  linked_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (campaign_id, material_id)
);

-- materials.campaign_id FK 추가
ALTER TABLE materials
  ADD CONSTRAINT fk_materials_campaign
  FOREIGN KEY (campaign_id) REFERENCES campaigns(id) ON DELETE SET NULL;
