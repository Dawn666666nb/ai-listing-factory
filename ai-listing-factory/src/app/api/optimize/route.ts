// ── SellerFlow AI — /api/optimize ─────────────────────
// Single-platform listing optimizer.
// Takes the original copy and returns an improved version.

import { NextRequest, NextResponse } from "next/server";
import { callDeepSeek, parseJSONResponse } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    var body = await req.json();
    var platform = String(body.platform || "");
    var original = String(body.original || "").trim();
    var productName = String(body.productName || "").trim();
    var productDescription = String(body.productDescription || "").trim();
    var targetMarket = String(body.targetMarket || "").trim();

    if (!original || !platform) {
      return NextResponse.json(
        { error: "Missing platform or original content." },
        { status: 400 },
      );
    }

    var apiKey = process.env.DEEPSEEK_API_KEY;

    // ── Mock path ─────────────────────────────
    if (!apiKey) {
      console.log("[optimize] No DEEPSEEK_API_KEY — returning mock optimized content");
      return NextResponse.json({
        optimized: "[Optimized] " + original + "\n\n— Improved for clarity, SEO, and conversion.",
      });
    }

    // ── AI path ───────────────────────────────
    var prompt = [
      "You are a senior conversion copywriter and SEO specialist.",
      "Your task: improve the following e-commerce listing for the platform " + platform + ".",
      "",
      "PRODUCT",
      "Name: " + (productName || "N/A"),
      "Description: " + (productDescription || "N/A"),
      "Target: " + (targetMarket || "General"),
      "",
      "ORIGINAL LISTING",
      original,
      "",
      "INSTRUCTIONS",
      "Improve this marketing content for higher conversion rate.",
      "Keep accuracy.",
      "Make it more persuasive.",
      "Improve SEO.",
      "Do not repeat original wording.",
      "- Keep the same format and length.",
      "- Return ONLY valid JSON: { \"optimized\": \"...\" }",
    ].join("\n");

    try {
      var raw = await callDeepSeek(prompt, 0.9, 0.95);
      var parsed = parseJSONResponse(raw) as { optimized: string };
      return NextResponse.json(parsed);
    } catch (e) {
      console.error("[optimize] AI call failed:", e);
      return NextResponse.json(
        { error: "Optimization failed. Please try again." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("[optimize] Unexpected error:", error);
    return NextResponse.json(
      { error: "Optimization failed. Please try again." },
      { status: 500 },
    );
  }
}
