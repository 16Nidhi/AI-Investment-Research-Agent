export interface AnalysisSource {
  name: string;
  url?: string;
  publishedAt?: string;
}

export interface AnalysisResult {
  verdict: string;
  confidence: number;
  reasoning: string[];
  risks: string[];
  opportunities: string[];
  sources: AnalysisSource[];
}

export interface AnalysisPayload extends AnalysisResult {
  companyName: string;
  generatedAt: string;
}