export type UserRole = "super_admin" | "admin" | "operator" | "viewer";

export type UserStatus = "active" | "inactive" | "suspended";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  organization: string;
  department: string;
  phone: string;
  lastLoginAt: string;
  createdAt: string;
  avatarUrl?: string;
}

export interface Session {
  user: User;
  token: string;
  expiresAt: string;
}
