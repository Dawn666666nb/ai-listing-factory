"use client";

// ── SellerFlow AI — Home Page ─────────────────────────
// Never expose raw technical errors to users.
// All errors pass through friendlyError() before setState.

import { useState, useCallback, useRef } from "react";
import type { GenerateResponse, StepStatus, ScoreItem } from "@/types";
import { PROGRESS_STEPS } from "@/types";
import HeroInput from "@/components/ui/HeroInput";
import ProgressStepper from "@/components/ui/ProgressStepper";
import AIInsights from "@/components/ui/AIInsights";
import MarketingBrief from "@/components/ui/MarketingBrief";
import {
  AmazonCard, ShopifyCard, TikTokCard,
  InstagramCard, FacebookCard, SeoCard,
} from "@/components/cards";
import UpgradePrompt from "@/components/ui/UpgradePrompt";
import { canUse, incrementUsage } from "@/lib/usage";

// ── Validation ────────────────────────────────────────

var VALIDATION_ERROR = "Please provide a valid product name and more detailed product information.";

function validateInput(name: string, description: string): string | null {
  var trimmedName = name.trim();
  var trimmedDesc = description.trim();
  if (trimmedName.length < 3) return VALIDATION_ERROR;
  var uniqueChars: Record<string, boolean> = {};
  for (var i = 0; i < trimmedName.length; i++) { uniqueChars[trimmedName[i]] = true; }
  if (Object.keys(uniqueChars).length === 1) return VALIDATION_ERROR;
  if (!/[a-zA-Z0-9]/.test(trimmedName)) return VALIDATION_ERROR;
  if (trimmedDesc.length < 20) return VALIDATION_ERROR;
  return null;
}

// ── Error sanitizer ───────────────────────────────────

/** Never expose raw Error.message, HTTP codes, or stack traces to the user */
function friendlyError(e: unknown): string {
  if (e instanceof Error) {
    var m = e.message || "";
    if (m.toLowerCase().indexOf("limit") >= 0 || m.toLowerCase().indexOf("daily") >= 0) {
      return "You've reached your free limit today.";
    }
    if (m.toLowerCase().indexOf("fetch") >= 0 || m.toLowerCase().indexOf("network") >= 0) {
      return "Connection issue. Please check your internet and try again.";
    }
  }
  return "Something went wrong. Please try again.";
}

// ── Progress animation ────────────────────────────────

var STEP_DURATIONS: Record<string, number> = {
  analyzing: 600, audience: 500, strategy: 500,
  amazon: 500, tiktok: 450, review: 400, done: 300,
};

function sleep(ms: number): Promise<void> {
  return new Promise(function(r) { setTimeout(r, ms); });
}

// ── Score helper ──────────────────────────────────────

function pickScore(scores: Record<string, ScoreItem> | undefined, key: string): ScoreItem | undefined {
  if (!scores) return undefined;
  var map: Record<string, keyof typeof scores> = {
    amazon_title: "amazon", shopify_description: "shopify",
    tiktok_script: "tiktok", instagram_caption: "instagram",
    facebook_ad: "facebook", seo_title: "seo",
  };
  var scoreKey = map[key];
  return scoreKey ? scores[scoreKey] : undefined;
}

// ── Page component ────────────────────────────────────

export default function Home() {
  var _a = useState("Minimalist Ceramic Mug"), productName = _a[0], setProductName = _a[1];
  var _b = useState("A minimalist ceramic mug, 350ml, matte finish, suitable for office and home use."), productDescription = _b[0], setProductDescription = _b[1];
  var _c = useState("Remote workers, 25-40, design-conscious"), targetMarket = _c[0], setTargetMarket = _c[1];
  var _d = useState<GenerateResponse | null>(null), output = _d[0], setOutput = _d[1];
  var _e = useState(false), loading = _e[0], setLoading = _e[1];
  var _f = useState<string | null>(null), error = _f[0], setError = _f[1];
  var _g = useState<Record<string, StepStatus>>({}), stepStates = _g[0], setStepStates = _g[1];
  var _h = useState(false), showProgress = _h[0], setShowProgress = _h[1];
  var _i = useState(false), regenerating = _i[0], setRegenerating = _i[1];
  var _j = useState(false), limitReached = _j[0], setLimitReached = _j[1];
  var abortRef = useRef(false);

  // ── Progress ────────────────────────────────

  var runProgress = useCallback(async function() {
    abortRef.current = false;
    setShowProgress(true);
    var states: Record<string, StepStatus> = {};
    PROGRESS_STEPS.forEach(function(s) { states[s.id] = "waiting"; });
    setStepStates({ ...states });
    for (var i = 0; i < PROGRESS_STEPS.length; i++) {
      if (abortRef.current) break;
      var id = PROGRESS_STEPS[i].id;
      states[id] = "active"; setStepStates({ ...states });
      await sleep(STEP_DURATIONS[id] || 400);
      if (!abortRef.current) { states[id] = "done"; setStepStates({ ...states }); }
    }
    if (!abortRef.current) await sleep(200);
  }, []);

  // ── API helper ───────────────────────────────

  var callGenerateAPI = useCallback(async function(regenerate: boolean) {
    var res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productName: productName.trim(),
        productDescription: productDescription.trim(),
        targetMarket: targetMarket.trim(),
        regenerate: regenerate,
      }),
    });
    if (!res.ok) {
      // Log technical details to console only — never expose to user
      console.error("[generate] API error:", res.status);
      throw new Error("API_ERROR");
    }
    return res.json() as Promise<GenerateResponse>;
  }, [productName, productDescription, targetMarket]);

  // ── Generate ─────────────────────────────────

  var handleGenerate = useCallback(async function() {
    var validationError = validateInput(productName, productDescription);
    if (validationError) { setError(validationError); return; }

    // Limit check — block BEFORE any API call, clear errors
    if (!canUse()) { setLimitReached(true); setError(null); return; }

    setLimitReached(false);
    setLoading(true); setError(null); setOutput(null);

    var progressPromise = runProgress();

    try {
      setOutput(await callGenerateAPI(false));
      incrementUsage();
    } catch (e) {
      abortRef.current = true;
      console.error("[generate] failed:", e);
      setError(friendlyError(e));
      setOutput(null); setShowProgress(false);
    } finally {
      setLoading(false);
      await progressPromise;
      setShowProgress(false);
    }
  }, [productName, productDescription, callGenerateAPI, runProgress]);

  // ── Regenerate ───────────────────────────────

  var handleRegenerate = useCallback(async function(_key: keyof GenerateResponse) {
    if (!canUse()) { setLimitReached(true); setError(null); setRegenerating(false); return; }
    setLimitReached(false);
    setRegenerating(true); setError(null);

    try {
      setOutput(await callGenerateAPI(true));
      incrementUsage();
    } catch (e) {
      console.error("[regenerate] failed:", e);
      setError(friendlyError(e));
    } finally {
      setRegenerating(false);
    }
  }, [callGenerateAPI]);

  // ── Optimize ─────────────────────────────────

  var handleOptimize = useCallback(async function(platformKey: string, original: string): Promise<string> {
    console.log("[optimize:page] called for", platformKey);

    // Limit check — BLOCK before any API call
    if (!canUse()) {
      console.warn("[optimize:page] BLOCKED: daily limit reached");
      setLimitReached(true);
      throw new Error("DAILY_LIMIT");
    }
    setLimitReached(false);

    console.log("[optimize:page] sending POST to /api/optimize");
    var res = await fetch("/api/optimize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        platform: platformKey, original: original,
        productName: productName.trim(),
        productDescription: productDescription.trim(),
        targetMarket: targetMarket.trim(),
      }),
    });

    console.log("[optimize:page] response status:", res.status);
    if (!res.ok) {
      console.error("[optimize:page] API error:", res.status);
      throw new Error("OPTIMIZE_API_ERROR");
    }
    var data = await res.json();
    console.log("[optimize:page] SUCCESS — length:", data.optimized?.length || 0);
    incrementUsage();
    return data.optimized as string;
  }, [productName, productDescription, targetMarket]);

  // ── Render ───────────────────────────────────

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="border-b border-zinc-100 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">SellerFlow AI</h1>
          <p className="mt-4 text-lg leading-8 text-zinc-500">Create high-converting product listings in minutes.</p>
        </div>
        <div className="mx-auto mt-10 max-w-2xl">
          <HeroInput
            productName={productName} productDescription={productDescription}
            targetMarket={targetMarket} loading={loading}
            error={limitReached ? null : error}
            onNameChange={setProductName} onDescriptionChange={setProductDescription}
            onTargetMarketChange={setTargetMarket} onGenerate={handleGenerate}
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {showProgress && (
          <div className="mx-auto max-w-lg"><ProgressStepper steps={stepStates} /></div>
        )}

        {!showProgress && (
          <div className="flex flex-col gap-12">
            {output?.marketing_brief && <MarketingBrief brief={output.marketing_brief} />}

            {output?.insights && (
              <div>
                <div className="mb-5">
                  <h2 className="text-lg font-semibold text-zinc-950">AI Marketing Insights</h2>
                  <p className="text-sm text-zinc-500">Strategic analysis based on your product and target market.</p>
                </div>
                <AIInsights insights={output.insights} />
              </div>
            )}

            {output && (
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-zinc-950">Generated Listings</h2>
                    <p className="text-sm text-zinc-500">6 platforms — each scored and ready to copy.</p>
                  </div>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    {regenerating ? "Regenerating…" : "Complete"}
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <AmazonCard output={output} score={pickScore(output.scores, "amazon_title")} onRegenerate={handleRegenerate} onOptimize={function() { return handleOptimize("amazon_title", output.amazon_title); }} animateDelay={0} />
                  <ShopifyCard output={output} score={pickScore(output.scores, "shopify_description")} onRegenerate={handleRegenerate} onOptimize={function() { return handleOptimize("shopify_description", output.shopify_description); }} animateDelay={60} />
                  <TikTokCard output={output} score={pickScore(output.scores, "tiktok_script")} onRegenerate={handleRegenerate} onOptimize={function() { return handleOptimize("tiktok_script", output.tiktok_script); }} animateDelay={120} />
                  <InstagramCard output={output} score={pickScore(output.scores, "instagram_caption")} onRegenerate={handleRegenerate} onOptimize={function() { return handleOptimize("instagram_caption", output.instagram_caption); }} animateDelay={180} />
                  <FacebookCard output={output} score={pickScore(output.scores, "facebook_ad")} onRegenerate={handleRegenerate} onOptimize={function() { return handleOptimize("facebook_ad", output.facebook_ad); }} animateDelay={240} />
                  <SeoCard output={output} score={pickScore(output.scores, "seo_title")} onRegenerate={handleRegenerate} onOptimize={function() { return handleOptimize("seo_title", output.seo_title); }} animateDelay={300} />
                </div>
              </div>
            )}

            {limitReached && <UpgradePrompt />}

            {!limitReached && !output && !error && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 py-24 text-center">
                <p className="text-4xl">✨</p>
                <p className="mt-3 text-sm text-zinc-400">Enter your product details above and click Generate.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="border-t border-zinc-100 px-4 py-8 text-center">
        <p className="text-xs text-zinc-400">SellerFlow AI · AI-generated content for demo purposes only.</p>
      </footer>
    </div>
  );
}
