// @ts-ignore
import { SentimentIntensityAnalyzer } from 'vader-sentiment';
import type { AspectHighlight } from '../types';

export function analyzeIntensity(text: string): number {
  const scores = SentimentIntensityAnalyzer.polarity_scores(text);
  return scores.compound; // scale of -1 (most extreme negative) to +1 (most extreme positive)
}

// Basic proxy for Aspect-Based Sentiment Analysis
// Real ABSA is complex, so we'll use a dictionary approach to highlight sentiment-bearing words inline.
const posWords = ['great', 'good', 'excellent', 'amazing', 'love', 'best', 'awesome', 'happy', 'beautiful', 'perfect', 'fantastic'];
const negWords = ['terrible', 'bad', 'awful', 'hate', 'worst', 'sad', 'ugly', 'angry', 'slow', 'poor', 'disappointing'];

export function extractAspectHighlights(text: string): AspectHighlight[] {
  const highlights: AspectHighlight[] = [];
  const lowerText = text.toLowerCase();
  
  posWords.forEach(word => {
    let index = lowerText.indexOf(word);
    while (index !== -1) {
      // Very basic word boundary check
      const before = index === 0 ? ' ' : lowerText[index - 1];
      const after = index + word.length === lowerText.length ? ' ' : lowerText[index + word.length];
      
      if (!before.match(/[a-z]/) && !after.match(/[a-z]/)) {
        highlights.push({ 
          text: text.substring(index, index + word.length), 
          sentiment: 'positive', 
          startIndex: index, 
          endIndex: index + word.length
        });
      }
      index = lowerText.indexOf(word, index + 1);
    }
  });

  negWords.forEach(word => {
    let index = lowerText.indexOf(word);
    while (index !== -1) {
      const before = index === 0 ? ' ' : lowerText[index - 1];
      const after = index + word.length === lowerText.length ? ' ' : lowerText[index + word.length];
      
      if (!before.match(/[a-z]/) && !after.match(/[a-z]/)) {
        highlights.push({ 
          text: text.substring(index, index + word.length), 
          sentiment: 'negative', 
          startIndex: index, 
          endIndex: index + word.length
        });
      }
      index = lowerText.indexOf(word, index + 1);
    }
  });

  return highlights.sort((a, b) => a.startIndex - b.startIndex);
}
