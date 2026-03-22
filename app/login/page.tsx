"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Server, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginFormValues } from "@/lib/types/schemas";

interface FieldErrors {
  email?: string;
  password?: string;
}

export default function LoginPage() {
  const [form, setForm] = useState<LoginFormValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [generalError, setGeneralError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (generalError) setGeneralError("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setGeneralError("");

    const result = loginSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setIsLoading(true);
    // TODO: Task 014 — Supabase 인증 연동
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setGeneralError("인증 서비스가 아직 연결되지 않았습니다.");
    setIsLoading(false);
  }

  return (
    <div className="relative flex min-h-dvh">
      {/* Background grid pattern */}
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(128,128,128,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Radial glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-primary)/0.08,transparent_60%)]" />

      {/* Left — Product intro (desktop only) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 xl:p-16">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Server className="size-4" aria-hidden="true" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            AI-SERVER-COMPOSER
          </span>
        </div>

        <div className="space-y-8">
          <h2 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            RFP 기반
            <br />
            인프라 견적서를
            <br />
            <span className="text-primary">자동으로 산출</span>합니다.
          </h2>

          <div className="space-y-4">
            <FeatureItem
              icon={<Zap className="size-4" />}
              title="AI 분석"
              description="RFP 문서를 AI가 분석하여 요구 부품을 자동 추출"
            />
            <FeatureItem
              icon={<ArrowRight className="size-4" />}
              title="원클릭 견적"
              description="부품 DB 기반 정확한 견적서를 즉시 생성"
            />
            <FeatureItem
              icon={<Shield className="size-4" />}
              title="낙찰률 분석"
              description="과거 입찰 데이터로 경쟁력 있는 가격 제안"
            />
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          &copy; 2026 AI-SERVER-COMPOSER. All rights reserved.
        </p>
      </div>

      {/* Right — Login form */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2 lg:border-l lg:border-border/50">
        <div className="w-full max-w-sm space-y-8">
          {/* Mobile logo */}
          <div className="flex flex-col items-center gap-3 text-center lg:hidden">
            <div className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Server className="size-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h1 className="text-xl font-semibold tracking-tight">
                AI-SERVER-COMPOSER
              </h1>
              <p className="text-sm text-muted-foreground">
                RFP 기반 인프라 견적서 산출
              </p>
            </div>
          </div>

          {/* Form header */}
          <div className="hidden space-y-2 lg:block">
            <h1 className="text-2xl font-bold tracking-tight">로그인</h1>
            <p className="text-sm text-muted-foreground">
              이메일과 비밀번호를 입력하여 시작하세요
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {generalError && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                {generalError}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                disabled={isLoading}
                className="h-10"
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-destructive">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="비밀번호를 입력하세요"
                value={form.password}
                onChange={handleChange}
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
                disabled={isLoading}
                className="h-10"
              />
              {errors.password && (
                <p id="password-error" className="text-sm text-destructive">
                  {errors.password}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" />
                  로그인 중...
                </>
              ) : (
                "로그인"
              )}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground">
            계정이 없으신가요?{" "}
            <span className="text-foreground underline underline-offset-4">
              관리자에게 문의
            </span>
            하세요.
          </p>
        </div>
      </div>
    </div>
  );
}

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
