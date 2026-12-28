export type Language = "english" | "hindi" | "hinglish";

export interface AnalysisResponse {
  document_type: string;
  bottom_line: string;
  action_items: string[];
  watch_out_for: string[];
  language: Language;
  disclaimer: string;
}

export interface HealthResponse {
  status: string;
  model: string;
}
