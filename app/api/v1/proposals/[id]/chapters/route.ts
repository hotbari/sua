import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { ApiResponse, ProposalChapter } from "@/lib/types";

const chapterSchema = z.object({
  title: z.string().min(1, "챕터 제목을 입력하세요"),
  criteria_id: z.string().min(1, "평가항목을 선택하세요"),
  content: z.string().min(1, "내용을 입력하세요"),
});

// GET /api/v1/proposals/[id]/chapters - 챕터 목록 조회
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<ProposalChapter[]>>> {
  try {
    const { id: _id } = await params;

    // TODO: Supabase 연동 후 실제 조회 구현
    return NextResponse.json({
      success: true,
      data: [],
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

// POST /api/v1/proposals/[id]/chapters - 챕터 추가
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<ProposalChapter>>> {
  try {
    const { id: _id } = await params;
    const body = await request.json();
    const parsed = chapterSchema.safeParse(body);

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
