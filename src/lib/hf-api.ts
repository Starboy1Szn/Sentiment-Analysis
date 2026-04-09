import { HfInference } from '@huggingface/inference';
import type { AnalysisResult, EmotionScore, SentimentType } from '../types';
import { analyzeIntensity, extractAspectHighlights } from './vader-analyzer';

const SENTIMENT_MODEL = 'cardiffnlp/twitter-roberta-base-sentiment';
const EMOTION_MODEL = 'j-hartmann/emotion-english-distilroberta-base';
const IRONY_MODEL = 'cardiffnlp/twitter-roberta-base-irony';

export async function analyzeText(text: string, token?: string): Promise<AnalysisResult> {
  const hf = new HfInference(token);

  try {
    const [sentimentRes, emotionRes, ironyRes] = await Promise.all([
      hf.textClassification({ model: SENTIMENT_MODEL, inputs: text }),
      hf.textClassification({ model: EMOTION_MODEL, inputs: text }),
      hf.textClassification({ model: IRONY_MODEL, inputs: text })
    ]);

    // Parse Sentiment - cardiffnlp sentiment mapping:
    // LABEL_0 -> negative, LABEL_1 -> neutral, LABEL_2 -> positive
    const sentimentScores = sentimentRes as { label: string, score: number }[];
    const topSentiment = sentimentScores[0];
    let sentiment: SentimentType = 'neutral';
    if (topSentiment.label === 'LABEL_0' || topSentiment.label.toLowerCase() === 'negative') sentiment = 'negative';
    else if (topSentiment.label === 'LABEL_2' || topSentiment.label.toLowerCase() === 'positive') sentiment = 'positive';

    // Parse Emotions
    const emotions: EmotionScore[] = (emotionRes as { label: string, score: number }[])
      .map(e => ({ name: e.label, score: e.score }))
      .sort((a, b) => b.score - a.score);

    // Parse Irony - LABEL_1 is irony, LABEL_0 is non-irony
    const ironyScores = ironyRes as { label: string, score: number }[];
    const topIrony = ironyScores[0];
    const isSarcastic = topIrony.label === 'LABEL_1' || topIrony.label.toLowerCase() === 'irony';
    const sarcasmConfidence = topIrony.score;

    // VADER and Aspects
    const intensityScore = analyzeIntensity(text);
    const aspects = extractAspectHighlights(text);

    return {
      text,
      sentiment,
      sentimentConfidence: topSentiment.score,
      emotions,
      intensityScore,
      isSarcastic,
      sarcasmConfidence,
      aspects
    };
  } catch (error: any) {
    console.error('HF API Error:', error);
    return {
      text,
      sentiment: 'neutral',
      sentimentConfidence: 0,
      emotions: [],
      intensityScore: 0,
      isSarcastic: false,
      sarcasmConfidence: 0,
      aspects: [],
      error: error.message || 'Failed to analyze text. Rate limited?'
    };
  }
}
