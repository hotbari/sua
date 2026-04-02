-- 00008_create_materials.sql
-- 소재 및 소재 파일 테이블

CREATE TABLE materials (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(300) NOT NULL,
  media_id         UUID REFERENCES media(id) ON DELETE SET NULL,
  media_group_id   UUID REFERENCES media_groups(id) ON DELETE SET NULL,
  ad_type          ad_type NOT NULL,
  advertiser_id    UUID REFERENCES advertisers(id) ON DELETE SET NULL,
  campaign_id      UUID,  -- FK는 campaigns 생성 후 추가
  source           material_source NOT NULL DEFAULT 'cms',
  status           material_status NOT NULL DEFAULT 'draft',
  tags             JSONB DEFAULT '[]'::jsonb,
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE material_files (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  material_id    UUID NOT NULL REFERENCES materials(id) ON DELETE CASCADE,
  file_url       VARCHAR(1000) NOT NULL,
  thumbnail_url  VARCHAR(1000),
  file_name      VARCHAR(500) NOT NULL,
  file_size      BIGINT NOT NULL,              -- bytes
  mime_type      VARCHAR(100),
  type           material_type NOT NULL,
  -- 영상 스펙 (mp4 헤더 파싱)
  width          INT,
  height         INT,
  resolution     VARCHAR(20),
  codec          VARCHAR(50),
  fps            DECIMAL(5,2),
  duration       DECIMAL(10,2),                -- 초
  bitrate        INT,
  -- 대체 파일 추적
  replaced_by    UUID REFERENCES material_files(id),
  replaced_at    TIMESTAMPTZ,
  is_active      BOOLEAN NOT NULL DEFAULT TRUE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
