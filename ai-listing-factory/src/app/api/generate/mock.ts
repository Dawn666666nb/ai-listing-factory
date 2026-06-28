// ── SellerFlow AI — Mock Data Generator ───────────────
// Used when no DEEPSEEK_API_KEY is set.
// Provides reasonable-looking placeholder content so the
// frontend can be developed and demoed without an API key.

import { shuffle } from "@/lib/strategy";
import type { Strategy } from "@/lib/strategy";

// ── Types (duplicated here to keep mock self-contained) ─

interface ScoreItem { score: number; suggestion: string; strengths: string[]; weaknesses: string[]; conversion_suggestions: string[]; }

interface Scores {
  amazon: ScoreItem; shopify: ScoreItem; tiktok: ScoreItem;
  instagram: ScoreItem; facebook: ScoreItem; seo: ScoreItem;
}

interface MarketingBrief {
  target_audience: string;
  pain_points: string[];
  selling_angles: string[];
  marketing_strategy: string;
  competition_level: string;
  competition_summary: string;
  competition_key_insight: string;
  competition_risk: string;
  conversion_opportunities: string[];
}

interface AIInsights {
  target_audience: string;
  selling_points: string[];
  marketing_strategy: string;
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

// ── Template fragments ────────────────────────────────

var MOCK_FRAGMENTS: Record<string, string[][]> = {
  amazon_title: [
    ["{name} – {adj} Design, {benefit}, Perfect for {audience}"],
    ["{name} | {adj} {category} for {audience} – {benefit}"],
    ["{name} – {benefit} & {benefit2} | {adj} {category} (350ml)"],
  ],
  shopify_description: [
    ["{scene}. {name} is {description} — {benefit}.", "Every {ritual} deserves a {adj} companion. {name} brings {benefit} to your daily routine without {pain_point}."],
    ["{audience} love {name} because it {benefit}. {description}.", "{ritual} feels different when you are holding something {adj}. That is why we made this."],
    ["We believe {belief}. So we built {name}: {description}. {benefit}, period.", "No {pain_point}. No {pain_point2}. Just {benefit} — the way {ritual} should be."],
  ],
  tiktok_script: [
    ["{hook_q}\n\nSeriously — {name} is {adj}.\n{benefit}.\n{benefit2}.\n\n{cta}"],
    ["POV: you just found the {adj} {category} on the internet\n\n{moment1}\n{moment2}\n\n{cta}"],
    ["{hook_fact}\n\nHere's why:\n1. {benefit}\n2. {benefit2}\n3. {social_proof}\n\n{cta}"],
  ],
  instagram_caption: [
    ["{scene_cap}.\n\n{name} — {benefit}.\n\n{soft_cta}"],
    ["this is your sign to {action}. {name} = {benefit}. {soft_cta}"],
    ["{ritual} just got an upgrade. {name}: {description}. {soft_cta}"],
  ],
  facebook_ad: [
    ["{pain_point}?\n\n{name} is different. {benefit}.\n\n{proof1}\n{proof2}\n{proof3}\n\n{cta}"],
    ["{number} people already made the switch. Here's what they know that you don't:\n\n{name} {benefit}. {description}.\n\n{cta}"],
    ["Stop {pain_point}. Start {benefit}.\n\n{name} was designed for people who {belief}. {social_proof}\n\n{cta}"],
  ],
  email_marketing: [
    ["Subject: {subject_line}||Preview: {preview}||Body: {email_body}"],
    ["Subject: {subject_line_alt}||Preview: {preview_alt}||Body: {email_body_alt}"],
    ["Subject: {subject_line_emoji} {subject_line}||Preview: {preview_short}||Body: {email_body_short}"],
  ],
  seo_title: [
    ["{name} – {benefit} & {benefit2} | {brand_hint}"],
    ["Buy {name} Online | {benefit} – {brand_hint}"],
    ["{name} ({adj} {category}) – {benefit}"],
  ],
};

// ── Helpers ───────────────────────────────────────────

function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, function(_: string, key: string) { return vars[key] || "{" + key + "}"; });
}

// ── Main generator ────────────────────────────────────

export function mockResponse(
  productName: string,
  productDescription: string,
  _assignments: Map<string, Strategy>,
): GenerateResponse {
  var name = productName || "Premium Product";
  var desc = productDescription || "A thoughtfully designed everyday essential";

  var vars: Record<string, string> = {
    name: name, description: desc, category: "essential",
    audience: "design lovers", ritual: "morning coffee",
    benefit: "stays hot twice as long", benefit2: "looks better with age",
    adj: "minimalist",
    scene: "6:47 AM. Steam curling. No notifications yet.",
    scene_cap: "slow mornings, warm light, one perfect mug",
    pain_point: "Tired of mugs that chip after a month",
    pain_point2: "handles that get too hot to hold",
    belief: "everyday objects should be beautiful",
    hook_q: "Want your coffee to stay hot for 2 hours without a heating pad?",
    hook_fact: "The average mug loses 40% of its heat in the first 10 minutes. Not this one.",
    cta: "Link in bio — this batch won't last.",
    soft_cta: "Save this for your next coffee break.",
    social_proof: "4.8 stars from 2,000+ happy humans",
    number: "2,000+",
    proof1: "Stays hot 2x longer than standard ceramic",
    proof2: "Microwave-safe, dishwasher-safe, life-safe",
    proof3: "Free shipping + 30-day trial",
    subject_line: "your morning coffee deserves better",
    subject_line_alt: "You are not imagining it — most mugs are terrible",
    subject_line_emoji: "☕",
    preview: "The mug that actually keeps your coffee hot. Our community is obsessed.",
    preview_alt: "2,000+ reviews. One design flaw fixed at a time.",
    preview_short: "Better mornings start here.",
    email_body: "Hi there,\n\nMost mugs are either beautiful OR functional. Rarely both. We spent 18 months fixing that — and the result is " + name + ".\n\n" + "stays hot twice as long" + ". " + "looks better with age" + ".\n\nSee why 2,000+ people made the switch →",
    email_body_alt: "We asked 500 coffee drinkers what they hate about their mugs. The answers were brutal.\n\nSo we fixed every single thing. " + name + " = " + "stays hot twice as long" + " + " + "looks better with age" + ".\n\nGrab yours →",
    email_body_short: "One mug. 18 months of design iteration. " + "stays hot twice as long" + ". Enough said.\n\nShop now →",
    moment1: "6 AM. Pour coffee. It is STILL HOT at 8 AM.",
    moment2: "Drop it. It does not break. (We tested. A lot.)",
    action: "upgrade your morning ritual",
    brand_hint: "Free Shipping",
  };

  var amazonTmpl = pick(MOCK_FRAGMENTS.amazon_title)[0];
  var shopifyTmpl = pick(MOCK_FRAGMENTS.shopify_description);
  var tiktokTmpl = pick(MOCK_FRAGMENTS.tiktok_script)[0];
  var instaTmpl = pick(MOCK_FRAGMENTS.instagram_caption)[0];
  var fbTmpl = pick(MOCK_FRAGMENTS.facebook_ad)[0];
  var emailTmpl = pick(MOCK_FRAGMENTS.email_marketing)[0];
  var seoTmpl = pick(MOCK_FRAGMENTS.seo_title)[0];

  // Parse email template (|| delimiter to avoid colon conflicts)
  var emailParts: Record<string, string> = {};
  emailTmpl.split("||").forEach(function(part) {
    var colon = part.indexOf(": ");
    if (colon > 0) {
      emailParts[part.substring(0, colon).trim().toLowerCase()] = fill(part.substring(colon + 2), vars);
    }
  });

  var mockScores: Scores = {
    amazon:  { score: pick([72,78,82,85,88,91]), suggestion: pick(["Front-load the primary keyword earlier.","Add a measurable benefit like '2x durability'.","Shorten by removing one secondary keyword."]), strengths: ["Keyword density is well-balanced for search ranking","Benefit phrasing is clear and customer-focused","Product name is prominent and readable"], weaknesses: ["Primary keyword appears too late in the title","Missing a secondary keyword that could capture long-tail traffic","Title length could be trimmed for mobile display"], conversion_suggestions: ["Add 'Free Shipping' or '30-Day Guarantee' near the product name","Use a more emotional benefit phrase like 'Transform your workspace'"] },
    shopify: { score: pick([70,76,81,84,88,92]), suggestion: pick(["Open with a stronger sensory detail.","Add one more lifestyle detail to deepen connection.","Consider a shorter second sentence for mobile."]), strengths: ["Brand voice is warm and consistent throughout","Scene-setting creates an emotional connection","Product description flows naturally without forced keywords"], weaknesses: ["Opening sentence could be more attention-grabbing","Description focuses more on features than transformation","Missing a clear differentiator from competitors"], conversion_suggestions: ["Lead with the transformation, not the feature — 'Your workspace will feel completely different'","Add a micro-testimonial inline: 'Our customers tell us...'"] },
    tiktok:  { score: pick([68,74,79,83,87,90]), suggestion: pick(["Hook could land faster — aim for under 2 seconds.","Add a pattern-interrupt sound cue reference.","Move CTA 1 line earlier for better conversion."]), strengths: ["Energy level matches the platform's native content style","CTA is direct and actionable","Script uses short, punchy sentences for good pacing"], weaknesses: ["Hook takes too long to build — risks scroll-away","Could benefit from a trending audio cue reference","Missing a 'reason to watch until the end' tease"], conversion_suggestions: ["Open with a bold statement or surprising visual claim, not a question","Add 'Wait until you see...' to increase retention through the middle"] },
    instagram:{ score: pick([71,77,82,85,89,93]), suggestion: pick(["Test with one emoji removed for a cleaner look.","Add 'Save this for later' to boost algorithm signal.","Try a more provocative first line."]), strengths: ["Caption feels genuine and on-brand for lifestyle content","Line breaks create good visual rhythm in the feed","Tone is warm and approachable — fits Instagram's culture"], weaknesses: ["First line doesn't create enough curiosity to stop the scroll","Missing a save/share CTA that would boost reach","Could use more sensory or visual language"], conversion_suggestions: ["Start with a bold, unexpected statement that makes people pause scrolling","Add '📌 Save this for your next [occasion]' as a soft CTA"] },
    facebook:{ score: pick([70,76,81,84,89,92]), suggestion: pick(["Include a specific number in paragraph 1.","Agitate the pain point for one more sentence.","Test 2 paragraphs instead of 3 for mobile."]), strengths: ["Pain point identification resonates with the target audience","Social proof element adds credibility to the offer","Clear CTA at the end gives a single action to take"], weaknesses: ["First paragraph is too generic — needs a concrete hook","Ad copy density may hurt mobile readability","Missing urgency or scarcity trigger"], conversion_suggestions: ["Open with a provocative question that makes the reader think 'Yes, that's me'","Add a limited-time element: 'Only available this week' or 'While supplies last'"] },
    seo:     { score: pick([75,80,85,88,91,94]), suggestion: pick(["Add a seasonal modifier for Q4 search volume.","Add a secondary long-tail phrase.","Strong balance — reads naturally for humans AND search."]), strengths: ["Primary keyword placement is optimal for search ranking","Title reads naturally — not keyword-stuffed","Character count fits Google's display limit perfectly"], weaknesses: ["Could include a year or seasonal modifier for trending searches","Missing a secondary long-tail keyword opportunity","No brand differentiator to stand out in SERP"], conversion_suggestions: ["Add a benefit phrase that answers 'Why click this result?'","Test including a power word like 'Premium' or 'Sustainable' for emotional appeal"] },
  };

  return {
    amazon_title: fill(amazonTmpl, vars),
    shopify_description: shopifyTmpl.map(function(s) { return fill(s, vars); }).join(" "),
    tiktok_script: fill(tiktokTmpl, vars),
    instagram_caption: fill(instaTmpl, vars),
    facebook_ad: fill(fbTmpl, vars),
    email_marketing: ["Subject: " + (emailParts["subject"] || vars.subject_line), "", "Preview: " + (emailParts["preview"] || vars.preview), "", "Body: " + (emailParts["body"] || vars.email_body)].join("\n"),
    seo_title: fill(seoTmpl, vars),
    hashtags: shuffle(["MorningRoutine","CoffeeLover","HomeEssentials","MinimalDesign","DailyRitual","WorkFromHome","SmallBizLove","QualityMatters","TrendingNow","MustHave"]).slice(0, pick([5,6,7,8])),
    scores: mockScores,
    marketing_brief: {
      target_audience: "Aged 25-45, design-conscious consumers who value both aesthetics and function. They shop online, read reviews, and are willing to pay a premium for quality that lasts. Likely urban professionals, remote workers, or home-makers who see their purchases as an extension of their identity.",
      pain_points: ["Existing products in this category feel cheap or disposable","Limited options that balance style with practical functionality","Frustration with products that look good but fail after a few months","Difficulty finding items that match a modern, minimalist aesthetic"],
      selling_angles: ["Premium craftsmanship at an accessible price point","Timeless design that fits seamlessly into any interior","Built to last — designed for daily use, not planned obsolescence","Sustainable materials appeal to eco-conscious buyers"],
      marketing_strategy: "Lead with visual storytelling on Instagram and TikTok — show the product in aspirational real-life settings. Retarget engaged viewers with Facebook ads that highlight specific pain-point solutions. Use Amazon SEO to capture high-intent search traffic, then win the buy box with a keyword-rich title and strong social proof.",
      competition_level: "Medium-High",
      competition_summary: "The category is mature with established brands dominating search and marketplace results. However, most competitors compete on price rather than design or sustainability.",
      competition_key_insight: "Differentiation through premium design, sustainable materials, and authentic brand storytelling creates a defensible niche that price-focused competitors cannot easily undercut.",
      competition_risk: "Established brands may quickly copy design elements or launch lookalike products at lower price points, diluting the differentiation advantage.",
      conversion_opportunities: ["Add social proof elements early in the customer journey — reviews, ratings, UGC","Create urgency through limited-edition releases or seasonal variants","Offer a bundle or subscription model for repeat purchases"],
    },
    insights: {
      target_audience: "Aged 25-45, design-conscious consumers who value both aesthetics and function. They shop online, read reviews, and are willing to pay a premium for quality that lasts. Likely urban professionals, remote workers, or home-makers who see their purchases as an extension of their identity.",
      selling_points: ["Premium build quality at an accessible price point","Timeless design that fits any interior style","Practical features that solve real daily frustrations","Sustainable materials with a lower environmental footprint","Trusted by a growing community of repeat buyers"],
      marketing_strategy: "Lead with visual storytelling on Instagram and TikTok — show the product in aspirational real-life settings. Retarget engaged viewers with Facebook ads that highlight specific pain-point solutions. Use Amazon SEO to capture high-intent search traffic, then win the buy box with a keyword-rich title and strong social proof.",
    },
  };
}
