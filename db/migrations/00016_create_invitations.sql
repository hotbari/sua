-- 00016_create_invitations.sql
-- 계정 초대 테이블

CREATE TABLE invitations (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email            VARCHAR(255) NOT NULL,
  role             user_role NOT NULL,
  media_company_id UUID REFERENCES media_companies(id) ON DELETE CASCADE,
  agency_id        UUID REFERENCES agencies(id) ON DELETE CASCADE,
  -- 권한 사전 설정
  permissions      JSONB DEFAULT '[]'::jsonb,
  material_scope   material_scope DEFAULT 'all',
  --
  token_hash       VARCHAR(255) NOT NULL UNIQUE,
  status           invitation_status NOT NULL DEFAULT 'pending',
  expires_at       TIMESTAMPTZ NOT NULL,  -- 유효기간 3일
  accepted_at      TIMESTAMPTZ,
  invited_by       UUID NOT NULL REFERENCES users(id),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
