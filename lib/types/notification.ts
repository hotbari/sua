export type NotificationCategory = "media" | "material" | "campaign" | "scheduling" | "system" | "report";

export type NotificationEventType =
  | "media_offline" | "media_anomaly" | "media_online"
  | "material_submitted" | "material_approved" | "material_rejected"
  | "campaign_started" | "campaign_ended" | "campaign_paused" | "campaign_approved"
  | "schedule_conflict" | "schedule_published"
  | "system_update" | "system_maintenance"
  | "report_ready" | "report_failed"
  | "user_invited";

export interface Notification {
  id: string;
  category: NotificationCategory;
  eventType: NotificationEventType;
  title: string;
  message: string;
  isRead: boolean;
  resourceType?: string;
  resourceId?: string;
  createdAt: string;
}
