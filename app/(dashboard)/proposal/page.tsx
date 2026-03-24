export default function ProposalPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">제안서 관리</h2>
          <p className="text-muted-foreground">공공 입찰 제안서 작성 및 관리</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
          새 제안서 작성
        </button>
      </div>

      {/* 상태별 필터 */}
      <div className="flex gap-2">
        {["전체", "작성중", "검토중", "완료", "제출"].map((status) => (
          <button
            key={status}
            className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium hover:bg-muted transition-colors"
          >
            {status}
          </button>
        ))}
      </div>

      {/* 제안서 목록 테이블 */}
      <div className="border rounded-lg">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left p-3 font-medium">프로젝트명</th>
              <th className="text-left p-3 font-medium">발주기관</th>
              <th className="text-left p-3 font-medium">상태</th>
              <th className="text-left p-3 font-medium">예상점수</th>
              <th className="text-left p-3 font-medium">마감일</th>
              <th className="text-left p-3 font-medium">작업</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className="p-8 text-center text-muted-foreground">
                등록된 제안서가 없습니다. &quot;새 제안서 작성&quot; 버튼을 클릭하여 시작하세요.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
