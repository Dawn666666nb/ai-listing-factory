// ── Shared types for SellerFlow AI ──────────────────

export interface ScoreItem {
  score: number; // 0–100
  suggestion: string;
  strengths: string[]; // 3 things the copy does well
  weaknesses: string[]; // 3 specific areas to improve
  conversion_suggestions: string[]; // 1-2 actionable conversion tips
}

export interface Scores {
  amazon: ScoreItem;
  shopify: ScoreItem;
  tiktok: ScoreItem;
  instagram: ScoreItem;
  facebook: ScoreItem;
  seo: ScoreItem;
}

export interface AIInsights {
  target_audience: string;
  selling_points: string[];
  marketing_strategy: string;
}

export interface MarketingBrief {
  target_audience: string;
  pain_points: string[];
  selling_angles: string[];
  marketing_strategy: string;
  competition_level: string; // "Low" | "Medium-Low" | "Medium" | "Medium-High" | "High"
  competition_summary: string; // Market overview, 1-2 sentences
  competition_key_insight: string; // Main strategic takeaway
  competition_risk: string; // What to watch out for
  conversion_opportunities: string[];
}

export interface GenerateResponse {
  amazon_title: string;
  shopify_description: string;
  tiktok_script: string;
  instagram_caption: string;
  facebook_ad: string;
  email_marketing: string;
  seo_title: string;
  hashtags: string[];
  scores: Scores;
  insights: AIInsights;
  marketing_brief: MarketingBrief;
}

export interface PlatformConfig {
  key: keyof GenerateResponse;
  label: string;
  emoji: string;
  tone: string;
  scoreKey?: keyof Scores;
}

// Only the 6 core platforms for display
export var PLATFORMS: PlatformConfig[] = [
  { key: "amazon_title", label: "Amazon", emoji: "📦", tone: "SEO title", scoreKey: "amazon" },
  { key: "shopify_description", label: "Shopify", emoji: "🛒", tone: "Brand story", scoreKey: "shopify" },
  { key: "tiktok_script", label: "TikTok", emoji: "🎬", tone: "Video script", scoreKey: "tiktok" },
  { key: "instagram_caption", label: "Instagram", emoji: "📸", tone: "Caption", scoreKey: "instagram" },
  { key: "facebook_ad", label: "Facebook", emoji: "📢", tone: "Ad copy", scoreKey: "facebook" },
  { key: "seo_title", label: "SEO", emoji: "🔍", tone: "Meta title", scoreKey: "seo" },
];

// ── Progress Steps ──────────────────────────────────

export interface ProgressStep {
  id: string;
  label: string;
  emoji: string;
}

export var PROGRESS_STEPS: ProgressStep[] = [
  { id: "analyzing", label: "Analyzing Product", emoji: "🔍" },
  { id: "audience", label: "Understanding Target Audience", emoji: "👥" },
  { id: "strategy", label: "Building Marketing Strategy", emoji: "🧠" },
  { id: "amazon", label: "Generating Amazon Listing", emoji: "📦" },
  { id: "tiktok", label: "Generating TikTok Script", emoji: "🎬" },
  { id: "review", label: "Final Review", emoji: "✨" },
  { id: "done", label: "Done", emoji: "✅" },
];

export type StepStatus = "waiting" | "active" | "done";

// ── Optimize ────────────────────────────────────────

export interface OptimizeRequest {
  platform: string;
  original: string;
  productName: string;
  productDescription: string;
  targetMarket?: string;
}

export interface OptimizeResponse {
  optimized: string;
}
