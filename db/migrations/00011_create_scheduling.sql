-- 00011_create_scheduling.sql
-- 재생목록, 재생항목(구좌), 편성표

CREATE TABLE playlists (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(200) NOT NULL,
  media_company_id UUID NOT NULL REFERENCES media_companies(id) ON DELETE CASCADE,
  status           playlist_status NOT NULL DEFAULT 'draft',
  total_duration   DECIMAL(10,2) DEFAULT 0,  -- 초
  created_by       UUID REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE playlist_items (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  playlist_id    UUID NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
  material_id    UUID NOT NULL REFERENCES materials(id) ON DELETE RESTRICT,
  sort_order     INT NOT NULL DEFAULT 0,
  duration       DECIMAL(10,2),            -- 재생 시간 (초)
  is_naver_linked BOOLEAN NOT NULL DEFAULT FALSE,
  fallback_material_id UUID REFERENCES materials(id),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE schedules (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(200) NOT NULL,
  -- 타겟: 매체 또는 매체그룹
  target_type    permission_target_type NOT NULL,
  target_id      UUID NOT NULL,
  playlist_id    UUID NOT NULL REFERENCES playlists(id) ON DELETE RESTRICT,
  priority       INT NOT NULL DEFAULT 4 CHECK (priority BETWEEN 1 AND 4),
  status         schedule_status NOT NULL DEFAULT 'scheduled',
  start_date     DATE NOT NULL,
  end_date       DATE NOT NULL,
  time_slots     JSONB DEFAULT '[]'::jsonb,  -- 시간대 배열
  media_company_id UUID NOT NULL REFERENCES media_companies(id) ON DELETE CASCADE,
  created_by     UUID REFERENCES users(id),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
