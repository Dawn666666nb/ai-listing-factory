// ── SellerFlow AI — /api/generate ─────────────────────
// Thin handler: validates input, orchestrates AI call,
// returns result. All heavy logic lives in lib/ and prompts/.

import { NextRequest, NextResponse } from "next/server";
import { buildPrompt } from "@/prompts";
import { assignStrategies } from "@/lib/strategy";
import { hashInput, isDuplicate, MAX_RETRIES } from "@/lib/dedup";
import { callDeepSeek, parseJSONResponse } from "@/lib/ai";
import { mockResponse } from "./mock";
import type { GenerateResponse } from "./mock";

export async function POST(req: NextRequest) {
  try {
    // ── Parse & validate input ────────────────
    var body = await req.json();
    var productName = String(body.productName || "").trim();
    var productDescription = String(body.productDescription || "").trim();
    var targetMarket = String(body.targetMarket || "").trim();

    if (!productName && !productDescription) {
      return NextResponse.json(
        { error: "Please provide at least productName or productDescription." },
        { status: 400 },
      );
    }

    var isRegenerate = body.regenerate === true;
    var inputHash = hashInput(productName, productDescription, targetMarket);
    var apiKey = process.env.DEEPSEEK_API_KEY;

    // ── No API key → mock ─────────────────────
    if (!apiKey) {
      console.log("[generate] No DEEPSEEK_API_KEY — returning mock data" + (isRegenerate ? " (regenerate)" : ""));

      var mockResult: GenerateResponse;
      var mockAttempts = 0;
      var usedAssignments = null;
      do {
        usedAssignments = assignStrategies();
        mockResult = mockResponse(productName, productDescription, usedAssignments);
        mockAttempts++;
      } while (!isRegenerate && isDuplicate(inputHash, JSON.stringify(mockResult)) && mockAttempts < MAX_RETRIES);

      logStrategies(isRegenerate ? "Mock Regenerate" : "Mock", usedAssignments!);
      return NextResponse.json(mockResult);
    }

    // ── AI path ───────────────────────────────
    var result: GenerateResponse;
    var attempts = 0;

    // Regenerate: different retry hint, higher temperature, top_p, skip dedup
    var retryBase = isRegenerate
      ? "Generate a completely different marketing style from previous generations."
      : "This is the first attempt. Be creative and original.";
    var temperature = isRegenerate ? 0.9 : 0.85;
    var topP = isRegenerate ? 0.95 : undefined;

    do {
      var assignments = assignStrategies();
      logStrategies((isRegenerate ? "Regenerate " : "Attempt ") + (attempts + 1), assignments);

      var retryHint = attempts > 0 && !isRegenerate
        ? "THIS IS A RETRY. Your previous output was too similar to the last generation for this product. You MUST produce completely different copy — different sentence structures, different openers, different emotional angle. Vary EVERYTHING."
        : retryBase;

      var prompt = buildPrompt(productName, productDescription, targetMarket, assignments, retryHint);

      try {
        var raw = await callDeepSeek(prompt, temperature, topP);
        result = parseJSONResponse(raw) as unknown as GenerateResponse;
      } catch (e) {
        console.error("[generate] AI call or parse failed, falling back to mock:", e);
        return NextResponse.json(
          mockResponse(productName, productDescription, assignStrategies()),
        );
      }

      attempts++;
    } while (!isRegenerate && isDuplicate(inputHash, JSON.stringify(result)) && attempts < MAX_RETRIES);

    if (!isRegenerate && attempts >= MAX_RETRIES && isDuplicate(inputHash, JSON.stringify(result))) {
      console.log("[generate] Max retries reached, returning last result");
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("[generate] Unexpected error:", error);
    return NextResponse.json(
      { error: "Generation failed. Please try again." },
      { status: 500 },
    );
  }
}

// ── Logging helper ────────────────────────────────────

function logStrategies(label: string, assignments: Map<string, import("@/lib/strategy").Strategy>) {
  var parts: string[] = [];
  assignments.forEach(function(strategy, key) {
    parts.push(key + ": " + strategy.name);
  });
  console.log("[generate] " + label + " strategies: " + parts.join(" | "));
}
