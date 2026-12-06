/**
 * Shared formatting helpers for menu items. The helpers take small
 * structural types (not MenuItem itself) so the same code serves the US
 * and UK catalogues: both MenuItem and UKMenuItem satisfy these shapes.
 */

export interface PricedItem {
  priceMin: number | null;
  priceMax: number | null;
  currency: "USD" | "GBP";
}

export interface CalorieItem {
  calories: number | null;
  calorieRange?: string | null;
  country: "US" | "UK";
}

/** "Reference price range — varies by location" label required on prices. */
export function priceRangeLabel(item: PricedItem): string {
  const symbol = item.currency === "GBP" ? "£" : "$";
  if (item.priceMin == null && item.priceMax == null) return "Not verified";
  if (item.priceMin != null && item.priceMax != null && item.priceMin !== item.priceMax) {
    return `${symbol}${item.priceMin.toFixed(2)} – ${symbol}${item.priceMax.toFixed(2)}`;
  }
  const p = item.priceMin ?? item.priceMax;
  return p != null ? `${symbol}${p.toFixed(2)}` : "Not verified";
}

export function caloriesLabel(item: CalorieItem): string {
  if (item.calories != null) return `${item.calories} ${item.country === "UK" ? "kcal" : "cal"}`;
  if (item.calorieRange) return item.calorieRange;
  return "Not verified";
}

/**
 * True when a card may show a calorie line: a real number or a real range.
 * Ranges that start with "Not verified" (e.g. "calories depend on
 * customisation") are not shown on cards — the item page explains them.
 */
export function hasCalorieInfo(item: CalorieItem): boolean {
  if (item.calories != null) return true;
  return Boolean(item.calorieRange) && !item.calorieRange!.startsWith("Not verified");
}

/** Most recent verificationDate across items, or null. */
export function latestVerified(items: { verificationDate: string; lastUpdated: string }[]): string | null {
  const dates = items
    .map((i) => i.verificationDate || i.lastUpdated)
    .filter((d): d is string => Boolean(d))
    .sort();
  return dates.length ? dates[dates.length - 1] : null;
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "Not verified";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Not verified";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** British English date, e.g. "30 November 2026". Used on UK pages only. */
export function formatDateGB(iso: string | null | undefined): string {
  if (!iso) return "Not verified";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Not verified";
  return d.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
}
