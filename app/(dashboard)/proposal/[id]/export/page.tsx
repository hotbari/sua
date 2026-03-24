export default function ExportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">제안서 내보내기</h2>
        <p className="text-muted-foreground">완성된 제안서를 PDF로 내보내기</p>
      </div>
      <div className="border rounded-lg p-6 text-center space-y-4">
        <p className="text-sm text-muted-foreground">제안서를 PDF 형식으로 내보냅니다</p>
        <button className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
          PDF 내보내기
        </button>
      </div>
    </div>
  );
}
