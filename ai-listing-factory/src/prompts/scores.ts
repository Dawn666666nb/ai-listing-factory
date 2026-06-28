// ── SellerFlow AI — Scoring Instructions ──────────────

export var SCORE_RULES = [
  "Score is 0-100. Be honest — if the copy is weak, score it low.",
  "Each suggestion must be specific, actionable, and reference the actual copy you wrote.",
  "Do NOT give every platform 90+. Spread scores realistically between 65 and 95.",
  "Suggestions should feel like a senior editor's margin notes, not generic tips.",
  "Include exactly 3 specific strengths (what the copy does well).",
  "Include exactly 3 specific weaknesses (what could be improved — be constructive).",
  "Include 1-2 conversion suggestions (concrete actions to increase conversion rate).",
];

export var SCORE_SCHEMA = "{" +
  '"amazon": { "score": 85, "suggestion": "...", "strengths": ["...", "...", "..."], "weaknesses": ["...", "...", "..."], "conversion_suggestions": ["...", "..."] },' +
  '"shopify": { "score": 80, "suggestion": "...", "strengths": ["...", "...", "..."], "weaknesses": ["...", "...", "..."], "conversion_suggestions": ["...", "..."] },' +
  '"tiktok": { "score": 78, "suggestion": "...", "strengths": ["...", "...", "..."], "weaknesses": ["...", "...", "..."], "conversion_suggestions": ["...", "..."] },' +
  '"instagram": { "score": 76, "suggestion": "...", "strengths": ["...", "...", "..."], "weaknesses": ["...", "...", "..."], "conversion_suggestions": ["...", "..."] },' +
  '"facebook": { "score": 82, "suggestion": "...", "strengths": ["...", "...", "..."], "weaknesses": ["...", "...", "..."], "conversion_suggestions": ["...", "..."] },' +
  '"seo": { "score": 90, "suggestion": "...", "strengths": ["...", "...", "..."], "weaknesses": ["...", "...", "..."], "conversion_suggestions": ["...", "..."] }' +
  "}";
