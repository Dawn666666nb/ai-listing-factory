"use client";

// ── Props ─────────────────────────────────────────────

interface ProductInputProps {
  productName: string;
  productDescription: string;
  targetMarket: string;
  loading: boolean;
  error: string | null;
  onNameChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onTargetMarketChange: (value: string) => void;
  onGenerate: () => void;
}

// ── Component ─────────────────────────────────────────

export default function ProductInput({
  productName,
  productDescription,
  targetMarket,
  loading,
  error,
  onNameChange,
  onDescriptionChange,
  onTargetMarketChange,
  onGenerate,
}: ProductInputProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Product name */}
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Product Name
          </span>
          <input
            type="text"
            value={productName}
            onChange={function(e) { onNameChange(e.target.value); }}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white"
            placeholder="e.g. Ceramic Travel Mug"
          />
        </label>

        {/* Target market */}
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Target Market
          </span>
          <input
            type="text"
            value={targetMarket}
            onChange={function(e) { onTargetMarketChange(e.target.value); }}
            className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white"
            placeholder="e.g. Remote workers, 25–40, design-conscious"
          />
        </label>

        {/* Product description — full width */}
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Product Description
          </span>
          <textarea
            value={productDescription}
            onChange={function(e) { onDescriptionChange(e.target.value); }}
            rows={3}
            className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white"
            placeholder="Describe materials, size, style, key features, and what makes this product unique…"
          />
        </label>
      </div>

      {/* Generate button + error */}
      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={onGenerate}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Generating…
            </>
          ) : (
            "Generate Marketing Assets"
          )}
        </button>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
      </div>
    </div>
  );
}
