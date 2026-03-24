import { z } from "zod";

// --- 제안서 생성 스키마 ---

export const proposalCreateSchema = z.object({
  rfp_id: z.string().min(1, "RFP를 선택하세요"),
  project_name: z.string().min(1, "프로젝트명을 입력하세요"),
});

// --- 제안서 챕터 스키마 ---

export const proposalChapterSchema = z.object({
  title: z.string().min(1, "챕터 제목을 입력하세요"),
  criteria_id: z.string().min(1, "평가항목을 선택하세요"),
  content: z.string().min(1, "내용을 입력하세요"),
});

// --- 평가항목 스키마 ---

export const evaluationCriteriaSchema = z.object({
  id: z.string().min(1),
  category: z.string().min(1, "대분류를 입력하세요"),
  item: z.string().min(1, "평가항목명을 입력하세요"),
  max_score: z.number().min(0, "배점은 0 이상이어야 합니다"),
  weight: z.number().min(0).max(100, "가중치는 0~100 사이여야 합니다"),
  sub_criteria: z.array(z.string()),
});

// --- 가격 제안서 항목 스키마 ---

export const priceProposalItemSchema = z.object({
  category: z.string().min(1, "분류를 입력하세요"),
  item_name: z.string().min(1, "항목명을 입력하세요"),
  specification: z.string().min(1, "규격을 입력하세요"),
  quantity: z.number().min(1, "수량은 1 이상이어야 합니다"),
  unit_price: z.number().min(0, "단가는 0 이상이어야 합니다"),
  price_basis: z.string().min(1, "단가근거를 입력하세요"),
  part_id: z.string().optional(),
});

// --- 가격 제안서 스키마 ---

export const priceProposalSchema = z.object({
  direct_cost: z.number().min(0, "직접비는 0 이상이어야 합니다"),
  indirect_cost: z.number().min(0, "간접비는 0 이상이어야 합니다"),
  profit: z.number().min(0, "이윤은 0 이상이어야 합니다"),
  vat: z.number().min(0, "부가세는 0 이상이어야 합니다"),
  items: z.array(priceProposalItemSchema).min(1, "항목을 1개 이상 추가하세요"),
});

// --- 타입 추출 ---

export type ProposalCreateValues = z.infer<typeof proposalCreateSchema>;
export type ProposalChapterValues = z.infer<typeof proposalChapterSchema>;
export type EvaluationCriteriaValues = z.infer<typeof evaluationCriteriaSchema>;
export type PriceProposalItemValues = z.infer<typeof priceProposalItemSchema>;
export type PriceProposalValues = z.infer<typeof priceProposalSchema>;
