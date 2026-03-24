// ============================================================
// 공공 제안서 관련 타입 정의
// ============================================================

// --- 공통 타입 ---

export type ProposalStatus =
  | "draft"
  | "analyzing"
  | "writing"
  | "reviewing"
  | "completed"
  | "submitted";

export type EvaluationPriority = "high" | "medium" | "low";

export type ChapterStatus = "draft" | "completed" | "reviewed";

export type CriteriaCoverage = "full" | "partial" | "missing";

// --- 평가항목 ---

export interface EvaluationCriteria {
  id: string;
  category: string; // 대분류 (예: "기술부문", "가격부문")
  item: string; // 평가항목명
  max_score: number; // 배점
  weight: number; // 가중치 (%)
  sub_criteria: string[]; // 세부평가기준
}

// --- 필수 규격 요구사항 (레거시, EnhancedProposalRfpAnalysis의 requirements로 대체) ---

export interface MandatoryRequirement {
  category: string;
  item: string;
  spec: string;
  is_mandatory: boolean;
  notes?: string;
}

// --- 요구사항 ID 체계 (REQ-{카테고리}-{순번}) ---

export type RequirementCategory =
  | "FR" // Functional Requirement (기능 요구사항)
  | "NFR" // Non-Functional Requirement (비기능 요구사항)
  | "TR" // Technical Requirement (기술 규격)
  | "HR" // Human Resource Requirement (인력 요건)
  | "DR" // Deliverable Requirement (납품 산출물)
  | "SR" // Schedule Requirement (일정 조건)
  | "LR"; // Legal/Regulatory Requirement (법적/규정 준수)

export type RequirementPriority = "mandatory" | "recommended" | "optional";

export type NfrSubCategory =
  | "performance"
  | "security"
  | "availability"
  | "scalability"
  | "usability"
  | "maintainability"
  | "compatibility";

// --- 요구사항 ---

export interface Requirement {
  id: string; // 예: "REQ-FR-001"
  category: RequirementCategory;
  name: string; // 요구사항명
  description: string; // 상세 설명
  priority: RequirementPriority; // 필수/권장/선택
  source: string; // RFP 출처 (페이지, 섹션)
  acceptance_criteria: string; // 수용기준
  related_evaluation_ids: string[]; // 관련 평가항목 ID
  nfr_sub_category?: NfrSubCategory; // NFR인 경우 하위분류
  quantitative_criteria?: string; // 정량적 기준 (NFR)
  spec_details?: TechnicalSpec; // TR인 경우 기술 규격 상세
  hr_details?: HumanResourceSpec; // HR인 경우 인력 상세
  deliverable_details?: DeliverableSpec; // DR인 경우 납품물 상세
  schedule_details?: ScheduleSpec; // SR인 경우 일정 상세
}

// --- 기술 규격 상세 (TR) ---

export interface TechnicalSpec {
  item_type: "hardware" | "software" | "network" | "cloud";
  product_name?: string;
  version_requirement?: string;
  quantity?: number;
  specifications: string;
}

// --- 인력 요건 상세 (HR) ---

export interface HumanResourceSpec {
  role: string; // 예: "PM", "개발자", "DBA"
  grade: string; // 예: "특급기술자", "고급기술자"
  count: number;
  required_certifications?: string[];
  required_experience?: string;
  duration_months: number;
}

// --- 납품 산출물 상세 (DR) ---

export interface DeliverableSpec {
  deliverable_type: "document" | "source_code" | "data" | "system";
  format?: string; // 예: "HWP", "PDF"
  submission_timing: string; // 예: "착수 시", "중간점검", "종료 시"
}

// --- 일정 조건 상세 (SR) ---

export interface ScheduleSpec {
  milestone_name: string;
  target_date?: string;
  duration_description: string;
  dependencies?: string[];
}

// --- 추적성 매트릭스 항목 ---

export interface TraceabilityItem {
  requirement_id: string;
  requirement_name: string;
  evaluation_id: string;
  evaluation_name: string;
  evaluation_score: number;
  proposal_chapter?: string; // 매핑된 제안서 챕터
  coverage_status?: CriteriaCoverage; // 충족 상태 (검토 시 채움)
}

// --- 요구사항 요약 ---

export interface RequirementSummary {
  total: number;
  mandatory: number;
  recommended: number;
}

// --- 확장된 RFP 분석 결과 (요구사항 도출 포함) ---

export interface EnhancedProposalRfpAnalysis extends ProposalRfpAnalysis {
  requirements: Requirement[];
  traceability_matrix: TraceabilityItem[];
  requirement_summary: Record<RequirementCategory, RequirementSummary>;
}

// --- 전략 포인트 ---

export interface StrategyPoint {
  criteria_id: string;
  priority: EvaluationPriority;
  strategy: string;
  differentiation_opportunity: string;
}

// --- RFP 분석 결과 ---

export interface ProposalRfpAnalysis {
  id: string;
  rfp_id: string;
  project_name: string;
  ordering_organization: string; // 발주기관
  budget_amount: number; // 사업예산
  deadline: string; // 제안서 제출 마감
  contract_period: string; // 계약기간
  evaluation_criteria: EvaluationCriteria[];
  mandatory_requirements: MandatoryRequirement[];
  qualification_requirements: string[]; // 참가자격
  strategy_points: StrategyPoint[];
  analyzed_at: string;
}

// --- 제안서 다이어그램 ---

export interface ProposalDiagram {
  id: string;
  type: "mermaid" | "table" | "image_placeholder";
  title: string;
  content: string;
}

// --- 제안서 챕터 ---

export interface ProposalChapter {
  id: string;
  order: number;
  title: string;
  criteria_id: string; // 매핑된 평가항목
  content: string; // 마크다운 본문
  diagrams: ProposalDiagram[];
  status: ChapterStatus;
}

// --- 가격 제안서 항목 ---

export interface PriceProposalItem {
  id: string;
  category: string;
  item_name: string;
  specification: string;
  quantity: number;
  unit_price: number;
  amount: number;
  price_basis: string; // 단가근거
  part_id?: string; // 기존 Part 연결 (있는 경우)
}

// --- 가격 제안서 ---

export interface PriceProposal {
  id: string;
  proposal_id: string;
  direct_cost: number; // 직접비
  indirect_cost: number; // 간접비
  profit: number; // 이윤
  vat: number; // 부가세
  total_amount: number; // 총액
  items: PriceProposalItem[];
}

// --- 평가항목별 검토 ---

export interface CriteriaReview {
  criteria_id: string;
  criteria_name: string;
  max_score: number;
  estimated_score: number;
  coverage: CriteriaCoverage;
  feedback: string;
}

// --- 제안서 검토 결과 ---

export interface ProposalReview {
  id: string;
  proposal_id: string;
  overall_score: number; // 예상 총점
  criteria_reviews: CriteriaReview[];
  missing_items: string[];
  improvement_suggestions: string[];
  format_compliance: boolean;
  reviewed_at: string;
}

// --- 전체 제안서 (통합) ---

export interface Proposal {
  id: string;
  tenant_id: string;
  rfp_id: string;
  project_name: string;
  status: ProposalStatus;
  rfp_analysis?: ProposalRfpAnalysis;
  chapters: ProposalChapter[];
  price_proposal?: PriceProposal;
  review?: ProposalReview;
  created_at: string;
  updated_at: string;
}

// --- 폼 입력 타입 ---

export interface ProposalFormData {
  rfp_id: string;
  project_name: string;
}

export interface ProposalChapterFormData {
  title: string;
  criteria_id: string;
  content: string;
}

// --- 필터 타입 ---

export interface ProposalFilterParams {
  page?: number;
  limit?: number;
  status?: ProposalStatus;
  search?: string;
}
