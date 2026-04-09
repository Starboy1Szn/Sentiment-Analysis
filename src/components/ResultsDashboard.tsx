import type { AnalysisResult } from '../types';
import EmotionChart from './EmotionChart';
import IntensityGauge from './IntensityGauge';
import { AlertTriangle, AlertCircle, Quote } from 'lucide-react';

interface Props {
  result: AnalysisResult;
}

export default function ResultsDashboard({ result }: Props) {
  if (result.error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl flex items-start gap-4">
        <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-lg">Analysis Failed</h3>
          <p className="mt-1">{result.error}</p>
        </div>
      </div>
    );
  }

  const sentimentColors = {
    positive: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    negative: 'bg-rose-100 text-rose-800 border-rose-200',
    neutral: 'bg-slate-100 text-slate-800 border-slate-200'
  };

  // Basic inline highlighter for aspects
  const renderHighlightedText = () => {
    let lastIndex = 0;
    const nodes = [];
    result.aspects.forEach((aspect, i) => {
      // Add unhighlighted text before the aspect
      if (aspect.startIndex > lastIndex) {
        nodes.push(<span key={`text-${i}`}>{result.text.substring(lastIndex, aspect.startIndex)}</span>);
      }
      // Add the highlighted aspect
      nodes.push(
        <span 
          key={`aspect-${i}`} 
          className={`font-semibold px-1 rounded-sm mx-0.5 ${
            aspect.sentiment === 'positive' ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
          }`}
          title={`${aspect.sentiment} indicator`}
        >
          {aspect.text}
        </span>
      );
      lastIndex = aspect.endIndex;
    });
    // Add remaining text
    if (lastIndex < result.text.length) {
      nodes.push(<span key="text-end">{result.text.substring(lastIndex)}</span>);
    }
    return nodes.length > 0 ? nodes : <span>{result.text}</span>;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Overview Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-6">
        <div>
          <h3 className="text-slate-500 font-medium text-sm mb-1 uppercase tracking-wider">Primary Sentiment</h3>
          <div className="flex items-center gap-3 mt-2">
            <span className={`px-4 py-1.5 rounded-full capitalize font-bold text-lg border ${sentimentColors[result.sentiment]}`}>
              {result.sentiment}
            </span>
            <span className="text-slate-400 font-medium bg-slate-50 px-3 py-1 rounded-full text-sm">
              {Math.round(result.sentimentConfidence * 100)}% Confidence
            </span>
          </div>
        </div>

        {result.isSarcastic && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3 text-amber-800">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p className="font-medium text-sm">
              <strong>Sarcasm Detected</strong> ({(result.sarcasmConfidence * 100).toFixed(1)}%). 
              The stated sentiment might be completely ironic!
            </p>
          </div>
        )}

        <div className="flex-1 bg-slate-50 rounded-xl p-4 border border-slate-100 flex gap-3 text-slate-700">
          <Quote className="w-6 h-6 shrink-0 text-slate-300 transform rotate-180" />
          <div className="text-sm leading-relaxed italic">
            {renderHighlightedText()}
          </div>
        </div>
      </div>

      {/* Gauges and Charts */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-8">
        <div>
           <div className="flex justify-between items-end mb-2">
             <h3 className="text-slate-700 font-semibold">Sentiment Intensity</h3>
             <span className="text-xs font-mono text-slate-400">VADER Score: {result.intensityScore.toFixed(3)}</span>
           </div>
           <IntensityGauge score={result.intensityScore} />
        </div>

        <div>
           <h3 className="text-slate-700 font-semibold mb-4">Emotional Tone</h3>
           <EmotionChart emotions={result.emotions} />
        </div>
      </div>
    </div>
  );
}
