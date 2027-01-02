// Data-driven rankings for the guide pages (/us/best-value,
// /us/lowest-calorie, /us/highest-protein). Every figure comes from the
// site's own already-verified data — no new external data, no estimates.
//
// Rules shared by all three rankings:
//   - Rankings use UNIQUE_MENU_ITEMS (one entry per dish): a dish
//     cross-listed in vegetarian-options / value-menu is ranked once,
//     under its home-category entry.
//   - A dish is ranked only when every figure the ranking needs is
//     verified. Combos, boxes and party packs publish their calories as a
//     range, not a single figure, so they are not ranked on any of these
//     pages — the pages say so.
//   - Prices are reference price ranges that vary by location. Where a
//     ranking needs one price, it uses the midpoint of the range (the
//     average of the lowest and highest listed prices), and the page
//     states that plainly. No "most popular" ranking exists: the site has
//     no popularity data.

import { CATEGORIES, UNIQUE_MENU_ITEMS, type CategorySlug, type MenuItem } from "@/lib/data/menu";

/** Midpoint of the reference price range, or null when no price is verified. */
export function midPrice(item: MenuItem): number | null {
  if (item.priceMin == null || item.priceMax == null) return null;
  return (item.priceMin + item.priceMax) / 2;
}

/** "Calories per dollar" — verified calories divided by the midpoint price. */
export interface BestValueRow {
  item: MenuItem;
  calories: number;
  price: number;
  caloriesPerDollar: number;
}

/**
 * Dishes ranked by calories per dollar, highest first. Only dishes with a
 * verified single calorie figure and a verified price are ranked.
 */
export function bestValueRanking(): BestValueRow[] {
  const rows: BestValueRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    if (item.calories == null) continue;
    const price = midPrice(item);
    if (price == null || price <= 0) continue;
    rows.push({ item, calories: item.calories, price, caloriesPerDollar: item.calories / price });
  }
  rows.sort(
    (a, b) =>
      b.caloriesPerDollar - a.caloriesPerDollar ||
      b.calories - a.calories ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

/** Dishes ranked by verified calories, lowest first. */
export interface LowestCalorieRow {
  item: MenuItem;
  calories: number;
}

export function lowestCalorieRanking(): LowestCalorieRow[] {
  const rows: LowestCalorieRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    if (item.calories == null) continue;
    rows.push({ item, calories: item.calories });
  }
  rows.sort(
    (a, b) =>
      a.calories - b.calories ||
      (midPrice(a.item) ?? Infinity) - (midPrice(b.item) ?? Infinity) ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

/** "Protein per dollar" — verified protein (grams) divided by the midpoint price. */
export interface HighestProteinRow {
  item: MenuItem;
  protein: number;
  price: number;
  proteinPerDollar: number;
}

/**
 * Dishes ranked by protein per dollar, highest first. Protein is verified
 * only for the dishes filled from Taco Bell's Nutritionix table, so dishes
 * without a verified protein figure are not ranked — the page states the
 * count plainly.
 */
export function highestProteinRanking(): HighestProteinRow[] {
  const rows: HighestProteinRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    const protein = item.nutrition.protein;
    if (protein == null) continue;
    const price = midPrice(item);
    if (price == null || price <= 0) continue;
    rows.push({ item, protein, price, proteinPerDollar: protein / price });
  }
  rows.sort(
    (a, b) =>
      b.proteinPerDollar - a.proteinPerDollar ||
      b.protein - a.protein ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

/** How many unique dishes have a verified protein figure (Nutritionix-filled). */
export function countWithVerifiedProtein(): number {
  return UNIQUE_MENU_ITEMS.filter((i) => i.nutrition.protein != null).length;
}

// ---------------------------------------------------------------------------
// Vegetarian guide (/us/vegetarian-guide)
// ---------------------------------------------------------------------------

/** One category group of vegetarian dishes, in the site's category order. */
export interface VegetarianGroup {
  categorySlug: string;
  categoryName: string;
  items: MenuItem[];
}

/**
 * Every dish flagged vegetarian in the site's data, grouped by category.
 * The flag comes from Taco Bell's own menu data. Drinks carry the flag
 * too, so they form their own group at the end rather than being mixed
 * in with the food. Dishes are ordered by midpoint price within a group.
 * Calories are shown where verified; dishes without a verified calorie
 * figure are still listed, with calories shown as "Not verified" on the
 * page — the page says so.
 */
export function vegetarianGroups(): VegetarianGroup[] {
  const groups: VegetarianGroup[] = [];
  for (const cat of CATEGORIES) {
    const items = UNIQUE_MENU_ITEMS.filter(
      (i) => i.vegetarian && i.category === cat.slug && i.onOfficialMenu !== false,
    );
    if (items.length === 0) continue;
    items.sort(
      (a, b) =>
        (midPrice(a) ?? Infinity) - (midPrice(b) ?? Infinity) ||
        a.name.localeCompare(b.name),
    );
    groups.push({ categorySlug: cat.slug, categoryName: cat.name, items });
  }
  // Drinks last: every drink carries the vegetarian flag, so they are a
  // group of their own rather than the bulk of the guide.
  groups.sort((a, b) =>
    a.categorySlug === "drinks" ? 1 : b.categorySlug === "drinks" ? -1 : 0,
  );
  return groups;
}

/** How many unique dishes are flagged vegetarian. */
export function countVegetarian(): number {
  return UNIQUE_MENU_ITEMS.filter((i) => i.vegetarian).length;
}

// ---------------------------------------------------------------------------
// Breakfast guide (/us/breakfast-guide)
// ---------------------------------------------------------------------------

/**
 * The breakfast dishes, cheapest first by midpoint price. Every breakfast
 * dish has a verified price and a verified calorie figure — the page
 * states that plainly. Breakfast is served until 11:00 a.m. at
 * participating locations (verified from Taco Bell's own PR release);
 * that fact lives in each item's availability field.
 */
export function breakfastDishes(): MenuItem[] {
  const items = UNIQUE_MENU_ITEMS.filter((i) => i.category === "breakfast");
  items.sort(
    (a, b) =>
      (midPrice(a) ?? Infinity) - (midPrice(b) ?? Infinity) ||
      (a.calories ?? Infinity) - (b.calories ?? Infinity) ||
      a.name.localeCompare(b.name),
  );
  return items;
}

// ---------------------------------------------------------------------------
// Under-$5 guide (/us/under-5-dollars)
// ---------------------------------------------------------------------------

/** Dishes whose midpoint reference price is under $5, cheapest first. */
export interface UnderFiveRow {
  item: MenuItem;
  price: number;
}

export function underFiveRanking(): UnderFiveRow[] {
  const rows: UnderFiveRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    const price = midPrice(item);
    if (price == null || price >= 5) continue;
    rows.push({ item, price });
  }
  rows.sort(
    (a, b) =>
      a.price - b.price ||
      (a.item.calories ?? Infinity) - (b.item.calories ?? Infinity) ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

/** One example full meal: a taco + a side + a drink, priced by midpoint. */
export interface UnderFiveMeal {
  taco: MenuItem;
  side: MenuItem;
  drink: MenuItem;
  /** Sum of the three midpoint reference prices. */
  total: number;
  /** Sum of the three verified calorie figures. */
  calories: number;
  /** Why this meal was picked (shown on the page). */
  label: string;
}

function allUnderFiveMeals(): UnderFiveMeal[] {
  const tacos = UNIQUE_MENU_ITEMS.filter(
    (i) => i.category === "tacos" && i.calories != null && midPrice(i) != null && i.onOfficialMenu !== false,
  );
  const sides = UNIQUE_MENU_ITEMS.filter(
    (i) => i.category === "sides" && i.calories != null && midPrice(i) != null && i.onOfficialMenu !== false,
  );
  const drinks = UNIQUE_MENU_ITEMS.filter(
    (i) => i.category === "drinks" && i.calories != null && midPrice(i) != null && i.onOfficialMenu !== false,
  );
  const meals: UnderFiveMeal[] = [];
  for (const taco of tacos) {
    for (const side of sides) {
      for (const drink of drinks) {
        const total = midPrice(taco)! + midPrice(side)! + midPrice(drink)!;
        if (total >= 5) continue;
        meals.push({
          taco,
          side,
          drink,
          total,
          calories: taco.calories! + side.calories! + drink.calories!,
          label: "",
        });
      }
    }
  }
  return meals;
}

/**
 * Four example full meals under $5, each picked for a different reason:
 * most calories, cheapest, most calories of the all-vegetarian meals, and
 * most calories with a different main taco (so the list is not four
 * versions of the same meal). All four are computed from verified prices
 * and calories; the page shows the arithmetic and labels every total as
 * a reference-price sum.
 */
export function underFiveMeals(): UnderFiveMeal[] {
  const meals = allUnderFiveMeals();
  const byCalories = [...meals].sort((a, b) => b.calories - a.calories);
  const byPrice = [...meals].sort((a, b) => a.total - b.total);
  const vegMeals = meals
    .filter((m) => m.taco.vegetarian && m.side.vegetarian && m.drink.vegetarian)
    .sort((a, b) => b.calories - a.calories);
  const altMain = byCalories.filter((m) => m.taco.slug !== byCalories[0].taco.slug);

  const picks: UnderFiveMeal[] = [];
  const add = (meal: UnderFiveMeal | undefined, label: string) => {
    if (!meal) return;
    const key = `${meal.taco.slug}|${meal.side.slug}|${meal.drink.slug}`;
    if (picks.some((p) => `${p.taco.slug}|${p.side.slug}|${p.drink.slug}` === key)) return;
    picks.push({ ...meal, label });
  };
  add(byCalories[0], "Most food for under $5");
  add(byPrice[0], "Cheapest full meal");
  add(vegMeals[0], "Most food, all vegetarian");
  add(altMain[0], "Most food with a different main");
  return picks;
}

// ---------------------------------------------------------------------------
// Lowest-sodium guide (/us/lowest-sodium)
// ---------------------------------------------------------------------------

/** Dishes ranked by verified sodium, lowest first. */
export interface LowestSodiumRow {
  item: MenuItem;
  sodium: number;
}

/**
 * Sodium is verified only for the dishes filled from Taco Bell's
 * Nutritionix table, so dishes without a verified sodium figure are not
 * ranked — the page states the count plainly. No health claims are made
 * anywhere: the ranking is sodium numbers only.
 */
export function lowestSodiumRanking(): LowestSodiumRow[] {
  const rows: LowestSodiumRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    const sodium = item.nutrition.sodium;
    if (sodium == null) continue;
    rows.push({ item, sodium });
  }
  rows.sort(
    (a, b) =>
      a.sodium - b.sodium ||
      (midPrice(a.item) ?? Infinity) - (midPrice(b.item) ?? Infinity) ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

/** How many unique dishes have a verified sodium figure (Nutritionix-filled). */
export function countWithVerifiedSodium(): number {
  return UNIQUE_MENU_ITEMS.filter((i) => i.nutrition.sodium != null).length;
}

/** Lowest-sodium dish that is not a drink (food only). */
export function lowestSodiumFood(): LowestSodiumRow | undefined {
  return lowestSodiumRanking().find((r) => r.item.category !== "drinks");
}

// ---------------------------------------------------------------------------
// Meal builder (/us/meal-builder)
// ---------------------------------------------------------------------------
// A "meal" is one main + one side + one drink, the same shape as the
// under-$5 example meals above. Only dishes with a verified price are
// used; calories are shown where verified and "Not verified" where not.
// Every total is a sum of midpoint reference prices (the average of each
// dish's listed price range), tax not included, and prices vary by
// location — the page states all of that plainly.

/** Categories that count as the "main" of a meal. Combos, party packs and
 *  desserts are not mains: a combo or party pack is already a whole meal,
 *  and a dessert is not a main course. Cross-listed categories
 *  (vegetarian-options, value-menu) are not listed either — UNIQUE_MENU_ITEMS
 *  already keeps each dish once, under its home category. */
export const MEAL_BUILDER_MAIN_CATEGORIES = [
  "tacos",
  "burritos",
  "quesadillas",
  "specialties",
  "crunchwraps",
  "chalupas",
  "nachos",
  "bowls",
  "breakfast",
] as const;

/** One dish as the meal builder sees it: name, midpoint price, calories. */
export interface MealBuilderDish {
  slug: string;
  name: string;
  category: string;
  /** Midpoint of the reference price range. */
  price: number;
  calories: number | null;
  vegetarian: boolean;
}

function toBuilderDish(item: MenuItem): MealBuilderDish | null {
  const price = midPrice(item);
  if (price == null) return null;
  return {
    slug: item.slug,
    name: item.name,
    category: item.category,
    price,
    calories: item.calories ?? null,
    vegetarian: item.vegetarian,
  };
}

/** Mains, sides and drinks with verified prices, for the meal builder. */
export function mealBuilderDishes(): {
  mains: MealBuilderDish[];
  sides: MealBuilderDish[];
  drinks: MealBuilderDish[];
} {
  const mains: MealBuilderDish[] = [];
  const sides: MealBuilderDish[] = [];
  const drinks: MealBuilderDish[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    const dish = toBuilderDish(item);
    if (!dish) continue;
    if ((MEAL_BUILDER_MAIN_CATEGORIES as readonly string[]).includes(item.category)) {
      mains.push(dish);
    } else if (item.category === "sides") {
      sides.push(dish);
    } else if (item.category === "drinks") {
      drinks.push(dish);
    }
  }
  const byPrice = (a: MealBuilderDish, b: MealBuilderDish) =>
    a.price - b.price || a.name.localeCompare(b.name);
  mains.sort(byPrice);
  sides.sort(byPrice);
  drinks.sort(byPrice);
  return { mains, sides, drinks };
}

/** One full meal: a main + a side + a drink that fit the budget. */
export interface MealBuilderCombo {
  main: MealBuilderDish;
  side: MealBuilderDish;
  drink: MealBuilderDish;
  /** Sum of the three midpoint reference prices. */
  total: number;
  /** Sum of the three calorie figures, or null when any dish has no
   *  verified calories — the page then shows "Not verified". */
  calories: number | null;
}

export interface MealBuilderResult {
  /** Combinations shown on the page (at most `limit`, best first). */
  combos: MealBuilderCombo[];
  /** How many combinations fit the budget in total. */
  totalCount: number;
  /** Cheapest possible full meal, or null when no meal can be built. */
  cheapestTotal: number | null;
}

/**
 * Every main + side + drink combination whose midpoint-price total is at
 * or under `budget`. Ranked most calories first (meals with a verified
 * calorie total first), then cheapest first, so the most filling cheap
 * meals come first. Only `limit` combinations are returned, but
 * `totalCount` reports how many fit in total.
 */
export function mealBuilderCombos(
  budget: number,
  options?: { vegetarianOnly?: boolean; limit?: number },
): MealBuilderResult {
  const limit = options?.limit ?? 12;
  const { mains, sides, drinks } = mealBuilderDishes();
  if (!Number.isFinite(budget) || budget <= 0) {
    return { combos: [], totalCount: 0, cheapestTotal: null };
  }
  const veg = options?.vegetarianOnly === true;
  const useMains = veg ? mains.filter((d) => d.vegetarian) : mains;
  const useSides = veg ? sides.filter((d) => d.vegetarian) : sides;
  const useDrinks = veg ? drinks.filter((d) => d.vegetarian) : drinks;
  const cheapestTotal =
    useMains.length > 0 && useSides.length > 0 && useDrinks.length > 0
      ? useMains[0].price + useSides[0].price + useDrinks[0].price
      : null;
  if (cheapestTotal == null) {
    return { combos: [], totalCount: 0, cheapestTotal };
  }
  const all: MealBuilderCombo[] = [];
  for (const main of useMains) {
    for (const side of useSides) {
      for (const drink of useDrinks) {
        const total = main.price + side.price + drink.price;
        if (total > budget) continue;
        const calories =
          main.calories != null && side.calories != null && drink.calories != null
            ? main.calories + side.calories + drink.calories
            : null;
        all.push({ main, side, drink, total, calories });
      }
    }
  }
  all.sort(
    (a, b) =>
      (b.calories ?? -1) - (a.calories ?? -1) ||
      a.total - b.total ||
      a.main.name.localeCompare(b.main.name),
  );
  return { combos: all.slice(0, limit), totalCount: all.length, cheapestTotal };
}

/** One party pack ranked by midpoint reference price per item in the pack. */
export interface GroupsRow {
  item: MenuItem;
  /** How many items the pack holds, counted from its listed contents. */
  itemsPerPack: number;
  /** Midpoint of the pack's reference price range. */
  price: number;
  /** Midpoint price divided by the number of items in the pack. */
  pricePerItem: number;
}

/**
 * How many items a party pack holds, counted from its contents as listed
 * on tacobell.com: each contents line starts with a number ("12 Crunchy
 * Taco") or names one item, so the count is the sum of those numbers.
 */
export function itemsPerPack(item: MenuItem): number {
  const contents = item.contents ?? [];
  if (contents.length === 0) return 0;
  let count = 0;
  for (const line of contents) {
    const match = line.match(/^(\d+)\s/);
    count += match ? parseInt(match[1], 10) : 1;
  }
  return count;
}

/**
 * Party packs ranked by midpoint reference price per item, cheapest first.
 * Only packs that hold food are ranked: the Drinks Party Pack holds four
 * medium fountain drinks and no food, so it is left out — comparing a
 * drink-only pack with food packs would not be a like-for-like comparison.
 * A pack is ranked only when its contents list the items it holds and it
 * has a verified price. Calories are not part of this ranking: Taco Bell
 * publishes party-pack calories as a range, not a single figure.
 */
export function groupsRanking(): GroupsRow[] {
  const rows: GroupsRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    if (item.category !== "party-packs") continue;
    const contents = item.contents ?? [];
    if (contents.length === 0) continue;
    if (contents.every((c) => /drink/i.test(c))) continue;
    const count = itemsPerPack(item);
    if (count <= 0) continue;
    const price = midPrice(item);
    if (price == null || price <= 0) continue;
    rows.push({ item, itemsPerPack: count, price, pricePerItem: price / count });
  }
  rows.sort(
    (a, b) =>
      a.pricePerItem - b.pricePerItem ||
      a.price - b.price ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

// ---------------------------------------------------------------------------
// Phase 1 programmatic SEO (added 2026-12-01): under-$3, cheapest by
// category, gluten-free, kids picks, meal deals under $10. All five are
// computed from the site's own already-verified data — no new external
// data, no estimates. Rankings use UNIQUE_MENU_ITEMS (one entry per
// dish), so a cross-listed dish is counted once, under its home entry.
// ---------------------------------------------------------------------------

/** Dishes whose LOWEST listed price is under $3, cheapest first. A dish
 *  counts on its priceMin, so a dish whose range straddles $3 (e.g.
 *  $2.69–$3.29) still appears here; the page states that plainly. */
export interface UnderThreeRow {
  item: MenuItem;
  price: number;
}
export function underThreeRanking(): UnderThreeRow[] {
  const rows: UnderThreeRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    if (item.priceMin == null || item.priceMin >= 3) continue;
    rows.push({ item, price: item.priceMin });
  }
  rows.sort(
    (a, b) => a.price - b.price || a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

/** The cheapest dish(es) in each category, by lowest listed price. Ties
 *  are kept together. Categories with no unique dish are skipped:
 *  vegetarian-options has none — every dish there is a cross-listing of a
 *  dish whose home category is elsewhere. */
export interface CheapestByCategoryRow {
  category: CategorySlug;
  items: MenuItem[];
  price: number;
}
export function cheapestByCategory(): CheapestByCategoryRow[] {
  const rows: CheapestByCategoryRow[] = [];
  for (const category of CATEGORIES) {
    const priced = UNIQUE_MENU_ITEMS.filter(
      (i) => i.category === category.slug && i.priceMin != null && i.onOfficialMenu !== false,
    );
    if (priced.length === 0) continue;
    const cheapest = Math.min(...priced.map((i) => i.priceMin as number));
    rows.push({
      category: category.slug,
      items: priced
        .filter((i) => i.priceMin === cheapest)
        .sort((a, b) => a.name.localeCompare(b.name)),
      price: cheapest,
    });
  }
  return rows;
}

/** Dishes with a verified allergen list that contains neither Gluten nor
 *  Wheat. This is a guide, not a guarantee: Taco Bell does not claim
 *  "gluten-free" for any of its food, and cross-contact is possible.
 *  Dishes WITHOUT verified allergen data (allergens: []) are excluded —
 *  an empty list means "not verified", never "contains no allergens". */
export function glutenFreeDishes(): MenuItem[] {
  return UNIQUE_MENU_ITEMS.filter(
    (i) =>
      i.onOfficialMenu !== false &&
      i.allergens.length > 0 &&
      !i.allergens.includes("Gluten") &&
      !i.allergens.includes("Wheat"),
  ).sort(
    (a, b) =>
      (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity) ||
      a.name.localeCompare(b.name),
  );
}

/** Dishes with verified allergen data (a non-empty list from Taco Bell's
 *  own nutrition table). */
export function countWithVerifiedAllergens(): number {
  return UNIQUE_MENU_ITEMS.filter((i) => i.allergens.length > 0).length;
}

/** Small, cheap, mild dishes that work well for kids — a picked list, not
 *  an official kids menu (Taco Bell US has none). Rules, all stated on the
 *  page: lowest listed price under $3, 400 calories or fewer, no
 *  spicy / Flamin' Hot / Diablo / Volcano in the name, and on the current
 *  official menu. Drinks are not ranked here. */
export function kidsDishes(): MenuItem[] {
  const spicy = /spicy|flamin|diablo|volcano|fiery|hot/i;
  const cats: CategorySlug[] = [
    "tacos",
    "burritos",
    "quesadillas",
    "specialties",
    "sides",
    "desserts",
  ];
  return UNIQUE_MENU_ITEMS.filter(
    (i) =>
      cats.includes(i.category) &&
      i.priceMin != null &&
      i.priceMin < 3 &&
      i.calories != null &&
      i.calories <= 400 &&
      !spicy.test(i.name) &&
      i.onOfficialMenu !== false,
  ).sort(
    (a, b) =>
      (a.priceMin as number) - (b.priceMin as number) ||
      a.name.localeCompare(b.name),
  );
}

/** Combos and party packs whose LOWEST listed price is under $10,
 *  cheapest first. A deal counts on its priceMin, so a deal whose range
 *  goes above $10 (e.g. $9.49–$10.79) still appears here; the page states
 *  that plainly. */
export interface MealDealRow {
  item: MenuItem;
  price: number;
}
export function mealDealsUnderTen(): MealDealRow[] {
  const rows: MealDealRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    if (item.category !== "combos" && item.category !== "party-packs") continue;
    if (item.priceMin == null || item.priceMin >= 10) continue;
    rows.push({ item, price: item.priceMin });
  }
  rows.sort(
    (a, b) => a.price - b.price || a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

// ---------------------------------------------------------------------------
// Batch 1A page expansion (added 2026-12-12): dairy-free guide and
// high-protein-low-calorie ranking. Same rules as every guide above:
// UNIQUE_MENU_ITEMS only, verified figures only, gaps stated plainly.
// ---------------------------------------------------------------------------

/** Dishes with a verified allergen list that does not contain Milk.
 *  A guide, not a guarantee: cross-contact is possible, and dishes
 *  WITHOUT verified allergen data (allergens: []) are excluded — an
 *  empty list means "not verified", never "contains no milk". */
export function dairyFreeDishes(): MenuItem[] {
  return UNIQUE_MENU_ITEMS.filter(
    (i) => i.onOfficialMenu !== false && i.allergens.length > 0 && !i.allergens.includes("Milk"),
  ).sort(
    (a, b) =>
      (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity) ||
      a.name.localeCompare(b.name),
  );
}

/** Protein density: verified protein grams per 100 verified calories. */
export interface HighProteinLowCalorieRow {
  item: MenuItem;
  protein: number;
  calories: number;
  /** Protein grams per 100 calories: protein / calories * 100. */
  proteinPer100Cal: number;
}

/**
 * Dishes ranked by protein per 100 calories, highest first. Only dishes
 * with BOTH a verified protein figure and a verified single calorie
 * figure are ranked — combos and party packs publish calorie ranges, so
 * they are left out, and the page states the counts plainly. No health
 * claims: this is protein density arithmetic only.
 */
export function highProteinLowCalorieRanking(): HighProteinLowCalorieRow[] {
  const rows: HighProteinLowCalorieRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    const protein = item.nutrition.protein;
    if (protein == null || item.calories == null || item.calories <= 0) continue;
    rows.push({
      item,
      protein,
      calories: item.calories,
      proteinPer100Cal: (protein / item.calories) * 100,
    });
  }
  rows.sort(
    (a, b) =>
      b.proteinPer100Cal - a.proteinPer100Cal ||
      b.protein - a.protein ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

// ---------------------------------------------------------------------------
// Highest calorie (/us/highest-calorie) and most sodium (/us/most-sodium)
// — Batch 2 curiosity rankings, added 2026-12-13. Same rules as the
// lowest-calorie / lowest-sodium rankings above: only dishes with a
// verified single figure are ranked, combos/boxes/party packs publish
// calorie ranges so they are not ranked, and the pages state the counts
// and exclusions plainly. No health claims anywhere.
// ---------------------------------------------------------------------------

/** Dishes ranked by verified calories, highest first. */
export interface HighestCalorieRow {
  item: MenuItem;
  calories: number;
}

export function highestCalorieRanking(): HighestCalorieRow[] {
  const rows: HighestCalorieRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    if (item.calories == null) continue;
    rows.push({ item, calories: item.calories });
  }
  rows.sort(
    (a, b) =>
      b.calories - a.calories ||
      (midPrice(a.item) ?? Infinity) - (midPrice(b.item) ?? Infinity) ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}

/**
 * Dishes ranked by verified sodium, highest first. Sodium is verified
 * only for the dishes filled from Taco Bell's Nutritionix table, so
 * dishes without a verified sodium figure are not ranked — the page
 * states the count plainly (countWithVerifiedSodium above).
 */
export interface MostSodiumRow {
  item: MenuItem;
  sodium: number;
}

export function mostSodiumRanking(): MostSodiumRow[] {
  const rows: MostSodiumRow[] = [];
  for (const item of UNIQUE_MENU_ITEMS) {
    if (item.onOfficialMenu === false) continue; // Jan 2027: rankings show current menu only
    const sodium = item.nutrition.sodium;
    if (sodium == null) continue;
    rows.push({ item, sodium });
  }
  rows.sort(
    (a, b) =>
      b.sodium - a.sodium ||
      (midPrice(a.item) ?? Infinity) - (midPrice(b.item) ?? Infinity) ||
      a.item.name.localeCompare(b.item.name),
  );
  return rows;
}
