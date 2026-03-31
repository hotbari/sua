export type MaterialStatus = "draft" | "inspecting" | "approved" | "rejected";

export type MaterialType = "image" | "video" | "html5";

export interface Material {
  id: string;
  name: string;
  type: MaterialType;
  status: MaterialStatus;
  advertiser: string;
  campaignId?: string;
  campaignName?: string;
  fileUrl: string;
  thumbnailUrl: string;
  fileSize: number;
  duration?: number;
  resolution: string;
  registeredBy: string;
  registeredAt: string;
  updatedAt: string;
}

export type InspectionStatus = "pending" | "pass" | "fail";

export interface InspectionItem {
  name: string;
  status: InspectionStatus;
  note?: string;
}

export interface InspectionResult {
  id: string;
  materialId: string;
  materialName: string;
  status: MaterialStatus;
  inspector: string;
  inspectedAt: string;
  items: InspectionItem[];
  comment?: string;
}
