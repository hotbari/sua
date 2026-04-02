-- 00015_create_permissions.sql
-- 사용자 권한 매핑 (매체/매체그룹 단위)

CREATE TABLE user_permissions (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_type    permission_target_type NOT NULL,  -- 'media' or 'media_group'
  target_id      UUID NOT NULL,
  -- 영업대행사 소재 접근 범위
  material_scope material_scope DEFAULT 'all',
  granted_by     UUID REFERENCES users(id),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, target_type, target_id)
);
