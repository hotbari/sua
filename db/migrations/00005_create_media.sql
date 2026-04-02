-- 00005_create_media.sql
-- 매체 테이블

CREATE TABLE media (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(200) NOT NULL,
  media_company_id UUID NOT NULL REFERENCES media_companies(id) ON DELETE CASCADE,
  status           media_status NOT NULL DEFAULT 'offline',
  -- 디스플레이 설정
  display_type     media_display_type NOT NULL DEFAULT 'lcd',
  width_px         INT NOT NULL,
  height_px        INT NOT NULL,
  resolution       VARCHAR(20),          -- e.g. "1920x1080"
  orientation      media_orientation NOT NULL DEFAULT 'landscape',
  allowed_resolutions JSONB DEFAULT '[]'::jsonb,
  -- LED 특수 설정
  is_led           BOOLEAN NOT NULL DEFAULT FALSE,
  led_pitch        DECIMAL(5,2),
  led_custom_size  JSONB,                -- 비정형 사이즈
  -- 설치 정보
  address          TEXT,
  latitude         DECIMAL(10,7),
  longitude        DECIMAL(10,7),
  install_type     VARCHAR(50),          -- 가로/세로
  installed_at     DATE,
  -- 운영 시간
  operating_hours  JSONB DEFAULT '{}'::jsonb,  -- 요일별 시간
  -- 디바이스 연동
  device_id        VARCHAR(100) UNIQUE,
  player_refresh_interval INT DEFAULT 60,  -- 초
  ssp_enabled      BOOLEAN NOT NULL DEFAULT FALSE,
  ssp_config       JSONB,
  -- 유동인구 데이터
  foot_traffic_source VARCHAR(200),
  -- 헬스체크
  last_heartbeat   TIMESTAMPTZ,
  cpu_temp         DECIMAL(5,1),
  gpu_temp         DECIMAL(5,1),
  --
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
