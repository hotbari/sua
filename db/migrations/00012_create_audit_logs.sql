-- 00012_create_audit_logs.sql
-- 감사 로그 테이블 (불변 — UPDATE/DELETE 차단)

CREATE TABLE audit_logs (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id       UUID REFERENCES users(id) ON DELETE SET NULL,
  actor_role     user_role,
  category       audit_category NOT NULL,
  action         audit_action NOT NULL,
  resource_type  VARCHAR(50) NOT NULL,
  resource_id    UUID,
  resource_name  VARCHAR(300),
  description    TEXT,
  before_data    JSONB,
  after_data     JSONB,
  ip_address     INET,
  user_agent     TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 불변성 보장: UPDATE/DELETE 차단 트리거
CREATE OR REPLACE FUNCTION prevent_audit_log_modification()
RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'audit_logs 테이블은 수정 및 삭제가 불가합니다';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_audit_logs_no_update
  BEFORE UPDATE ON audit_logs
  FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_modification();

CREATE TRIGGER trg_audit_logs_no_delete
  BEFORE DELETE ON audit_logs
  FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_modification();
