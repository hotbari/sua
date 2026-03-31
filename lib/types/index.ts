export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string };
  meta?: { page: number; total: number; pageSize: number; totalPages: number };
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export type SortOrder = "asc" | "desc";

export interface SortConfig {
  field: string;
  order: SortOrder;
}

export interface DateRange {
  from: Date;
  to: Date;
}

export * from "./user";
export * from "./media";
export * from "./advertiser";
export * from "./material";
export * from "./campaign";
export * from "./scheduling";
export * from "./dashboard";
export * from "./report";
export * from "./audit-log";
export * from "./notification";
