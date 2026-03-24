import { NextRequest, NextResponse } from "next/server";
import type { ApiResponse } from "@/lib/types";

interface ExportResult {
  file_url: string;
  file_name: string;
  exported_at: string;
}

// POST /api/v1/proposals/[id]/export - 제안서 PDF 내보내기
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<ExportResult>>> {
  try {
    const { id: _id } = await params;

    // TODO: PDF 생성 및 Storage 업로드 구현
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "NOT_IMPLEMENTED",
          message: "PDF 내보내기 기능은 아직 구현되지 않았습니다",
        },
      },
      { status: 501 }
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
