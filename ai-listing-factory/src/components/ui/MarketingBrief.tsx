"use client";

// ── SellerFlow AI — Marketing Brief ──────────────────
// Strategic analysis card. Structured competition display.
// Long text sections auto-truncate with "Read more" toggle.

import { useState } from "react";
import type { MarketingBrief as MarketingBriefType } from "@/types";

interface Props { brief: MarketingBriefType; }

// ── Helpers ───────────────────────────────────────────

var TRUNCATE_LENGTH = 150;

function competitionBadge(level: string): string {
  if (level.toLowerCase().indexOf("high") >= 0 && level.toLowerCase().indexOf("medium") >= 0) return "bg-amber-50 text-amber-700 border-amber-200";
  if (level.toLowerCase().indexOf("high") >= 0) return "bg-red-50 text-red-700 border-red-200";
  if (level.toLowerCase().indexOf("medium") >= 0) return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-emerald-50 text-emerald-700 border-emerald-200";
}

// ── ReadMore sub-component ────────────────────────────

function ReadMoreText({ text }: { text: string }) {
  var _a = useState(false); var expanded = _a[0]; var setExpanded = _a[1];
  var needsTruncation = text.length > TRUNCATE_LENGTH;

  if (!needsTruncation) {
    return <p className="text-sm leading-6 text-zinc-700 break-words overflow-hidden">{text}</p>;
  }

  return (
    <div>
      <p className="text-sm leading-6 text-zinc-700 break-words overflow-hidden">
        {expanded ? text : text.slice(0, TRUNCATE_LENGTH) + "…"}
      </p>
      <button
        type="button"
        onClick={function() { setExpanded(function(v: boolean) { return !v; }); }}
        className="mt-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-600 transition"
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
}

// ── Main component ────────────────────────────────────

export default function MarketingBrief({ brief }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-xl shrink-0" aria-hidden>📋</span>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-zinc-950">AI Marketing Brief</h2>
          <p className="text-sm text-zinc-500 truncate">Strategic analysis before campaign generation.</p>
        </div>
        <span className={"ml-auto shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold " + competitionBadge(brief.competition_level)}>
          {brief.competition_level}
        </span>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Target Audience */}
        <div className="rounded-xl border border-zinc-100 bg-zinc-50/70 px-4 py-3 overflow-hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-1.5">Target Audience</p>
          <ReadMoreText text={brief.target_audience} />
        </div>

        {/* Pain Points */}
        <div className="rounded-xl border border-red-100 bg-red-50/30 px-4 py-3 overflow-hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-red-400 mb-1.5">Pain Points</p>
          <ul className="space-y-1 max-h-48 overflow-y-auto">
            {brief.pain_points.map(function(p, i) {
              return <li key={i} className="flex items-start gap-1.5 text-sm leading-5 text-zinc-700 break-words"><span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-red-300" aria-hidden />{p}</li>;
            })}
          </ul>
        </div>

        {/* Selling Angles */}
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/30 px-4 py-3 overflow-hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-500 mb-1.5">Selling Angles</p>
          <ul className="space-y-1 max-h-48 overflow-y-auto">
            {brief.selling_angles.map(function(s, i) {
              return <li key={i} className="flex items-start gap-1.5 text-sm leading-5 text-zinc-700 break-words"><span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-emerald-300" aria-hidden />{s}</li>;
            })}
          </ul>
        </div>

        {/* Marketing Strategy (spans 2) */}
        <div className="rounded-xl border border-blue-100 bg-blue-50/30 px-4 py-3 sm:col-span-2 overflow-hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-400 mb-1.5">Marketing Strategy</p>
          <ReadMoreText text={brief.marketing_strategy} />
        </div>

        {/* Conversion Opportunities */}
        <div className="rounded-xl border border-amber-100 bg-amber-50/30 px-4 py-3 overflow-hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-500 mb-1.5">Conversion Opportunities</p>
          <ul className="space-y-1 max-h-48 overflow-y-auto">
            {brief.conversion_opportunities.map(function(c, i) {
              return <li key={i} className="flex items-start gap-1.5 text-sm leading-5 text-zinc-700 break-words"><span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-amber-300" aria-hidden />{c}</li>;
            })}
          </ul>
        </div>
      </div>

      {/* ── Competition Analysis (full width, structured) ── */}
      <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 py-4 overflow-hidden">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 mb-3">Competition Analysis</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {/* Competition Level */}
          <div className="rounded-lg border border-zinc-100 bg-white px-3 py-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 mb-1">Level</p>
            <span className={"inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold " + competitionBadge(brief.competition_level)}>
              {brief.competition_level}
            </span>
          </div>

          {/* Key Insight */}
          <div className="rounded-lg border border-zinc-100 bg-white px-3 py-2.5 overflow-hidden">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 mb-1">Key Insight</p>
            <p className="text-sm leading-6 text-zinc-700 break-words">{brief.competition_key_insight}</p>
          </div>

          {/* Risk */}
          <div className="rounded-lg border border-zinc-100 bg-white px-3 py-2.5 overflow-hidden">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 mb-1">Risk</p>
            <p className="text-sm leading-6 text-zinc-700 break-words">{brief.competition_risk}</p>
          </div>
        </div>

        {/* Summary (full width) */}
        <div className="mt-3 rounded-lg border border-zinc-100 bg-white px-3 py-2.5 overflow-hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 mb-1">Summary</p>
          <ReadMoreText text={brief.competition_summary} />
        </div>
      </div>
    </div>
  );
}
