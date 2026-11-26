// Similar-item and lower-calorie comparisons, computed at build time from
// the site's own verified data. Nothing here is hand-written per item and
// no number is invented.
//
// A dish's comparable calorie value is its published calorie number, or
// the midpoint of its published calorie range. Dishes with no verified
// calories have no comparable value and are left out of both lists.

import { canonicalSlug, UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";

/**
 * One comparable calorie number for a dish: the published number, or the
 * midpoint of a published range (e.g. "820–1100 cal" -> 960). Returns null
 * when the dish has no verified calories (including the "calories depend
 * on customisation" items, whose range starts with "Not verified").
 */
export function calorieValue(item: MenuItem): number | null {
  if (item.calories != null) return item.calories;
  const range = item.calorieRange;
  if (!range) return null;
  const match = range.match(/^([\d,]+)\s*[–-]\s*([\d,]+)/);
  if (!match) return null;
  const low = Number(match[1].replace(/,/g, ""));
  const high = Number(match[2].replace(/,/g, ""));
  if (Number.isNaN(low) || Number.isNaN(high)) return null;
  return Math.round((low + high) / 2);
}

export interface CalorieComparison {
  /** Dishes from the same category, closest in calories first (max 3). */
  similar: MenuItem[];
  /** Dishes from the same category with fewer calories, lowest first (max 3). */
  lowerCalorie: MenuItem[];
  /** This dish's comparable calorie value, or null if unverified. */
  itemCalories: number | null;
  /** How many dishes in this category have verified calories. */
  verifiedCount: number;
}

/**
 * Work out the similar and lower-calorie dishes for one item. Candidates
 * come from UNIQUE_MENU_ITEMS (one entry per dish), so cross-listing
 * copies of the same dish (same canonical slug) can never appear, and the
 * item itself is excluded. Deterministic: ties break by dish name.
 */
export function calorieComparisons(item: MenuItem, count = 3): CalorieComparison {
  const value = calorieValue(item);
  const categoryPeers = UNIQUE_MENU_ITEMS.filter(
    (i) => i.category === item.category && canonicalSlug(i) !== canonicalSlug(item)
  );
  const withCalories = categoryPeers
    .map((peer) => ({ item: peer, cal: calorieValue(peer) }))
    .filter((entry): entry is { item: MenuItem; cal: number } => entry.cal != null);
  const verifiedCount =
    withCalories.length + (value != null ? 1 : 0);

  if (value == null) {
    return { similar: [], lowerCalorie: [], itemCalories: null, verifiedCount };
  }
  const similar = [...withCalories]
    .sort(
      (a, b) =>
        Math.abs(a.cal - value) - Math.abs(b.cal - value) ||
        a.item.name.localeCompare(b.item.name)
    )
    .slice(0, count)
    .map((entry) => entry.item);
  const lowerCalorie = withCalories
    .filter((entry) => entry.cal < value)
    .sort((a, b) => a.cal - b.cal || a.item.name.localeCompare(b.item.name))
    .slice(0, count)
    .map((entry) => entry.item);
  return { similar, lowerCalorie, itemCalories: value, verifiedCount };
}
