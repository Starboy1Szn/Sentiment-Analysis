import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { EmotionScore } from '../types';

interface Props {
  emotions: EmotionScore[];
}

const COLORS: Record<string, string> = {
  joy: '#10b981', // emerald-500
  anger: '#ef4444', // red-500
  fear: '#8b5cf6', // violet-500
  sadness: '#3b82f6', // blue-500
  surprise: '#f59e0b', // amber-500
  disgust: '#84cc16', // lime-500
  neutral: '#94a3b8', // slate-400
};

export default function EmotionChart({ emotions }: Props) {
  // Take top 5 emotions for clearer chart
  const data = emotions.slice(0, 5).map(e => ({
    name: e.name.charAt(0).toUpperCase() + e.name.slice(1),
    score: Math.round(e.score * 100),
    color: COLORS[e.name.toLowerCase()] || '#cbd5e1'
  }));

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 13 }} />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            formatter={(value: any) => [`${value}%`, 'Confidence']}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24} animationDuration={1000}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
