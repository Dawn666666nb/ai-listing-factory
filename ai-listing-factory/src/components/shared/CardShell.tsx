"use client";

// ── SellerFlow AI — CardShell ─────────────────────────
// Shared card wrapper. Copy buttons use exact content
// strings — never DOM scraping (no innerText/textContent).

import { useState, useCallback, type ReactNode } from "react";
import type { ScoreItem } from "@/types";

// ── Props ─────────────────────────────────────────────

interface CardShellProps {
  emoji: string;
  label: string;
  tone: string;
  /** The actual listing text — used by Copy Original */
  contentString: string;
  score?: ScoreItem;
  onRegenerate?: () => void;
  onOptimize?: () => Promise<string>;
  animateDelay?: number;
  children: ReactNode;
}

// ── Helpers ───────────────────────────────────────────

function scoreColor(score: number): string {
  if (score >= 85) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (score >= 70) return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-red-50 text-red-700 border-red-200";
}

function scoreLabel(score: number): string {
  if (score >= 85) return "Strong";
  if (score >= 70) return "Good";
  return "Needs work";
}

// ── Component ─────────────────────────────────────────

export default function CardShell({
  emoji, label, tone, contentString, score, onRegenerate, onOptimize, animateDelay = 0, children,
}: CardShellProps) {
  var _a = useState(false); var collapsed = _a[0]; var setCollapsed = _a[1];
  var _b = useState(false); var copiedOriginal = _b[0]; var setCopiedOriginal = _b[1];
  var _c = useState(false); var copiedOptimized = _c[0]; var setCopiedOptimized = _c[1];
  var _d = useState<"idle" | "loading" | "done">("idle"); var optimizeState = _d[0]; var setOptimizeState = _d[1];
  var _e = useState(""); var optimizedContent = _e[0]; var setOptimizedContent = _e[1];
  var _f = useState(false); var showOptimized = _f[0]; var setShowOptimized = _f[1];
  var _g = useState<string | null>(null); var optimizeError = _g[0]; var setOptimizeError = _g[1];

  // ── Copy Original ────────────────────────
  // Copies the exact listing string — never reads DOM.

  var handleCopyOriginal = useCallback(async function() {
    try {
      await navigator.clipboard.writeText(contentString);
    } catch {
      // Fallback — rare case where clipboard API is blocked
    }
    setCopiedOriginal(true);
    setTimeout(function() { setCopiedOriginal(false); }, 2000);
  }, [contentString]);

  // ── Copy Optimized ───────────────────────

  var handleCopyOptimized = useCallback(async function() {
    try {
      await navigator.clipboard.writeText(optimizedContent);
    } catch {
      // Fallback
    }
    setCopiedOptimized(true);
    setTimeout(function() { setCopiedOptimized(false); }, 2000);
  }, [optimizedContent]);

  // ── Optimize handler ─────────────────────

  var handleOptimize = useCallback(async function() {
    console.log("[optimize] clicked — platform:", label);

    if (!onOptimize) {
      console.error("[optimize] FAILED: onOptimize prop is undefined for", label);
      setOptimizeError("Optimize is not available for this platform.");
      return;
    }
    if (optimizeState === "loading") {
      console.log("[optimize] SKIPPED: already loading for", label);
      return;
    }

    setOptimizeState("loading");
    setShowOptimized(true);
    setOptimizeError(null);
    console.log("[optimize] calling API for", label, "...");

    try {
      var result = await onOptimize();
      console.log("[optimize] SUCCESS for", label, "— result length:", result.length);
      setOptimizedContent(result);
      setOptimizeState("done");
    } catch (e) {
      var rawMsg = e instanceof Error ? e.message : "Optimize failed";
      console.error("[optimize] FAILED for", label, "— raw:", rawMsg);

      // Show limit message as info, everything else as generic friendly text
      var isLimit = rawMsg.toLowerCase().indexOf("daily_limit") >= 0 || rawMsg.toLowerCase().indexOf("limit") >= 0;
      var userMsg = isLimit ? "You've reached your free limit today." : "Unable to optimize. Please try again.";

      setOptimizeState("idle");
      setShowOptimized(false);
      setOptimizeError(userMsg);
    }
  }, [onOptimize, optimizeState, label]);

  // ── Render ───────────────────────────────

  return (
    <article
      className="group relative rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-zinc-300 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:p-6"
      style={{ animationDelay: animateDelay + "ms" }}
    >
      {/* ── Header bar ──────────────────────── */}
      <div className="flex items-center gap-3">
        <span className="text-lg leading-none select-none" aria-hidden>{emoji}</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-zinc-900">{label}</h3>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-400">{tone}</p>
        </div>

        {score && (
          <div className={"shrink-0 rounded-lg border px-2 py-1 text-[11px] font-semibold " + scoreColor(score.score)} title={score.suggestion}>
            {score.score}
          </div>
        )}

        <div className="flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <button type="button" onClick={onRegenerate}
            className="rounded-lg bg-zinc-100 px-2.5 py-1.5 text-[11px] font-medium text-zinc-500 transition hover:bg-blue-100 hover:text-blue-700 active:scale-95"
            title="Regenerate all platforms">Regen</button>

          <button type="button" onClick={function() { setCollapsed(function(v: boolean) { return !v; }); }}
            className="rounded-lg px-2 py-1.5 text-[11px] font-medium text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-600"
            title={collapsed ? "Expand" : "Collapse"}>{collapsed ? "▸" : "▾"}</button>
        </div>
      </div>

      {/* ── AI Analysis ──────────────────────── */}
      {score && !collapsed && (
        <div className="mt-3 space-y-2">
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/70 px-3.5 py-2.5">
            <div className="flex items-start gap-2">
              <span className="mt-0.5 shrink-0 text-xs" aria-hidden>💡</span>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
                  {scoreLabel(score.score)} · AI Score {score.score}/100
                </p>
                <p className="mt-0.5 text-xs leading-5 text-zinc-600">{score.suggestion}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {score.strengths && score.strengths.length > 0 && (
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-600 mb-1.5">Strengths</p>
                <ul className="space-y-1">
                  {score.strengths.map(function(s, i) {
                    return <li key={i} className="flex items-start gap-1.5 text-[11px] leading-5 text-emerald-800"><span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-emerald-400" aria-hidden />{s}</li>;
                  })}
                </ul>
              </div>
            )}
            {score.weaknesses && score.weaknesses.length > 0 && (
              <div className="rounded-xl border border-amber-100 bg-amber-50/50 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-600 mb-1.5">Weaknesses</p>
                <ul className="space-y-1">
                  {score.weaknesses.map(function(w, i) {
                    return <li key={i} className="flex items-start gap-1.5 text-[11px] leading-5 text-amber-800"><span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-amber-400" aria-hidden />{w}</li>;
                  })}
                </ul>
              </div>
            )}
          </div>

          {score.conversion_suggestions && score.conversion_suggestions.length > 0 && (
            <div className="rounded-xl border border-blue-100 bg-blue-50/50 px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-600 mb-1.5">Conversion Suggestions</p>
              <ul className="space-y-1">
                {score.conversion_suggestions.map(function(c, i) {
                  return <li key={i} className="flex items-start gap-1.5 text-[11px] leading-5 text-blue-800"><span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-blue-400" aria-hidden />{c}</li>;
                })}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* ── Content area ──────────────────────── */}
      {!collapsed && (
        <div className="mt-4 border-t border-zinc-100 pt-4">
          {/* ── Original Version ───────────────── */}
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">Original Version</p>
            <button type="button" onClick={handleCopyOriginal}
              className={"rounded-md px-2 py-1 text-[10px] font-medium transition-all " + (copiedOriginal ? "bg-emerald-50 text-emerald-700" : "text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600")}>
              {copiedOriginal ? "✓ Copied" : "Copy Original"}
            </button>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-3.5 py-3 mb-3 text-zinc-600">
            {children}
          </div>

          {/* ── Optimize button ────────────────── */}
          {onOptimize && optimizeState === "idle" && (
            <button type="button" onClick={handleOptimize}
              className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-[11px] font-medium text-blue-700 transition hover:bg-blue-100 hover:border-blue-300 active:scale-95">
              ✨ Optimize
            </button>
          )}

          {optimizeState === "loading" && (
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50/50 px-3 py-2">
              <span className="h-3 w-3 animate-spin rounded-full border-2 border-blue-200 border-t-blue-500" />
              <span className="text-[11px] font-medium text-blue-600">Optimizing…</span>
            </div>
          )}

          {/* Optimize error */}
          {optimizeError && (
            <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2">
              <p className="text-[11px] font-medium text-red-600">{optimizeError}</p>
            </div>
          )}

          {/* ── Arrow ──────────────────────────── */}
          {optimizeState === "done" && showOptimized && (
            <div className="flex justify-center mb-2">
              <span className="text-zinc-300 text-sm" aria-hidden>↓</span>
            </div>
          )}

          {/* ── Optimized Version ──────────────── */}
          {optimizeState === "done" && showOptimized && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-600">Optimized Version</p>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={handleCopyOptimized}
                    className={"rounded-md px-2 py-1 text-[10px] font-medium transition-all " + (copiedOptimized ? "bg-emerald-50 text-emerald-700" : "text-emerald-500 hover:bg-emerald-50 hover:text-emerald-700")}>
                    {copiedOptimized ? "✓ Copied" : "Copy Optimized"}
                  </button>
                  <button type="button" onClick={function() { setShowOptimized(false); }}
                    className="text-[10px] text-emerald-500 hover:text-emerald-700 transition">Hide</button>
                </div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 px-3.5 py-3">
                <p className="whitespace-pre-line break-words overflow-hidden text-sm leading-7 text-emerald-900">{optimizedContent}</p>
              </div>
            </div>
          )}

          {optimizeState === "done" && !showOptimized && (
            <button type="button" onClick={function() { setShowOptimized(true); }}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-100 bg-white px-3 py-1.5 text-[11px] font-medium text-emerald-600 transition hover:bg-emerald-50">
              Show Optimized
            </button>
          )}
        </div>
      )}
    </article>
  );
}
