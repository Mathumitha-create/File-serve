export interface Issue {
  issue_id: string; record_id: string; type: string; field: string; original_value: unknown;
  reason: string; handling: string; calculation_effect: string; resolution_status: string;
}
export interface Filing {
  record_id: string; source_index: number; original: unknown;
  normalized: { id: string; form: string; filed: string | null; financial_year: string | null; revenue_inr: string | null; profit_inr: string | null } | null;
  validation_status: string; financial_eligible: boolean; issues: Issue[]; financial_selection?: string; duplicate_of?: string;
}
export interface FinancialYear {
  financial_year: string; revenue_inr: string | null; profit_inr: string | null; profit_margin_pct: string | null;
  revenue_growth_pct: string | null; source_record_id: string | null; status: string; comparison_caveat?: string;
}
export interface TimelineYear {
  year: string; events: { record_id: string; filing_id: string; form: string; filed: string; financial_year: string | null; description: string; has_issues: boolean; financial_selection?: string }[];
}
export interface Story {
  company: { name: string | null; disclosure: string | null; incorporation_date: string | null; incorporation_source: string | null; cin: string | null; status: string | null; category: string | null; directors_from_records: string[]; directors_caveat: string; latest_financial_year: string | null; total_original_filings: number };
  summary: { title: string; text: string; record_ids: string[] }[];
  timeline: TimelineYear[];
  insights: { title: string; text: string; value_inr: string | null; period: string; tone: string; record_ids: string[] }[];
  financials: { currency: string; years: FinancialYear[]; latest: FinancialYear | null; highest_revenue: FinancialYear | null };
  data_quality: { statistics: Record<string, number>; definitions: Record<string, string>; issues: Issue[]; dataset_issues: { type: string; reason: string; handling: string; resolution_status: string; periods?: string[] }[]; source_sha256: string | null };
  featured_filings: Filing[]; filters: { financial_years: string[]; categories: string[] };
}
export type OpenSource = (id: string) => void;
