export type AuditCategory = "user" | "media" | "material" | "campaign" | "scheduling" | "system";

export type AuditAction = "create" | "update" | "delete" | "login" | "logout" | "approve" | "reject" | "export";

export interface AuditLog {
  id: string;
  category: AuditCategory;
  action: AuditAction;
  actor: string;
  actorRole: string;
  resourceType: string;
  resourceId: string;
  resourceName: string;
  description: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  ipAddress: string;
  timestamp: string;
}
