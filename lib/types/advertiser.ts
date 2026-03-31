export type AdvertiserStatus = "active" | "inactive";

export interface Advertiser {
  id: string;
  companyName: string;
  industry: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  status: AdvertiserStatus;
  activeCampaigns: number;
  totalBudget: number;
  createdAt: string;
}
