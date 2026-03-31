export type PlaylistStatus = "active" | "inactive" | "draft";

export interface PlaylistItem {
  materialId: string;
  materialName: string;
  duration: number;
  order: number;
}

export interface Playlist {
  id: string;
  name: string;
  status: PlaylistStatus;
  items: PlaylistItem[];
  totalDuration: number;
  naverSlots: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export type ScheduleStatus = "active" | "inactive" | "pending" | "ended";

export interface Schedule {
  id: string;
  name: string;
  mediaId: string;
  mediaName: string;
  playlistId: string;
  playlistName: string;
  status: ScheduleStatus;
  priority: 1 | 2 | 3 | 4;
  startDate: string;
  endDate: string;
  timeSlots: string[];
  createdAt: string;
}

export type SlotStatus = "occupied" | "available" | "reserved";

export interface SlotInfo {
  mediaId: string;
  mediaName: string;
  totalSlots: number;
  occupiedSlots: number;
  availableSlots: number;
  reservedSlots: number;
  occupancyRate: number;
}
