
export enum Sentiment {
  POSITIVE = 'POSITIVE',
  NEGATIVE = 'NEGATIVE',
  NEUTRAL = 'NEUTRAL',
}

export interface Keyword {
  word: string;
  sentiment: Sentiment;
  importance: number; // A score from 0 to 1 indicating keyword importance
}

export interface SentimentScores {
  positive: number; // A score from 0 to 1
  negative: number; // A score from 0 to 1
  neutral: number;  // A score from 0 to 1
}

export interface AnalysisResult {
  id: string; // to use as key for rendering lists
  originalText: string;
  overallSentiment: Sentiment;
  explanation: string;
  keywords: Keyword[];
  sentimentScores: SentimentScores;
}
