// ── SellerFlow AI — Free Tier Usage Limit ─────────────
// localStorage-based daily counter.
// Free users get 3 generate + optimize calls per day.
// Resets automatically at midnight (local time).

var STORAGE_KEY = "sellerflow_daily_usage";
var DAILY_LIMIT = 3;

interface UsageRecord {
  date: string; // "YYYY-MM-DD" — resets when this doesn't match today
  count: number;
}

function today(): string {
  var d = new Date();
  return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

function readUsage(): UsageRecord {
  if (typeof window === "undefined") return { date: today(), count: 0 };
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as UsageRecord;
  } catch { /* corrupted data — reset */ }
  return { date: today(), count: 0 };
}

function writeUsage(record: UsageRecord): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch { /* storage full or unavailable — silently ignore */ }
}

/** Returns true if the user can make another API call today */
export function canUse(): boolean {
  var usage = readUsage();
  // Reset if it's a new day
  if (usage.date !== today()) {
    usage = { date: today(), count: 0 };
    writeUsage(usage);
  }
  return usage.count < DAILY_LIMIT;
}

/** Returns how many calls remain today (0–3) */
export function remainingUsage(): number {
  var usage = readUsage();
  if (usage.date !== today()) return DAILY_LIMIT;
  return Math.max(0, DAILY_LIMIT - usage.count);
}

/** Records one API call. Call AFTER a successful generation. */
export function incrementUsage(): void {
  var usage = readUsage();
  if (usage.date !== today()) {
    usage = { date: today(), count: 0 };
  }
  usage.count += 1;
  writeUsage(usage);
}

/** Returns the daily limit constant */
export function getDailyLimit(): number {
  return DAILY_LIMIT;
}
