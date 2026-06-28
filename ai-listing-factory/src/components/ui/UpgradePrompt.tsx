// ── SellerFlow AI — Upgrade Prompt ──────────────────
// Shown when the user hits their daily free tier limit.

import { getDailyLimit } from "@/lib/usage";

export default function UpgradePrompt() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-amber-50/60 px-6 py-16 text-center">
      <span className="text-4xl" aria-hidden>✨</span>
      <h2 className="mt-4 text-lg font-semibold text-zinc-900">
        You've reached your free limit today.
      </h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
        Free accounts get {getDailyLimit()} generations per day.
        Your limit resets automatically at midnight.
      </p>
      <button
        type="button"
        disabled
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white cursor-not-allowed opacity-60"
      >
        Upgrade to Pro
      </button>
      <p className="mt-3 text-[11px] text-zinc-400">
        Pro plans coming soon. Limits reset at midnight.
      </p>
    </div>
  );
}
