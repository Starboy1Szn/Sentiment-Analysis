
interface Props {
  score: number; // -1 to 1
}

export default function IntensityGauge({ score }: Props) {
  // Map -1..1 to 0..100%
  const percentage = Math.max(0, Math.min(100, ((score + 1) / 2) * 100));
  
  let label = 'Neutral';
  if (score > 0.5) label = 'Very Positive';
  else if (score > 0.1) label = 'Positive';
  else if (score < -0.5) label = 'Very Negative';
  else if (score < -0.1) label = 'Negative';

  return (
    <div className="w-full">
      <div className="h-4 w-full bg-gradient-to-r from-red-500 via-slate-300 to-emerald-500 rounded-full relative overflow-hidden shadow-inner">
         <div 
           className="absolute top-0 bottom-0 w-1 bg-slate-900 shadow-md transition-all duration-1000 ease-out"
           style={{ left: `${percentage}%`, transform: 'translateX(-50%)' }}
         ></div>
      </div>
      <div className="flex justify-between items-center mt-2 text-xs text-slate-500 font-medium">
        <span>Extremely Negative (-1.0)</span>
        <span className="text-slate-700 font-bold px-2 py-1 bg-slate-100 rounded-md shadow-sm border border-slate-200">
           {label}
        </span>
        <span>Extremely Positive (+1.0)</span>
      </div>
    </div>
  );
}
