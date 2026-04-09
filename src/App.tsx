import React, { useState } from 'react';
import { Settings, BarChart2 } from 'lucide-react';
import type { AnalysisResult } from './types';
import { analyzeText } from './lib/hf-api';
import InputSection from './components/InputSection';
import ResultsDashboard from './components/ResultsDashboard';
import NlpExplanation from './components/NlpExplanation';

function App() {
  const [token, setToken] = useState(import.meta.env.VITE_HF_TOKEN || localStorage.getItem('hf_token') || '');
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const handleAnalyze = async (text: string) => {
     setIsLoading(true);
     setResults(null);
     const res = await analyzeText(text, token);
     setResults(res);
     setIsLoading(false);
  };

  const handleTokenSave = (e: React.ChangeEvent<HTMLInputElement>) => {
    setToken(e.target.value);
    localStorage.setItem('hf_token', e.target.value);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900">
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-xl shadow-inner">
            <BarChart2 className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700 leading-tight tracking-tight">
              Social Sentiment AI
            </h1>
            <p className="text-[0.65rem] uppercase tracking-wider text-slate-400 font-bold mt-0.5">Analytics Dashboard</p>
          </div>
        </div>
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className={`p-2.5 rounded-xl transition-all duration-300 shadow-sm border ${showSettings ? 'border-indigo-200 bg-indigo-50 text-indigo-700 rotate-90' : 'border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </nav>

      {showSettings && (
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-4 flex flex-col md:flex-row items-center gap-4 justify-center shadow-inner text-white animate-in slide-in-from-top-2">
           <label className="font-medium text-sm text-slate-300">Hugging Face Token:</label>
           <input 
              type="password" 
              value={token}
              onChange={handleTokenSave}
              className="px-4 py-2 border border-slate-700 bg-slate-800 rounded-lg shadow-inner focus:ring-2 focus:ring-blue-500 outline-none w-full max-w-sm text-sm transition-shadow placeholder:text-slate-500 text-white"
              placeholder="hf_..."
           />
           <span className="text-[10px] uppercase font-bold text-amber-200 bg-amber-900/50 border border-amber-800 px-2 py-1 rounded">Required for API reliability</span>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <InputSection onAnalyze={handleAnalyze} isLoading={isLoading} />
        
        {results && <ResultsDashboard result={results} />}
        
        <NlpExplanation />
      </main>
    </div>
  );
}

export default App;
