// ── SellerFlow AI — Strategy Library ──────────────────
// Central registry of all marketing strategies.
// To add a strategy: push a new entry to STRATEGIES.
// The shuffle algorithm auto-assigns it on next generate.

export interface Strategy {
  name: string;
  /** How this strategy persuades the reader */
  angle: string;
  /** Sentence rhythm and pacing guide */
  cadence: string;
  /** One-shot tone reference — absorb the vibe, do NOT copy */
  example: string;
}

export const STRATEGIES: Strategy[] = [
  {
    name: "Storytelling",
    angle: "Lead with a micro-narrative. Open with a relatable moment, build tension around a small frustration, then reveal the product as the resolution.",
    cadence: "Varied. Start short and punchy, then slow into descriptive detail, end with a crisp one-liner.",
    example: '"It started with a wobbly desk and a spilled coffee. Three mugs later, we designed one that stays put — no matter how intense the deadline gets."',
  },
  {
    name: "Emotional",
    angle: "Tap into a deep feeling: comfort, belonging, nostalgia, or aspiration. Make the reader feel something before they think anything.",
    cadence: "Warm and flowing. Use sensory words (texture, light, sound). Sentences breathe — no rush.",
    example: '"There is something about holding a warm mug on a cold morning that feels like home. This is that feeling, in ceramic form."',
  },
  {
    name: "Problem-Solution",
    angle: "State a specific, recognizable pain point. Agitate it briefly. Then position the product as the clean, obvious fix.",
    cadence: "Direct and logical. Short declarative sentences. Bullet-like rhythm even in prose.",
    example: '"Most mugs stain. They chip. They look tired after three months. We fixed all three problems — and made it beautiful while we were at it."',
  },
  {
    name: "Curiosity",
    angle: "Open with a question, a surprising fact, or an unexplained benefit. Withhold just enough information to create a knowledge gap the reader needs to close.",
    cadence: "Playful, with strategic pauses. Use em-dashes and fragments. End paragraphs mid-thought occasionally.",
    example: '"What if your morning coffee stayed hot 40 minutes longer — without a single battery or heating element? The secret is in the ceramic itself."',
  },
  {
    name: "FOMO",
    angle: "Create urgency through scarcity, social momentum, or time pressure. Make not buying feel like missing out on something everyone else already knows about.",
    cadence: "Fast. Run-on energy. Stack clauses. Em dashes everywhere.",
    example: '"This batch sold out in 6 days last time — and the waitlist hit 2,000 before we even restocked. You know what to do."',
  },
  {
    name: "Social Proof",
    angle: "Lead with what others say or do. Reviews, ratings, community size, expert endorsements. Let the crowd do the persuading.",
    cadence: "Confident and factual. Numbers upfront. Quotes woven in naturally, not pasted.",
    example: '"4,200+ five-star reviews can\'t be wrong. Baristas, designers, and busy parents all landed on the same mug — here\'s why."',
  },
  {
    name: "Luxury",
    angle: "Focus on exclusivity, craftsmanship, and rarity. Use elevated vocabulary. Never mention price — only value. Sell the feeling of owning something few can have.",
    cadence: "Slow and deliberate. Longer, elegant sentences. Periods land heavy.",
    example: '"Each mug is slip-cast by hand in a family kiln that has been firing since 1923. There is no assembly line. There is no rush."',
  },
  {
    name: "Minimalism",
    angle: "Say more with less. Every word must earn its place. No superlatives. No exclamation marks. Let the product\'s simplicity speak.",
    cadence: "Sparse. One-sentence paragraphs. White space is part of the copy.",
    example: '"A mug. 350 milliliters. Matte white. That\'s it. That\'s the point."',
  },
  {
    name: "Lifestyle",
    angle: "Paint a picture of the life the customer wants. Show the product in context — the morning ritual, the workspace, the evening unwind. Sell the scene, not the SKU.",
    cadence: "Visual and immersive. Present tense. Cinematic detail.",
    example: '"6:47 AM. Low light. Steam curling over the rim. A quiet moment before the world wakes up. This is the part of the day that belongs to you."',
  },
  {
    name: "Comparison",
    angle: "Frame the product against the status quo or a nameless competitor. Use contrast to make the product\'s advantages obvious without sounding defensive.",
    cadence: "Structured. Set up → knock down. Use parallel sentence structures for the contrast.",
    example: '"The average mug is heavy, fragile, and forgettable. This one weighs 40% less, survives drops that would shatter ceramic, and actually looks good on your shelf."',
  },
];

// ── Fisher-Yates shuffle ──────────────────────────────

export function shuffle<T>(arr: T[]): T[] {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

// ── Assigns one unique strategy per platform ──────────
// Guarantees no two platforms get the same strategy
// when platform count ≤ strategy count.

import { PLATFORM_PROFILES } from "@/prompts";

export function assignStrategies(): Map<string, Strategy> {
  var shuffled = shuffle(STRATEGIES);
  var map = new Map<string, Strategy>();
  PLATFORM_PROFILES.forEach(function(p, i) {
    map.set(p.key, shuffled[i % shuffled.length]);
  });
  return map;
}
