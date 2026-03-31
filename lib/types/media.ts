export type MediaStatus = "online" | "offline" | "anomaly";

export interface DisplaySpec {
  width: number;
  height: number;
  resolution: string;
  orientation: "landscape" | "portrait";
}

export interface Media {
  id: string;
  name: string;
  location: string;
  address: string;
  status: MediaStatus;
  mediaCompany: string;
  displaySpec: DisplaySpec;
  latitude: number;
  longitude: number;
  installedAt: string;
  lastHeartbeat: string;
  activeCampaigns: number;
  dailyImpressions: number;
}
