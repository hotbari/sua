export default function ProposalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">제안서 상세</h2>
        <p className="text-muted-foreground">제안서 편집 및 진행 상태 관리</p>
      </div>

      {/* 진행률 표시 */}
      <div className="border rounded-lg p-4">
        <div className="flex items-center gap-4">
          {["RFP 분석", "기술 제안서", "가격 제안서", "검토"].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-medium">
                {i + 1}
              </div>
              <span className="text-sm">{step}</span>
              {i < 3 && <div className="w-8 h-px bg-border" />}
            </div>
          ))}
        </div>
      </div>

      {/* 3열 레이아웃 */}
      <div className="grid grid-cols-12 gap-6">
        {/* 좌측: 목차 네비게이션 */}
        <div className="col-span-3 border rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-sm">목차</h3>
          <p className="text-xs text-muted-foreground">RFP 분석 후 목차가 생성됩니다</p>
        </div>

        {/* 중앙: 에디터 */}
        <div className="col-span-6 border rounded-lg p-6">
          <p className="text-sm text-muted-foreground">제안서 에디터 영역 — 챕터별 마크다운 편집</p>
        </div>

        {/* 우측: 평가항목 패널 */}
        <div className="col-span-3 border rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-sm">평가항목</h3>
          <p className="text-xs text-muted-foreground">현재 챕터에 매핑된 평가항목 및 예상 점수</p>
        </div>
      </div>
    </div>
  );
}
