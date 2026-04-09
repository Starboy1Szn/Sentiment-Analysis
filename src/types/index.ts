export type SentimentType = 'positive' | 'negative' | 'neutral';

export interface EmotionScore {
  name: string;
  score: number;
}

export interface AspectHighlight {
  text: string;
  sentiment: 'positive' | 'negative';
  startIndex: number;
  endIndex: number;
}

export interface AnalysisResult {
  text: string;
  sentiment: SentimentType;
  sentimentConfidence: number;
  emotions: EmotionScore[];
  intensityScore: number;
  isSarcastic: boolean;
  sarcasmConfidence: number;
  aspects: AspectHighlight[];
  error?: string;
}
