"use client";

import type { AIInsights as AIInsightsType } from "@/types";

// ── Props ─────────────────────────────────────────────

interface AIInsightsProps {
  insights: AIInsightsType;
}

// ── Component ─────────────────────────────────────────

export default function AIInsights({ insights }: AIInsightsProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {/* Target Audience */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-sm" aria-hidden>👥</span>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Target Audience
          </h3>
        </div>
        <p className="text-sm leading-7 text-zinc-600">
          {insights.target_audience}
        </p>
      </div>

      {/* Selling Points */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-sm" aria-hidden>💎</span>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Selling Points
          </h3>
        </div>
        <ul className="space-y-2">
          {insights.selling_points.map(function(point, i) {
            return (
              <li key={i} className="flex items-start gap-2 text-sm leading-6 text-zinc-600">
                <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-zinc-400" aria-hidden />
                <span>{point}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Marketing Strategy */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-sm" aria-hidden>🧠</span>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Marketing Strategy
          </h3>
        </div>
        <p className="text-sm leading-7 text-zinc-600">
          {insights.marketing_strategy}
        </p>
      </div>
    </section>
  );
}
