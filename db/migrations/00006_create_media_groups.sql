-- 00006_create_media_groups.sql
-- 매체 그룹 (N:N)

CREATE TABLE media_groups (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(200) NOT NULL,
  media_company_id UUID NOT NULL REFERENCES media_companies(id) ON DELETE CASCADE,
  status           advertiser_status NOT NULL DEFAULT 'active',
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE media_group_members (
  media_group_id UUID NOT NULL REFERENCES media_groups(id) ON DELETE CASCADE,
  media_id       UUID NOT NULL REFERENCES media(id) ON DELETE CASCADE,
  added_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (media_group_id, media_id)
);
