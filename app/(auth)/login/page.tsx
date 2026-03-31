"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMockAuth } from "@/hooks/use-mock-auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useMockAuth();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login(email, password);
    router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-[400px] px-6">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-xl font-extrabold text-primary-foreground">
            D
          </div>
          <h1 className="text-2xl font-bold text-foreground">DOOH CMS</h1>
          <p className="mt-1 text-sm text-muted-foreground">ADVoost Screen 광고 관리 시스템</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
              이메일
            </label>
            <input
              id="email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-[10px] border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              placeholder="아무 값이나 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-[10px] border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-[10px] bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-naver-green-hover"
          >
            로그인
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          프로토타입 — 아무 값이나 입력하면 로그인됩니다
        </p>
      </div>
    </div>
  );
}
