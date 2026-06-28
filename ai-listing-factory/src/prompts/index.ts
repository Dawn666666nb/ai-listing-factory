// ── SellerFlow AI — Prompt Assembler ──────────────────
// Imports every platform brief, aggregates them, and
// exports buildPrompt(). To add a platform:
//   1. Create prompts/newplatform.ts (export newProfile)
//   2. Import it here and add to PLATFORM_PROFILES
//   3. That's it — strategy assignment and formatting are automatic.

import { amazonProfile } from "./amazon";
import { shopifyProfile } from "./shopify";
import { tiktokProfile } from "./tiktok";
import { instagramProfile } from "./instagram";
import { facebookProfile } from "./facebook";
import { emailProfile } from "./email";
import { seoProfile } from "./seo";
import { hashtagsProfile } from "./hashtags";
import { CRITICAL_RULES } from "./rules";
import { SCORE_RULES, SCORE_SCHEMA } from "./scores";
import { INSIGHTS_SCHEMA } from "./insights";
import { BRIEF_SCHEMA, BRIEF_INSTRUCTIONS } from "./brief";
import type { PlatformProfile } from "./types";
import type { Strategy } from "@/lib/strategy";

// ── Platform Registry ─────────────────────────────────
// Add new platform profiles here to include them in the prompt.

export var PLATFORM_PROFILES: PlatformProfile[] = [
  amazonProfile,
  shopifyProfile,
  tiktokProfile,
  instagramProfile,
  facebookProfile,
  emailProfile,
  seoProfile,
  hashtagsProfile,
];

// ── Prompt Builder ────────────────────────────────────

/**
 * Assembles the full AI prompt with:
 * - Product context
 * - Critical rules (shared across all platforms)
 * - Per-platform briefs annotated with assigned strategies
 * - Output schema including scores and insights
 */
export function buildPrompt(
  productName: string,
  productDescription: string,
  targetMarket: string,
  assignments: Map<string, Strategy>,
  retryHint: string,
): string {
  // Build per-platform sections — each gets its strategy annotation
  var platformSections = PLATFORM_PROFILES.map(function(p) {
    var strategy = assignments.get(p.key)!;
    return [
      "### " + p.name + " (strategy: " + strategy.name + ")",
      "- Platform goal: " + p.goal,
      "- Voice: " + p.voice,
      "- Format: " + p.format,
      "- Strategy angle: " + strategy.angle,
      "- Cadence: " + strategy.cadence,
      "- Reference tone (do NOT copy, only absorb the vibe): " + strategy.example,
    ].join("\n");
  }).join("\n\n");

  // Number rules from index
  var rulesText = CRITICAL_RULES.map(function(r, i) {
    return (i + 1) + ". " + r;
  }).join("\n");

  var scoreRulesText = SCORE_RULES.map(function(r, i) {
    return "- " + r;
  }).join("\n");

  var briefInstructions = BRIEF_INSTRUCTIONS.join("\n");

  return [
    "You are a creative director at a top-tier e-commerce agency. Your team of 8 specialized copywriters — each with a distinct voice — is about to draft copy for one product across 8 platforms.",
    "",
    "## PRODUCT",
    "Name: " + productName,
    "Description: " + productDescription,
    "Target audience: " + (targetMarket || "General consumers, 25-45, design-aware but not pretentious"),
    "",
    briefInstructions,
    "",
    "## CRITICAL RULES",
    rulesText,
    "8. " + retryHint,
    "",
    "## PLATFORM BRIEFS",
    platformSections,
    "",
    "## OUTPUT FORMAT",
    "Return ONLY valid JSON. No markdown fences. No commentary. Exact schema:",
    "",
    "{",
    '  "marketing_brief": ' + BRIEF_SCHEMA + ",",
    '  "amazon_title": "...",',
    '  "shopify_description": "...",',
    '  "tiktok_script": "...",',
    '  "instagram_caption": "...",',
    '  "facebook_ad": "...",',
    '  "email_marketing": "...",',
    '  "seo_title": "...",',
    '  "hashtags": ["...", "..."],',
    '  "scores": ' + SCORE_SCHEMA + ",",
    '  "insights": ' + INSIGHTS_SCHEMA,
    "}",
    "",
    "Score rules:",
    scoreRulesText,
  ].join("\n");
}
