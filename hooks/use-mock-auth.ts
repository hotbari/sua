"use client";

import { useState, useCallback } from "react";
import type { User, UserRole } from "@/lib/types";
import { currentUser, mockUsers } from "@/lib/mock/users";

interface MockAuth {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

export function useMockAuth(): MockAuth {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    const stored = sessionStorage.getItem("mock-user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback((_email: string, _password: string) => {
    const u = currentUser;
    setUser(u);
    sessionStorage.setItem("mock-user", JSON.stringify(u));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("mock-user");
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    const roleUser = mockUsers.find((u) => u.role === role) ?? currentUser;
    setUser(roleUser);
    sessionStorage.setItem("mock-user", JSON.stringify(roleUser));
  }, []);

  return { user, isAuthenticated: !!user, login, logout, switchRole };
}
