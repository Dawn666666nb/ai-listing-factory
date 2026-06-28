// ── SellerFlow AI — Marketing Brief Schema ────────────

export var BRIEF_SCHEMA = "{" +
  '"target_audience": "2-3 sentences describing the ideal customer, their demographics, and psychographics.",' +
  '"pain_points": ["3-4 specific frustrations or unmet needs this product solves."],' +
  '"selling_angles": ["3-4 compelling angles that differentiate this product."],' +
  '"marketing_strategy": "2-3 sentences on the best go-to-market approach.",' +
  '"competition_level": "One of: Low, Medium-Low, Medium, Medium-High, High.",' +
  '"competition_summary": "1 sentence market overview — who are the main competitors and what is the competitive landscape.",' +
  '"competition_key_insight": "1 sentence — the single most important strategic insight about how to compete.",' +
  '"competition_risk": "1 sentence — the biggest competitive risk or threat to address.",' +
  '"conversion_opportunities": ["2-3 specific areas where conversion can be optimized for this product."]' +
  "}";

export var BRIEF_INSTRUCTIONS = [
  "## PHASE 1 — MARKETING BRIEF (do this FIRST, before writing any copy)",
  "Analyze the product and produce a strategic marketing brief. Think like a CMO, not a copywriter.",
  "Be specific to this product — no generic advice.",
  "Use concrete language. Avoid vague claims.",
  "Keep each competition field to 1-2 sentences — be concise.",
];
