import { useState } from 'react';
import { Send, MessageSquareText } from 'lucide-react';

const SAMPLES = [
  { label: 'Positive', text: "Just got the new camera and I am absolutely in love with it! The quality is amazing and perfect for vlogging. Best purchase ever! 😍📸" },
  { label: 'Negative', text: "Terrible customer service. Waited 2 hours on the phone and they still couldn't fix my issue. So frustrating and disappointing." },
  { label: 'Neutral', text: "The event starts at 8 PM at the downtown convention center. Parking will be available in the north deck." },
  { label: 'Sarcastic', text: "Oh great, another delay on my morning train. Just what I needed to start my wonderful Monday! 🙄" }
];

interface Props {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export default function InputSection({ onAnalyze, isLoading }: Props) {
  const [text, setText] = useState('');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
         <h2 className="text-lg font-semibold flex items-center gap-2">
           <MessageSquareText className="w-5 h-5 text-blue-500" />
           Analyze Post
         </h2>
         <div className="flex flex-wrap gap-2">
           {SAMPLES.map(s => (
             <button 
               key={s.label}
               onClick={() => setText(s.text)}
               className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full font-medium transition-colors"
             >
               {s.label}
             </button>
           ))}
         </div>
      </div>
      
      <textarea
        className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-all placeholder:text-slate-400"
        placeholder="Paste a tweet or social media post here..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => onAnalyze(text)}
          disabled={!text.trim() || isLoading}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-sm transition-all active:scale-[0.98]"
        >
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          {isLoading ? 'Running Models...' : 'Analyze Text'}
        </button>
      </div>
    </div>
  );
}
