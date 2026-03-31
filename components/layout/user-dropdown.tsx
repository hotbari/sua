"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, LogOut, Settings } from "lucide-react";
import { currentUser } from "@/lib/mock/users";
import { ROLE_LABELS } from "@/lib/constants";
import { getInitials } from "@/lib/utils";

export function UserDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-secondary"
      >
        <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {getInitials(currentUser.name)}
        </div>
        <div className="hidden text-left sm:block">
          <div className="text-xs font-semibold text-foreground">{currentUser.name}</div>
          <div className="text-[11px] text-muted-foreground">{ROLE_LABELS[currentUser.role]}</div>
        </div>
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-[200px] rounded-xl border border-border bg-card shadow-lg">
          <div className="border-b border-border px-4 py-3">
            <div className="text-sm font-semibold text-foreground">{currentUser.name}</div>
            <div className="text-xs text-muted-foreground">{currentUser.email}</div>
          </div>
          <div className="py-1">
            <Link
              href="/my-page"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-[13px] text-foreground transition-colors hover:bg-secondary"
            >
              <User className="h-4 w-4 text-muted-foreground" />
              마이페이지
            </Link>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-[13px] text-foreground transition-colors hover:bg-secondary"
            >
              <Settings className="h-4 w-4 text-muted-foreground" />
              시스템 관리
            </Link>
          </div>
          <div className="border-t border-border py-1">
            <button
              onClick={() => {
                setOpen(false);
                sessionStorage.removeItem("mock-user");
                router.push("/login");
              }}
              className="flex w-full items-center gap-2 px-4 py-2 text-[13px] text-destructive transition-colors hover:bg-secondary"
            >
              <LogOut className="h-4 w-4" />
              로그아웃
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
