import type { MenuItem } from "@/lib/data/menu";

/** "Reference price range — varies by location" label required on prices. */
export function priceRangeLabel(item: MenuItem): string {
  if (item.priceMin == null && item.priceMax == null) return "Not verified";
  if (item.priceMin != null && item.priceMax != null && item.priceMin !== item.priceMax) {
    return `$${item.priceMin.toFixed(2)} – $${item.priceMax.toFixed(2)}`;
  }
  const p = item.priceMin ?? item.priceMax;
  return p != null ? `$${p.toFixed(2)}` : "Not verified";
}

export function caloriesLabel(item: MenuItem): string {
  if (item.calories != null) return `${item.calories} cal`;
  if (item.calorieRange) return item.calorieRange;
  return "Not verified";
}

/**
 * True when a card may show a calorie line: a real number or a real range.
 * Ranges that start with "Not verified" (e.g. "calories depend on
 * customisation") are not shown on cards — the item page explains them.
 */
export function hasCalorieInfo(item: MenuItem): boolean {
  if (item.calories != null) return true;
  return Boolean(item.calorieRange) && !item.calorieRange!.startsWith("Not verified");
}

/** Most recent verificationDate across items, or null. */
export function latestVerified(items: MenuItem[]): string | null {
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
