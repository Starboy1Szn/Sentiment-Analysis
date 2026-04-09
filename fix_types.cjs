const fs = require('fs');

function replace(file, search, replacement) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(search, replacement);
  fs.writeFileSync(file, content);
}

replace('src/App.tsx', "import { AnalysisResult } from './types';", "import type { AnalysisResult } from './types';");
replace('src/components/EmotionChart.tsx', "import { EmotionScore } from '../types';", "import type { EmotionScore } from '../types';");
replace('src/components/EmotionChart.tsx', "formatter={(value: number)", "formatter={(value: any)");
replace('src/components/ResultsDashboard.tsx', "import { AnalysisResult } from '../types';", "import type { AnalysisResult } from '../types';");
replace('src/lib/hf-api.ts', "import { AnalysisResult, EmotionScore, SentimentType } from '../types';", "import type { AnalysisResult, EmotionScore, SentimentType } from '../types';");
replace('src/lib/vader-analyzer.ts', "import { AspectHighlight } from '../types';", "import type { AspectHighlight } from '../types';");
replace('src/lib/vader-analyzer.ts', "import { SentimentIntensityAnalyzer } from 'vader-sentiment';", "// @ts-ignore\nimport { SentimentIntensityAnalyzer } from 'vader-sentiment';");

console.log("Types fixed.");
