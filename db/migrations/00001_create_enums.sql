-- 00001_create_enums.sql
-- 전체 시스템에서 사용하는 Enum 타입 정의

CREATE TYPE user_role AS ENUM ('admin', 'media_company', 'operation_agency', 'sales_agency');
CREATE TYPE user_status AS ENUM ('active', 'inactive', 'suspended');
CREATE TYPE agency_type AS ENUM ('operation', 'sales');
CREATE TYPE media_status AS ENUM ('online', 'offline', 'anomaly');
CREATE TYPE media_orientation AS ENUM ('landscape', 'portrait');
CREATE TYPE media_display_type AS ENUM ('led', 'lcd', 'projector');
CREATE TYPE advertiser_status AS ENUM ('active', 'inactive');
CREATE TYPE material_type AS ENUM ('image', 'video', 'html5');
CREATE TYPE material_status AS ENUM ('draft', 'inspecting', 'approved', 'rejected');
CREATE TYPE material_source AS ENUM ('cms', 'naver');
CREATE TYPE inspection_item_status AS ENUM ('pending', 'pass', 'fail');
CREATE TYPE campaign_type AS ENUM ('direct', 'house', 'filler', 'naver');
CREATE TYPE campaign_status AS ENUM ('draft', 'running', 'completed', 'cancelled');
CREATE TYPE ad_type AS ENUM ('video', 'image', 'html5');
CREATE TYPE playlist_status AS ENUM ('active', 'inactive', 'draft');
CREATE TYPE schedule_status AS ENUM ('scheduled', 'active', 'ended');
CREATE TYPE audit_category AS ENUM ('user', 'media', 'advertiser', 'material', 'campaign', 'scheduling', 'report', 'system');
CREATE TYPE audit_action AS ENUM ('create', 'update', 'delete', 'login', 'logout', 'export', 'invite', 'activate', 'deactivate');
CREATE TYPE notification_category AS ENUM ('media', 'material', 'campaign', 'scheduling', 'system', 'report');
CREATE TYPE notification_channel AS ENUM ('in_app', 'browser_push', 'slack');
CREATE TYPE invitation_status AS ENUM ('pending', 'accepted', 'expired', 'cancelled');
CREATE TYPE report_type AS ENUM ('media_playout', 'campaign_performance', 'material_playback', 'advertiser_summary');
CREATE TYPE report_frequency AS ENUM ('daily', 'weekly', 'monthly');
CREATE TYPE report_send_status AS ENUM ('success', 'partial_failure', 'failure');
CREATE TYPE permission_target_type AS ENUM ('media', 'media_group');
CREATE TYPE material_scope AS ENUM ('all', 'own');
