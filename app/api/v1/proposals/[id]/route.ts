import { NextRequest, NextResponse } from "next/server";
import type { ApiResponse, Proposal } from "@/lib/types";

// GET /api/v1/proposals/[id] - 제안서 상세 조회
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<Proposal>>> {
  try {
    const { id: _id } = await params;

    // TODO: Supabase 연동 후 실제 조회 구현
    return NextResponse.json({
      success: true,
      data: undefined,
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

// PATCH /api/v1/proposals/[id] - 제안서 수정
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<Proposal>>> {
  try {
    const { id: _id } = await params;
    const _body = await request.json();

    // TODO: Supabase 연동 후 실제 수정 구현
    return NextResponse.json({
      success: true,
      data: undefined,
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

// DELETE /api/v1/proposals/[id] - 제안서 삭제
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<null>>> {
  try {
    const { id: _id } = await params;

    // TODO: Supabase 연동 후 실제 삭제 구현
    return NextResponse.json({
      success: true,
      data: null,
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
