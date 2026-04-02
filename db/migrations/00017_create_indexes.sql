-- 00017_create_indexes.sql
-- 조회 성능 최적화를 위한 인덱스

-- users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_media_company ON users(media_company_id);
CREATE INDEX idx_users_agency ON users(agency_id);

-- user_sessions
CREATE INDEX idx_sessions_user ON user_sessions(user_id);
CREATE INDEX idx_sessions_expires ON user_sessions(expires_at);

-- media
CREATE INDEX idx_media_company ON media(media_company_id);
CREATE INDEX idx_media_status ON media(status);
CREATE INDEX idx_media_device ON media(device_id);
CREATE INDEX idx_media_location ON media(latitude, longitude);

-- media_groups
CREATE INDEX idx_media_groups_company ON media_groups(media_company_id);

-- advertisers
CREATE INDEX idx_advertisers_company ON advertisers(media_company_id);
CREATE INDEX idx_advertisers_status ON advertisers(status);

-- materials
CREATE INDEX idx_materials_media ON materials(media_id);
CREATE INDEX idx_materials_advertiser ON materials(advertiser_id);
CREATE INDEX idx_materials_campaign ON materials(campaign_id);
CREATE INDEX idx_materials_status ON materials(status);
CREATE INDEX idx_materials_source ON materials(source);
CREATE INDEX idx_materials_created_at ON materials(created_at);

-- material_files
CREATE INDEX idx_material_files_material ON material_files(material_id);
CREATE INDEX idx_material_files_active ON material_files(is_active);

-- inspection_results
CREATE INDEX idx_inspections_file ON inspection_results(material_file_id);
CREATE INDEX idx_inspections_status ON inspection_results(status);

-- campaigns
CREATE INDEX idx_campaigns_advertiser ON campaigns(advertiser_id);
CREATE INDEX idx_campaigns_company ON campaigns(media_company_id);
CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_campaigns_type ON campaigns(type);
CREATE INDEX idx_campaigns_dates ON campaigns(start_date, end_date);

-- campaign_targets
CREATE INDEX idx_campaign_targets_campaign ON campaign_targets(campaign_id);

-- playlists
CREATE INDEX idx_playlists_company ON playlists(media_company_id);
CREATE INDEX idx_playlists_status ON playlists(status);

-- playlist_items
CREATE INDEX idx_playlist_items_playlist ON playlist_items(playlist_id);
CREATE INDEX idx_playlist_items_material ON playlist_items(material_id);
CREATE INDEX idx_playlist_items_order ON playlist_items(playlist_id, sort_order);

-- schedules
CREATE INDEX idx_schedules_target ON schedules(target_type, target_id);
CREATE INDEX idx_schedules_playlist ON schedules(playlist_id);
CREATE INDEX idx_schedules_status ON schedules(status);
CREATE INDEX idx_schedules_priority ON schedules(priority);
CREATE INDEX idx_schedules_dates ON schedules(start_date, end_date);
CREATE INDEX idx_schedules_company ON schedules(media_company_id);

-- audit_logs
CREATE INDEX idx_audit_logs_actor ON audit_logs(actor_id);
CREATE INDEX idx_audit_logs_category ON audit_logs(category);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

-- notifications
CREATE INDEX idx_notifications_recipient ON notifications(recipient_id);
CREATE INDEX idx_notifications_unread ON notifications(recipient_id, is_read) WHERE NOT is_read;
CREATE INDEX idx_notifications_category ON notifications(category);
CREATE INDEX idx_notifications_created ON notifications(created_at);
CREATE INDEX idx_notifications_group ON notifications(group_key);

-- report_schedules
CREATE INDEX idx_report_schedules_company ON report_schedules(media_company_id);
CREATE INDEX idx_report_schedules_next ON report_schedules(next_send_at) WHERE is_active;

-- report_history
CREATE INDEX idx_report_history_schedule ON report_history(report_schedule_id);
CREATE INDEX idx_report_history_status ON report_history(status);

-- user_permissions
CREATE INDEX idx_permissions_user ON user_permissions(user_id);
CREATE INDEX idx_permissions_target ON user_permissions(target_type, target_id);

-- invitations
CREATE INDEX idx_invitations_email ON invitations(email);
CREATE INDEX idx_invitations_status ON invitations(status);
CREATE INDEX idx_invitations_expires ON invitations(expires_at);
