import { BookOpen } from 'lucide-react';

export default function NlpExplanation() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mt-12 mb-8 text-slate-700">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
        <div className="bg-indigo-100 p-2 rounded-lg">
          <BookOpen className="w-6 h-6 text-indigo-700" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">How The NLP Pipeline Works</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 leading-relaxed text-sm">
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900 text-base border-l-4 border-blue-500 pl-3">Model Architectures</h3>
          <p>
            This application uses <strong>Transformer-based models</strong>, specifically variants of RoBERTa, which have been heavily fine-tuned on millions of Twitter and social media posts.
          </p>
          <ul className="space-y-2 list-disc pl-5 text-slate-600">
            <li><strong>Sentiment:</strong> <code>twitter-roberta-base-sentiment</code> evaluates the overall polarity of the text.</li>
            <li><strong>Emotion:</strong> <code>distilroberta-base</code> breaks text down into 6 Ekman emotions plus neutral.</li>
            <li><strong>Irony/Sarcasm:</strong> Detects if the literal meaning contradicts the intended meaning.</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900 text-base border-l-4 border-emerald-500 pl-3">Lexicon & Heuristics</h3>
          <p>
            Alongside deep learning, the pipeline utilizes <strong>VADER</strong> (Valence Aware Dictionary and sEntiment Reasoner), a lexicon and rule-based sentiment analysis tool specifically attuned to microblog-like contexts (e.g., emojis, ALL CAPS, punctuation constraints).
          </p>
          <p>
            For <strong>Aspect-Based Highlights</strong>, a customized dictionary heuristic runs locally in the browser to isolate the exact adjectives driving the sentiment trajectory in real-time.
          </p>
        </div>
      </div>
    </div>
  );
}
