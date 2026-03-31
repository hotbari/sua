export type CampaignType = "guaranteed" | "programmatic" | "direct" | "house";

export type CampaignStatus = "draft" | "pending" | "approved" | "running" | "paused" | "completed" | "rejected";

export interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  advertiser: string;
  advertiserId: string;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  targetMedia: number;
  materialCount: number;
  impressions: number;
  createdBy: string;
  createdAt: string;
}
