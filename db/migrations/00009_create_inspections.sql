-- 00009_create_inspections.sql
-- 소재 검수 결과 테이블 (파일별 × 항목별)

CREATE TABLE inspection_results (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  material_file_id UUID NOT NULL REFERENCES material_files(id) ON DELETE CASCADE,
  item             VARCHAR(50) NOT NULL,   -- resolution, codec, fps, duration, file_size
  status           inspection_item_status NOT NULL DEFAULT 'pending',
  expected_value   VARCHAR(200),
  actual_value     VARCHAR(200),
  reason           TEXT,
  inspected_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 파일+항목 복합 유니크
ALTER TABLE inspection_results
  ADD CONSTRAINT uq_inspection_file_item UNIQUE (material_file_id, item);
