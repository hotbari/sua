import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { ApiResponse, Proposal } from "@/lib/types";

const createProposalSchema = z.object({
  rfp_id: z.string().min(1, "RFP를 선택하세요"),
  project_name: z.string().min(1, "프로젝트명을 입력하세요"),
});

// GET /api/v1/proposals - 제안서 목록 조회
export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Proposal[]>>> {
  try {
    const { searchParams } = new URL(request.url);
    const _page = parseInt(searchParams.get("page") || "1");
    const _limit = parseInt(searchParams.get("limit") || "20");
    const _status = searchParams.get("status");
    const _search = searchParams.get("search");

    // TODO: Supabase 연동 후 실제 데이터 조회 구현
    return NextResponse.json({
      success: true,
      data: [],
      meta: { page: _page, total: 0, limit: _limit },
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: { code: "INTERNAL_ERROR", message: "서버 오류가 발생했습니다" },
      },
      { status: 500 }
    );
  }
}

// POST /api/v1/proposals - 새 제안서 생성
export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Proposal>>> {
  try {
    const body = await request.json();
    const parsed = createProposalSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "VALIDATION_ERROR",
            message: parsed.error.issues[0].message,
          },
        },
        { status: 400 }
      );
    }

    // TODO: Supabase 연동 후 실제 생성 구현
    return NextResponse.json(
      {
        success: true,
        data: undefined,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: { code: "INTERNAL_ERROR", message: "서버 오류가 발생했습니다" },
      },
      { status: 500 }
    );
  }
}
