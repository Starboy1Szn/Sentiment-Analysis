const fs = require('fs');

function replace(file, search, replacement) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(search, replacement);
  fs.writeFileSync(file, content);
}

replace('src/components/EmotionChart.tsx', "import React from 'react';\n", "");
replace('src/components/InputSection.tsx', "import React, { useState } from 'react';", "import { useState } from 'react';");
replace('src/components/IntensityGauge.tsx', "import React from 'react';\n", "");
replace('src/components/NlpExplanation.tsx', "import React from 'react';\n", "");
replace('src/components/ResultsDashboard.tsx', "import React from 'react';\n", "");

console.log("React imports removed.");
