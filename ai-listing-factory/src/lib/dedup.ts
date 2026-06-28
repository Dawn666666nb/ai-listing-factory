// ── SellerFlow AI — Deduplication ─────────────────────
// In-memory cache that prevents the same product from
// receiving identical AI output on consecutive calls.

var cache = new Map<string, string>();

/** Simple string hash (djb2 variant) */
export function hashInput(productName: string, productDescription: string, targetMarket: string): string {
  var s = productName + "||" + productDescription + "||" + targetMarket;
  var h = 0;
  for (var i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return String(h);
}

/**
 * Returns true if outputJson is byte-identical to the last
 * output cached for the same input hash. Updates the cache.
 */
export function isDuplicate(inputHash: string, outputJson: string): boolean {
  var previous = cache.get(inputHash);
  cache.set(inputHash, outputJson);
  if (previous && previous === outputJson) {
    console.log("[dedup] Duplicate detected — retrying with different strategy");
    return true;
  }
  return false;
}

/** Max retries before accepting the result anyway */
export var MAX_RETRIES = 2;
