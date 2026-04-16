export interface PromptSummary {
  id: number;
  title: string;
  complexity: number;
  created_at: string;
}

export interface PromptDetail extends PromptSummary {
  content: string;
  view_count: number;
}

export interface CreatePromptPayload {
  title: string;
  content: string;
  complexity: number;
}
