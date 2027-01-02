// SEO helpers for the Taco Bell Menu guide.
//
// lib/site.ts is the single source of truth for SITE_NAME / SITE_URL.
// Do not present the site as live on a custom domain until one is bought:
// https://tacobellmenu.example is a placeholder.

import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "@/lib/site";
import type { MenuItem } from "@/lib/data/menu";
import type { UKMenuItem } from "@/lib/data/menu-uk";
import { CATEGORIES, canonicalSlug } from "@/lib/data/menu";
import { UK_CATEGORIES, ukCanonicalSlug } from "@/lib/data/menu-uk";
import { priceRangeLabel } from "@/lib/format";
import imageManifest from "@/lib/data/image-manifest.json";

export { SITE_NAME, SITE_URL, SITE_DESCRIPTION };

// ---------------------------------------------------------------------------
// Keyword-to-URL map
// ---------------------------------------------------------------------------
// One canonical URL per keyword cluster. No two clusters point at the same
// page as their primary target (except where the brief explicitly shares a
// page and distinguishes it by section/anchor), so pages do not compete
// with each other in search results.
//
// The brief lists 15 clusters but enumerates 16 keyword rows; all 16 are
// mapped below.

export interface KeywordMapping {
  /** The search phrase this cluster owns. */
  keyword: string;
  /** Canonical path on this site (no trailing slash). */
  canonicalPath: string;
  /** On-page section that answers the query, when it is a section of a page. */
  section?: string;
  /** Why this URL owns the cluster. */
  note: string;
}

export const KEYWORD_MAP: KeywordMapping[] = [
  {
    keyword: "Taco Bell Menu",
    canonicalPath: "/us",
    note: "Primary brand term. Owned by the US homepage, which introduces the full menu.",
  },
  {
    keyword: "Taco Bell Menu Prices",
    canonicalPath: "/us/menu",
    section: "prices",
    note: "Owned by the full menu directory; prices are shown per item with a reference-range note. No separate /us/menu/prices page, to avoid splitting the price topic.",
  },
  {
    keyword: "Taco Bell Calories",
    canonicalPath: "/us/nutrition",
    section: "calories",
    note: "Calorie figures live on the nutrition page, which owns all per-item calorie and nutrition data.",
  },
  {
    keyword: "Taco Bell Nutrition",
    canonicalPath: "/us/nutrition",
    note: "Primary nutrition term. Owned by the nutrition page (calories, macros, allergens).",
  },
  {
    keyword: "Taco Bell Breakfast Menu",
    canonicalPath: "/us/menu/breakfast",
    note: "Owned by the breakfast category page, including breakfast hours and availability notes.",
  },
  {
    keyword: "Taco Bell Value Menu",
    canonicalPath: "/us/deals",
    section: "value-menu",
    note: "Owned by the deals page, value-menu section. The current value range is the Luxe Value Menu.",
  },
  {
    keyword: "Taco Bell Dollar Menu",
    canonicalPath: "/us/deals",
    section: "value-menu",
    note: "Former name for the value range, now the Luxe Value Menu. Redirects in intent to the deals page value section; the page explains the name change.",
  },
  {
    keyword: "Taco Bell Combos",
    canonicalPath: "/us/menu/combos",
    note: "Owned by the combos category page.",
  },
  {
    keyword: "Taco Bell Deals",
    canonicalPath: "/us/deals",
    note: "Primary deals term. Owned by the deals page.",
  },
  {
    keyword: "Taco Bell Vegetarian Menu",
    canonicalPath: "/us/menu/vegetarian-options",
    note: "Owned by the vegetarian-options category page (vegetarian as served, plus swap guidance).",
  },
  {
    keyword: "Taco Bell Burrito Menu",
    canonicalPath: "/us/menu/burritos",
    note: "Owned by the burritos category page.",
  },
  {
    keyword: "Taco Bell Taco Menu",
    canonicalPath: "/us/menu/tacos",
    note: "Owned by the tacos category page.",
  },
  {
    keyword: "Taco Bell Drinks Menu",
    canonicalPath: "/us/menu/drinks",
    note: "Owned by the drinks category page.",
  },
  {
    keyword: "Taco Bell Menu With Prices",
    canonicalPath: "/us/menu",
    section: "prices",
    note: "Same intent as 'Taco Bell Menu Prices'. Owned by the full menu directory with its prices section.",
  },
  {
    keyword: "Taco Bell Menu Items",
    canonicalPath: "/us/menu",
    note: "Owned by the full menu directory / A–Z index of items.",
  },
  {
    keyword: "Taco Bell Allergen Information",
    canonicalPath: "/us/nutrition/allergens",
    note: "Owned by the dedicated allergen page. Moved from /us/nutrition (2026-11-20): the allergen page, not the nutrition overview, answers this query.",
  },
  {
    keyword: "Taco Bell Customization",
    canonicalPath: "/us/customise",
    note: "Owned by the customization guide (Fresco style, Supreme, protein swaps). Same intent as 'How to Customize Taco Bell'; both clusters point here.",
  },
  {
    keyword: "How to Customize Taco Bell",
    canonicalPath: "/us/customise",
    note: "Owned by the customization guide. Same intent as 'Taco Bell Customization'; both clusters point here.",
  },
  {
    keyword: "Taco Bell Breakfast",
    canonicalPath: "/us/menu/breakfast",
    note: "Short form of 'Taco Bell Breakfast Menu'. Same intent; both clusters point at the breakfast category page.",
  },
  {
    keyword: "Taco Bell Quesadillas",
    canonicalPath: "/us/menu/quesadillas",
    note: "Owned by the quesadillas category page.",
  },
  {
    keyword: "Taco Bell Nachos",
    canonicalPath: "/us/menu/nachos",
    note: "Owned by the nachos category page.",
  },
  {
    keyword: "Taco Bell Chalupas",
    canonicalPath: "/us/menu/chalupas",
    note: "Owned by the chalupas category page.",
  },
  {
    keyword: "Taco Bell Crunchwrap",
    canonicalPath: "/us/menu/crunchwraps",
    note: "Singular form of the category. Owned by the crunchwraps category page.",
  },
  {
    keyword: "Taco Bell Specialties",
    canonicalPath: "/us/menu/specialties",
    note: "Owned by the specialties category page.",
  },
  {
    keyword: "Taco Bell Prices",
    canonicalPath: "/us/menu",
    section: "prices",
    note: "Short form of 'Taco Bell Menu Prices' / 'Taco Bell Menu With Prices'. Same intent; all three clusters point at the full menu directory.",
  },
  {
    keyword: "Taco Bell Best Value",
    canonicalPath: "/us/best-value",
    note: "Owned by the best-value guide (2026-11-26): every dish ranked by verified calories per dollar.",
  },
  {
    keyword: "Taco Bell Lowest Calorie",
    canonicalPath: "/us/lowest-calorie",
    note: "Owned by the lowest-calorie guide (2026-11-26): every dish ranked by verified calories, lowest first.",
  },
  {
    keyword: "Taco Bell Highest Protein",
    canonicalPath: "/us/highest-protein",
    note: "Owned by the highest-protein guide (2026-11-26): dishes with verified protein ranked by protein per dollar.",
  },
  {
    keyword: "Taco Bell Vegetarian",
    canonicalPath: "/us/vegetarian-guide",
    note: "Owned by the vegetarian guide (2026-11-26): every vegetarian dish, grouped by category, with verified prices and calories.",
  },
  {
    keyword: "Taco Bell Best Breakfast Items",
    canonicalPath: "/us/breakfast-guide",
    note: "Owned by the breakfast guide (2026-11-26): all 12 breakfast dishes with verified prices and calories, served until 11:00 a.m. Renamed from 'Taco Bell Breakfast' (2026-11-26) so it no longer competes with the breakfast category page.",
  },
  {
    keyword: "Taco Bell Hours",
    canonicalPath: "/us/hours",
    note: "Owned by the hours page (2026-11-26): opening, closing, drive-thru and breakfast times, with the warning that hours vary by location.",
  },
  {
    keyword: "Taco Bell Delivery",
    canonicalPath: "/us/delivery",
    note: "Owned by the delivery page (2026-11-26): how to order, delivery partners verified on Taco Bell's own terms page, fees/minimums vary by location, and pickup as an alternative.",
  },
  {
    keyword: "Taco Bell Under $5",
    canonicalPath: "/us/under-5-dollars",
    note: "Owned by the under-$5 guide (2026-11-26): dishes under $5 cheapest first, plus full three-item meals under $5.",
  },
  {
    keyword: "Taco Bell Lowest Sodium",
    canonicalPath: "/us/lowest-sodium",
    note: "Owned by the lowest-sodium guide (2026-11-26): dishes ranked by verified sodium, lowest first.",
  },
  {
    keyword: "Taco Bell Menu Guides",
    canonicalPath: "/us/guides",
    note: "Owned by the guides hub (2026-11-26): index of all guide pages.",
  },
  {
    keyword: "Taco Bell Vegan Menu",
    canonicalPath: "/us/vegan-guide",
    note: "Owned by the vegan guide (2026-11-26): Taco Bell certifies no item as vegan, so the page is customization guidance built from vegetarian dishes and their listed options, not vegan claims.",
  },
  {
    keyword: "Taco Bell Secret Menu",
    canonicalPath: "/us/secret-menu",
    note: "Owned by the secret-menu page (2026-11-26): customization combinations built only from real menu items and their listed customization options; there is no official secret menu.",
  },
  {
    keyword: "Taco Bell Meal Builder",
    canonicalPath: "/us/meal-builder",
    note: "Owned by the meal builder (2026-11-26): enter a budget in dollars and see main + side + drink combinations that fit, built from verified prices.",
  },
  {
    keyword: "Taco Bell Menu Changes",
    canonicalPath: "/us/changes",
    note: "Owned by the changes log (2026-11-26): a dated list of every change to this site, with sources.",
  },
  {
    keyword: "Taco Bell vs Chipotle",
    canonicalPath: "/us/vs-chipotle",
    note: "Owned by the comparison page (2026-12-11): verified prices and preset-build calories from both chains; Chipotle publishes no national prices.",
  },
  {
    keyword: "Taco Bell Halal",
    canonicalPath: "/us/halal",
    note: "Owned by the halal page (2026-12-11): no halal certification is published for the US menu, so the page is a not-verified answer plus vegetarian ordering guidance.",
  },
  {
    keyword: "Taco Bell Keto Menu",
    canonicalPath: "/us/keto",
    note: "Owned by the keto page (2026-12-11): dishes ranked by verified carbs, lowest first; no dish is called keto.",
  },
  {
    keyword: "Taco Bell Discontinued Items",
    canonicalPath: "/us/discontinued",
    note: "Owned by the discontinued page (2026-12-11): items absent from the official menu in our own checks of 20 and 26 Nov and 1 Dec 2026; no discontinuation announcement is claimed.",
  },
  {
    keyword: "Taco Bell Dairy Free",
    canonicalPath: "/us/dairy-free",
    note: "Owned by the dairy-free guide (2026-12-12): dishes whose verified allergen list contains no Milk. The list is honestly short — Milk is in almost every verified allergen list — and absence from it means not verified, never confirmed dairy.",
  },
  {
    keyword: "High Protein Low Calorie Taco Bell",
    canonicalPath: "/us/high-protein-low-calorie",
    note: "Owned by the protein-density ranking (2026-12-12): verified protein per 100 verified calories. Distinct from 'Taco Bell Highest Protein' (protein per dollar) so the two rankings do not compete.",
  },
  {
    keyword: "Taco Bell Item Comparisons",
    canonicalPath: "/us/guides",
    note: "Cluster entry for the item-vs-item pages under /us/compare/<a>-vs-<b> (Batch 1A, 2026-12-12). Each pair page owns its own '[item] vs [item]' query through its title; this entry records the cluster so no category or guide page targets a pair query. The compare tool at /us/compare stays noindex.",
  },
  {
    keyword: "Taco Bell Rewards",
    canonicalPath: "/us/rewards",
    note: "Owned by the rewards explainer (2026-12-13): tiers, points and expiry from Taco Bell's official rewards page and FAQ, cited and dated. Informational only — no account features, joining happens on tacobell.com.",
  },
  {
    keyword: "Taco Bell Gift Cards",
    canonicalPath: "/us/gift-cards",
    note: "Owned by the gift-card explainer (2026-12-13): where cards are sold, minimums/maximums, redemption channels and balance routes from Taco Bell's official gift-card FAQ. No purchase or balance checker here — explain and link out only.",
  },
  {
    keyword: "Taco Bell New Items",
    canonicalPath: "/us/new-items",
    note: "Owned by the new-items tracker (2026-12-13), cluster 10 of the keyword map: what appeared or disappeared between our own dated checks of the official menu. No announcement is claimed; the discontinued page owns the removal cluster.",
  },
  {
    keyword: "Taco Bell Allergen Finder",
    canonicalPath: "/us/allergen-finder",
    note: "Owned by the allergen finder tool (2026-12-13): pick an allergen, see dishes whose verified allergen list does not contain it. Dishes without verified allergen data are shown as not verified, never as safe. The allergen guide at /us/nutrition/allergens keeps the full table.",
  },
  {
    keyword: "Taco Bell Sauces",
    canonicalPath: "/us/sauces",
    note: "Owned by the sauces page (2026-12-13): all 18 sauces, dips and packets ranked by calories, with the heat ladder. Sauce add-on prices also appear on the customization guide, which does not target this cluster.",
  },
  {
    keyword: "Taco Bell Catering",
    canonicalPath: "/us/catering",
    note: "Owned by the catering explainer (2026-12-13): no national catering menu exists, so the page covers party packs and group meals with reference prices. Distinct from 'Taco Bell Party Packs' below — watch in GSC for overlap between the two.",
  },
  {
    keyword: "Taco Bell Party Packs",
    canonicalPath: "/us/menu/party-packs",
    note: "Owned by the party-packs category page. The catering explainer answers the catering intent and links here; if GSC shows the explainer winning party-pack queries, differentiate its title/intro rather than merging.",
  },
  {
    keyword: "Taco Bell Highest Calorie",
    canonicalPath: "/us/highest-calorie",
    note: "Owned by the highest-calorie ranking (2026-12-13): dishes with a verified calorie figure, highest first. Mirror of 'Taco Bell Lowest Calorie'; the two pages cross-link and target opposite intents.",
  },
  {
    keyword: "Taco Bell Most Sodium",
    canonicalPath: "/us/most-sodium",
    note: "Owned by the most-sodium ranking (2026-12-13): dishes ranked by verified sodium, highest first. Mirror of 'Taco Bell Lowest Sodium'.",
  },
  {
    keyword: "Taco Bell Under $3",
    canonicalPath: "/us/under-3-dollars",
    note: "Owned by the under-$3 guide (2026-12-01). Nested inside the under-$5 intent — the deals family (deals / under-$3 / under-$5 / meal-deals-under-$10) is a cannibalisation watch group; each page keeps a distinct price ceiling in its title.",
  },
  {
    keyword: "Cheapest Taco Bell Items by Category",
    canonicalPath: "/us/cheapest-by-category",
    note: "Owned by the cheapest-by-category guide (2026-12-01): one cheapest dish per category. Distinct from 'Taco Bell Best Value' (calories per dollar across the whole menu) — watch pair in GSC.",
  },
  {
    keyword: "Taco Bell Gluten Free",
    canonicalPath: "/us/gluten-free",
    note: "Owned by the gluten-free guide (2026-12-01): dishes whose verified allergen list contains no Gluten or Wheat, framed as a guide not a guarantee. The allergen finder tool answers the interactive version of this intent.",
  },
  {
    keyword: "Taco Bell Kids Menu",
    canonicalPath: "/us/kids-menu",
    note: "Owned by the kids-menu page (2026-12-01): there is no official US kids menu, so the page lists small, cheap, mild picks and says so plainly.",
  },
  {
    keyword: "Taco Bell Meal Deals Under $10",
    canonicalPath: "/us/meal-deals-under-10-dollars",
    note: "Owned by the meal-deals guide (2026-12-01): combos, Luxe Boxes and party packs under $10. Part of the deals-family cannibalisation watch group.",
  },
  {
    keyword: "Taco Bell Menu by Country",
    canonicalPath: "/us/country",
    note: "Owned by the country chooser: US and UK sections, with other countries honestly marked not built yet.",
  },
  // --- Informational SEO batch (added 2026-12-18). ---
  {
    keyword: "Why Do Taco Bell Prices Vary",
    canonicalPath: "/us/prices-explained",
    note: "Owned by the US prices-explained page (2026-12-18): franchised pricing and reference-range method. Distinct from 'Taco Bell Menu Prices' (/us/menu), which owns the price list itself.",
  },
  {
    keyword: "Low Carb Taco Bell",
    canonicalPath: "/us/low-carb",
    note: "Owned by the low-carb ranking (2026-12-18): verified carb grams, drinks excluded. Distinct from 'Taco Bell Keto Menu' (/us/keto) — watch pair in GSC.",
  },
  {
    keyword: "Sugar Free Taco Bell Drinks",
    canonicalPath: "/us/sugar-free-drinks",
    note: "Owned by the sugar-free drinks page (2026-12-18): drinks with verified 0 g sugar. The drinks category keeps the unqualified drinks cluster.",
  },
  {
    keyword: "Taco Bell Meal Under 500 Calories",
    canonicalPath: "/us/meals-under-500-calories",
    note: "Owned by the meals-under-500 page (2026-12-18): main+side+drink combinations from single verified calorie figures, arithmetic shown.",
  },
  {
    keyword: "Taco Bell Family Meal",
    canonicalPath: "/us/family-meal-guide",
    note: "Owned by the family meal guide (2026-12-18): party packs compared for family orders. Distinct from 'Taco Bell Catering' and 'Taco Bell Party Packs' — watch group in GSC.",
  },
  {
    keyword: "Taco Bell UK Nutrition",
    canonicalPath: "/uk/nutrition-guide",
    note: "Owned by the UK nutrition guide (2026-12-18): official-table kcal/protein/salt coverage and lowest-calorie dishes.",
  },
  {
    keyword: "Taco Bell UK Allergens",
    canonicalPath: "/uk/allergen-guide",
    note: "Owned by the UK allergen guide (2026-12-18): declared-allergen counts from official ingredient statements, never a safety guarantee.",
  },
  {
    keyword: "Taco Bell UK Deals",
    canonicalPath: "/uk/deals",
    note: "Owned by the UK deals page (2026-12-18): cheapest dishes/meals by Just Eat Holborn delivery reference price. No promo codes. Distinct from 'Taco Bell UK Value Menu' category.",
  },
  // --- Programmatic SEO + competitor-intent batch (added 2026-12-25).
  // Competitor structure/intent only; volumes unknown, no tool connected.
  {
    keyword: "Taco Bell Vegetarian vs Vegan",
    canonicalPath: "/us/vegetarian-vs-vegan",
    note: "Owned by the vegetarian-vs-vegan explainer (2026-12-25): counts of Milk/Egg in verified allergen lists. Distinct from vegetarian guide (dish list) and vegan guide (customisation).",
  },
  {
    keyword: "Taco Bell Meal Under 800 Calories",
    canonicalPath: "/us/meals-under-800-calories",
    note: "Owned by the 501-800 calorie meal page (2026-12-25). The under-500 page keeps the lighter band so the two do not repeat.",
  },
  {
    keyword: "High Protein Taco Bell Under $5",
    canonicalPath: "/us/high-protein-under-5-dollars",
    note: "Owned by the budget-first protein ranking (2026-12-25): midpoint under $5, then total protein. Distinct from protein per dollar.",
  },
  {
    keyword: "Highest Protein Taco Bell by Category",
    canonicalPath: "/us/highest-protein-by-category",
    note: "Owned by the category protein anchors page (2026-12-25): one verified winner per category.",
  },
  {
    keyword: "Lowest Calorie Taco Bell by Category",
    canonicalPath: "/us/lowest-calorie-by-category",
    note: "Owned by the category lightest page (2026-12-25): one verified winner per category, distinct from full-menu lowest-calorie ranking.",
  },
  {
    keyword: "What to Order at Taco Bell First Time",
    canonicalPath: "/us/what-to-order-first-time",
    note: "Owned by the first-order-by-goal page (2026-12-25), competitor-intent gap. Computed picks only; no popularity claims without sales data.",
  },
  {
    keyword: "Taco Bell UK Highest Protein",
    canonicalPath: "/uk/highest-protein",
    note: "Owned by the UK protein ranking (2026-12-25): single verified protein figures only, variant ranges excluded from exact ranking.",
  },
  {
    keyword: "Taco Bell UK Vegetarian",
    canonicalPath: "/uk/vegetarian-guide",
    note: "Owned by the UK vegetarian guide (2026-12-25): every vegetarian dish across categories. The category page keeps the official six-dish section; watch pair in GSC.",
  },
  // --- UK clusters (added 2026-12-13 audit batch). UK pages own the
  // UK-qualified forms of each cluster; the unqualified forms stay with
  // the US pages above. hreflang (below) declares the pairing so the
  // two sections do not compete for the same query. ---
  {
    keyword: "Taco Bell UK Menu",
    canonicalPath: "/uk",
    note: "Owned by the UK homepage. UK counterpart of 'Taco Bell Menu' (/us); hreflang en-GB/en-US declares the pair.",
  },
  {
    keyword: "Taco Bell UK Menu Prices",
    canonicalPath: "/uk/menu",
    note: "Owned by the full UK menu directory, with reference prices labelled as Just Eat Holborn delivery prices. The prices-explained page answers why they are reference prices, not the price list itself — watch pair in GSC.",
  },
  {
    keyword: "Taco Bell UK Prices Explained",
    canonicalPath: "/uk/prices-explained",
    note: "Owned by the UK prices-explained page (2026-12-13): the reference-price method and coverage. Deliberately not targeting 'Taco Bell UK Menu Prices', which belongs to /uk/menu.",
  },
  {
    keyword: "Taco Bell UK Vegan",
    canonicalPath: "/uk/vegan-guide",
    note: "Owned by the UK vegan guide (2026-12-13): nothing is certified vegan and UK allergens are not verified, stated prominently. UK counterpart of 'Taco Bell Vegan Menu' (/us/vegan-guide); hreflang pair.",
  },
  {
    keyword: "Taco Bell UK Tacos",
    canonicalPath: "/uk/menu/tacos",
    note: "Owned by the UK tacos category page; hreflang pair with /us/menu/tacos.",
  },
  {
    keyword: "Taco Bell UK Burritos",
    canonicalPath: "/uk/menu/burritos",
    note: "Owned by the UK burritos category page; hreflang pair with /us/menu/burritos.",
  },
  {
    keyword: "Taco Bell UK Drinks",
    canonicalPath: "/uk/menu/drinks",
    note: "Owned by the UK drinks category page; hreflang pair with /us/menu/drinks.",
  },
  {
    keyword: "Taco Bell UK Value Menu",
    canonicalPath: "/uk/menu/value-menu",
    note: "Owned by the UK Cravings Value category page; hreflang pair with /us/menu/value-menu. The US deals page keeps the unqualified 'Taco Bell Value Menu' cluster.",
  },
  {
    keyword: "Taco Bell UK Vegetarian Menu",
    canonicalPath: "/uk/menu/vegetarian-cravings",
    note: "Owned by the UK Vegetarian category page; hreflang pair with /us/menu/vegetarian-options.",
  },
  {
    keyword: "Taco Bell UK Fries",
    canonicalPath: "/uk/menu/fries",
    note: "Owned by the UK fries category page. No US equivalent category (US fries sit in specialties/sides), so no hreflang pair.",
  },
  {
    keyword: "Taco Bell Quesarito",
    canonicalPath: "/us/item/quesarito",
    note: "January 2027 addition; owned by the Quesarito item page.",
  },
  {
    keyword: "Taco Bell Luxe Cravings Box",
    canonicalPath: "/us/item/luxe-cravings-box",
    note: "January 2027 box replacing Discovery/Supreme Luxe Boxes; owned by its item page.",
  },
  {
    keyword: "Taco Bell Chicken Enchilada Burrito",
    canonicalPath: "/us/item/chicken-enchilada-burrito",
    note: "January 2027 Luxe Value Menu addition; owned by its item page.",
  },
];

// Product-level guidance: individual dishes own "[Item name] Taco Bell
// price/calories" through their own item-page titles
// ("${item.name} — Taco Bell Price & Calories"). Do NOT create
// competing category clusters for individual items: a category page must
// never target a single dish's name as its primary keyword.

/** Look up the canonical path for a keyword cluster (case-insensitive). */
export function canonicalPathFor(keyword: string): string | undefined {
  const found = KEYWORD_MAP.find(
    (entry) => entry.keyword.toLowerCase() === keyword.trim().toLowerCase()
  );
  return found?.canonicalPath;
}

/** Absolute canonical URL for a path on this site. */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}


// ---------------------------------------------------------------------------
// hreflang pairing (US <-> UK)
// ---------------------------------------------------------------------------
// Explicit pairs of pages that genuinely are each other's localized
// equivalent. Only these pages emit hreflang (en-US / en-GB / x-default);
// a page with no real counterpart emits none, because a wrong pairing is
// worse than none. Canonicals stay self-referencing on both sides, and
// x-default points at the US version (the primary market).
//
// Category pairs are the categories that truly correspond. US
// quesadillas / crunchwraps / chalupas / nachos / bowls / breakfast have
// no UK category (those dishes sit in UK Specialities or do not exist in
// the UK), and UK crispy-chicken / fries / fan-favourites have no US
// category, so they are deliberately unpaired. Combos<->Meals and
// Party Packs<->Groups are functional equivalents (main+side+drink
// bundles; sharing packs).
//
// Item pairs are the 15 dishes whose canonical slug exists in BOTH
// catalogues (checked against lib/data/menu.ts and menu-uk.ts,
// 2026-12-13). Cross-listed copies (veg-/value-/fan- slugs) never emit
// hreflang: their canonical points at the home item page, and hreflang
// must reference canonical URLs only.

export interface HreflangPair {
  us: string;
  uk: string;
}

const SHARED_ITEM_SLUGS = [
  "black-beans",
  "caramel-apple-empanada",
  "chalupa-supreme",
  "cheese-quesadilla",
  "cheesy-gordita-crunch",
  "cheesy-roll-up",
  "cinnamon-twists",
  "crunchwrap-supreme",
  "crunchy-taco",
  "crunchy-taco-supreme",
  "diet-pepsi",
  "nacho-cheese-sauce",
  "pepsi",
  "soft-taco",
  "soft-taco-supreme",
];

export const HREFLANG_PAIRS: HreflangPair[] = [
  { us: "/us", uk: "/uk" },
  { us: "/us/menu", uk: "/uk/menu" },
  { us: "/us/vegan-guide", uk: "/uk/vegan-guide" },
  { us: "/us/menu/tacos", uk: "/uk/menu/tacos" },
  { us: "/us/menu/burritos", uk: "/uk/menu/burritos" },
  { us: "/us/menu/specialties", uk: "/uk/menu/specialities" },
  { us: "/us/menu/sides", uk: "/uk/menu/sides" },
  { us: "/us/menu/desserts", uk: "/uk/menu/dessert" },
  { us: "/us/menu/drinks", uk: "/uk/menu/drinks" },
  { us: "/us/menu/vegetarian-options", uk: "/uk/menu/vegetarian-cravings" },
  { us: "/us/menu/combos", uk: "/uk/menu/meals" },
  { us: "/us/menu/value-menu", uk: "/uk/menu/value-menu" },
  { us: "/us/menu/party-packs", uk: "/uk/menu/groups" },
  ...SHARED_ITEM_SLUGS.map((slug) => ({
    us: `/us/item/${slug}`,
    uk: `/uk/item/${slug}`,
  })),
];

/**
 * hreflang alternates for a page path, or undefined when the page has no
 * genuine US/UK counterpart. Both members of a pair return the same
 * three entries (reciprocal, as Google requires), with x-default on the
 * US version.
 */
export function hreflangAlternates(
  path: string
): Record<string, string> | undefined {
  const pair = HREFLANG_PAIRS.find((p) => p.us === path || p.uk === path);
  if (!pair) return undefined;
  return {
    "en-US": absoluteUrl(pair.us),
    "en-GB": absoluteUrl(pair.uk),
    "x-default": absoluteUrl(pair.us),
  };
}

// ---------------------------------------------------------------------------
// Page metadata
// ---------------------------------------------------------------------------

/**
 * Default social preview image (og:image / twitter:image — the picture
 * shown when a link is shared on social media or in a messaging app).
 * An original AI-generated illustration already on the site, never an
 * official Taco Bell photo or logo.
 */
export const DEFAULT_OG_IMAGE = "/images/items/crunchwrap-supreme.jpg";

export interface PageMetadataOptions {
  /** Page title without the site-name suffix (it is appended automatically). */
  title: string;
  /**
   * Full title used exactly as given, with NO site-name suffix appended.
   * Use only when a page's title must not carry the "| Taco Bell Menu"
   * template suffix (e.g. the homepage, whose title already contains the
   * site name). When set, it is also used for og:title / twitter:title.
   */
  absoluteTitle?: string;
  /** Unique meta description, 120–160 characters where possible. */
  description: string;
  /** Path of the page, e.g. "/us/menu". Used for the canonical URL. */
  path: string;
  /** Keywords for the metadata keywords field (not for stuffing). */
  keywords?: string[];
  /**
   * Override for the canonical URL (and og:url) when a page is a near-copy
   * of another page: the canonical points at the main page while the page
   * itself stays live at its own URL. Used by veg-/value- cross-listed
   * item pages (2026-11-26): their canonical is the home-category item
   * page. When omitted, the canonical is the page's own `path`.
   */
  canonicalPath?: string;
  /**
   * Preview image path, e.g. "/images/items/crunchwrap-supreme.jpg".
   * Defaults to DEFAULT_OG_IMAGE. Item pages pass their own item image.
   */
  image?: string;
  /**
   * Open Graph locale, e.g. "en_US" (default) or "en_GB" for UK pages.
   * US pages keep the default; UK pages pass "en_GB".
   */
  locale?: string;
}

/**
 * Build Next.js Metadata for a page: title, description, canonical URL and
 * Open Graph tags. Every page on the site should use this so canonicals and
 * social tags stay consistent.
 *
 * NOTE: return `title` WITHOUT the site-name suffix. The root layout sets a
 * title template ("%s | Taco Bell Menu"), so Next.js appends the suffix
 * once. Appending it here too produced a doubled
 * "... | Taco Bell Menu | Taco Bell Menu" (fixed 2026-11-20).
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  canonicalPath,
  locale = "en_US",
}: PageMetadataOptions): Metadata {
  // The canonical URL (and og:url) is the page's own URL, unless a
  // canonicalPath override is given for a near-copy page.
  const url = absoluteUrl(canonicalPath ?? path);
  const imageUrl = absoluteUrl(image);
  // hreflang only on the canonical page itself: a cross-listed copy
  // (canonicalPath override) must not declare alternates for a URL that
  // canonicalises elsewhere.
  const languages =
    canonicalPath === undefined || canonicalPath === path
      ? hreflangAlternates(path)
      : undefined;
  // The rendered <title> is the template suffix applied to `title`, or the
  // absolute title when one is given. og:title / twitter:title must match
  // that rendered title exactly.
  // Suffix trim (2026-12-13 audit): when the title already contains
  // "Taco Bell" and the "| Taco Bell Menu" suffix would push it past the
  // ~60 characters Google displays, the suffix is redundant and dropped.
  // Titles without the brand keep the suffix for context.
  const dropSuffix =
    !absoluteTitle &&
    title.includes("Taco Bell") &&
    `${title} | ${SITE_NAME}`.length > 60;
  const fullTitle = absoluteTitle ?? (dropSuffix ? title : `${title} | ${SITE_NAME}`);
  return {
    title: absoluteTitle || dropSuffix ? { absolute: fullTitle } : title,
    description,
    keywords,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale,
      images: [
        {
          url: imageUrl,
          // Real dimensions from the image manifest (144 items are
          // 1920x1280, 8 are 1600x1600); omitted when unknown.
          ...(() => {
            const slug = image.match(/\/images\/items\/([^./]+)\.jpg$/)?.[1];
            const dims = slug
              ? (imageManifest as Record<string, { width: number; height: number }>)[slug]
              : undefined;
            return dims ? { width: dims.width, height: dims.height } : {};
          })(),
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

/**
 * Keep only the "number cal" or "low–high cal" part of a published calorie
 * range, dropping trailing notes such as "depending on drink". A
 * "per taco" / "per item" qualifier is kept — dropping it would misstate
 * a party pack's calories as the whole pack's (2026-12-15 CTR batch).
 */
function cleanCalorieRange(range: string): string {
  const match = range.match(/^([\d,]+(?:\s*[–-]\s*[\d,]+)?\s*cal(?:\s+per\s+\w+)?)/);
  return match ? match[1] : range;
}


/**
 * Lengthen a short meta description with factual additions (each a full
 * sentence fragment ending in a period) until it reaches the 130–160
 * character range search engines display. Additions are appended in
 * order only while the result stays within 160 characters; nothing is
 * truncated mid-sentence and no claim is added that the caller did not
 * supply from verified data.
 */
export function padDescription(description: string, additions: string[]): string {
  let result = description.trim();
  for (const addition of additions) {
    if (result.length >= 130) break;
    const candidate = `${result} ${addition.trim()}`;
    if (candidate.length <= 160) result = candidate;
  }
  return result;
}

/**
 * Pick the best meta description from candidate wordings of decreasing
 * richness: the first that lands in the 130–160 display range, else the
 * longest that fits within 160, else the shortest candidate.
 */
function pickDescription(candidates: string[]): string {
  const inRange = candidates.find((c) => c.length >= 130 && c.length <= 160);
  if (inRange) return inRange;
  const fitting = candidates.filter((c) => c.length <= 160);
  if (fitting.length > 0) {
    return fitting.reduce((a, b) => (b.length > a.length ? b : a));
  }
  return candidates[candidates.length - 1];
}

/**
 * Meta description for an item page, generated from the item's own verified
 * data: name, calories (number, published range, or an honest "not
 * verified" note) and reference price range. Always under 160 characters —
 * a shorter tail is used for the longest names. Never invents a number.
 *
 * `qualifier` is the short category label of a cross-listed copy
 * ("Vegetarian" / "Value Menu"): the copy's description then differs from
 * the home page's, so no two pages share a meta description.
 */
export function itemMetaDescription(item: MenuItem, qualifier?: string): string {
  const name = qualifier ? `${item.name} (${qualifier})` : item.name;
  const calText =
    item.calories != null
      ? `${item.calories} cal`
      : item.calorieRange?.startsWith("Not verified")
        ? "calories depend on customization"
        : item.calorieRange
          ? cleanCalorieRange(item.calorieRange)
          : "Calories not verified";
  const priceText = item.priceMin != null ? priceRangeLabel(item) : "Price not verified";
  // CTR wording (2026-12-15): brand + price first, matching how people
  // search ("discovery luxe box" price queries). When the price is not
  // verified the calorie figure leads instead, so the snippet never opens
  // with a missing number.
  const base =
    item.priceMin != null
      ? `${name} at Taco Bell — ${priceText}, ${calText}.`
      : `${name} at Taco Bell — ${calText}. Price not verified.`;
  // Enrichment facts, all from this item's own verified data (2026-12-13
  // audit: 176 descriptions were under 110 characters). Category and
  // vegetarian status are always known; protein only when verified.
  const categoryName =
    CATEGORIES.find((c) => c.slug === item.category)?.name ?? item.category;
  const facts = [
    `Listed under ${categoryName} on the US Taco Bell menu`,
    item.vegetarian ? "listed as vegetarian" : "not listed as vegetarian",
    ...(item.nutrition.protein != null
      ? [`${item.nutrition.protein}g protein`]
      : []),
  ];
  const factSentence = (count: number) =>
    count > 0 ? ` ${facts.slice(0, count).join(", ")}.` : "";
  return pickDescription([
    `${base}${factSentence(3)} What's inside, nutrition and allergens inside. Prices vary by location.`,
    `${base}${factSentence(3)} Reference prices vary by location; nutrition and allergens inside.`,
    `${base}${factSentence(3)} Reference prices vary by location.`,
    `${base}${factSentence(2)} Reference prices vary by location; nutrition, allergens and customization options inside.`,
    `${base}${factSentence(2)} Reference prices and calories for the US Taco Bell menu.`,
    `${base}${factSentence(2)} Reference prices vary by location; nutrition and allergens inside.`,
    `${base}${factSentence(2)} Reference prices vary by location.`,
    `${base}${factSentence(1)} Reference prices vary by location; nutrition, allergens and customization options inside.`,
    `${base}${factSentence(1)} Reference prices and calories for the US Taco Bell menu.`,
    `${base}${factSentence(2)} Prices vary by location; nutrition inside.`,
    `${base}${factSentence(1)} Reference prices vary by location; nutrition and allergens inside.`,
    `${base} Reference prices vary by location; nutrition, allergens and customization options inside.`,
    `${base} Prices vary by location; nutrition, allergens and ingredients inside.`,
    `${base} Reference prices vary by location; see nutrition and allergens inside.`,
    `${base} Reference prices and calories for the US Taco Bell menu.`,
    `${base} Prices and calories, US Taco Bell.`,
  ]);
}

/**
 * Alt text for an item photo, generated from the item's own data: the dish
 * name plus a short visual phrase for the dish type. The photos are
 * illustrations, and their exact contents were not inspected one by one,
 * so the phrase is deliberately generic ("a burrito on a plain
 * background") — it describes the dish type, never ingredients or details
 * that may not be visible in the photo. Nothing is invented.
 */
export function itemImageAlt(item: MenuItem): string {
  const phraseByCategory: Record<string, string> = {
    tacos: "a taco on a plain background",
    burritos: "a burrito on a plain background",
    quesadillas: "a quesadilla on a plain background",
    specialties: "a dish on a plain background",
    crunchwraps: "a grilled wrap on a plain background",
    chalupas: "a chalupa on a plain background",
    nachos: "a serving of nachos on a plain background",
    bowls: "a bowl on a plain background",
    breakfast: "a breakfast dish on a plain background",
    sides: "a side dish on a plain background",
    desserts: "a dessert on a plain background",
    drinks: "a drink on a plain background",
    "vegetarian-options": "a vegetarian dish on a plain background",
    combos: "a combo meal on a plain background",
    "value-menu": "a value-menu dish on a plain background",
    "party-packs": "a party pack on a plain background",
  };
  const phrase = phraseByCategory[item.category] ?? "a dish on a plain background";
  // The label travels with the image itself (2027-01-01 audit): alt text
  // states plainly that this is an AI-generated illustration, matching
  // the visible caption on item pages and listing pages.
  return `${item.name}, ${phrase} — original AI-generated illustration`;
}

// ---------------------------------------------------------------------------
// JSON-LD builders
// ---------------------------------------------------------------------------
// Only use these where the page actually has the matching content:
//  - WebPage on every content page.
//  - BreadcrumbList where the page shows breadcrumbs.
//  - FAQPage only on pages that actually render a visible FAQ.
// Never add ratings, reviews, prices-as-offers or any other structured data
// the page does not honestly support.

export interface JsonLdWebPageOptions {
  path: string;
  title: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  /** Language tag, e.g. "en-US" (default) or "en-GB" for UK pages. */
  inLanguage?: string;
}

export function buildWebPageJsonLd({
  path,
  title,
  description,
  datePublished,
  dateModified,
  inLanguage = "en-US",
}: JsonLdWebPageOptions): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: absoluteUrl(path),
    inLanguage,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildFaqJsonLd(faqs: FaqEntry[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Verified calorie text for MenuItem schema, or null when unverified.
 * Single figure first; otherwise a verified published range (the same
 * range the page visibly shows), never a "Not verified" value.
 */
function verifiedCaloriesText(item: MenuItem | UKMenuItem): string | null {
  if (item.calories != null) return `${item.calories} calories`;
  const range = item.calorieRange?.trim();
  if (!range || range.startsWith("Not verified")) return null;
  const match = range.match(/^([\d,]+)(?:\s*[\u2013-]\s*([\d,]+))?\s*(?:cal|kcal)\b/);
  if (!match) return null;
  return match[2] ? `${match[1]}-${match[2]} calories` : `${match[1]} calories`;
}

/**
 * MenuItem structured data for an item page. "MenuItem" is the schema.org
 * type for a single dish on a restaurant menu (a "Product" would imply
 * something sold online, which this is not — the site takes no orders).
 *
 * Emitted on EVERY item page (27 Dec 2026 technical batch): name,
 * description, image and URL are always visible on the page. The
 * NutritionInformation node is included only where a verified calorie
 * figure or verified published range exists — never estimated, never
 * "Not verified".
 *
 * No "offers" block: this site sells nothing and takes no orders, so an
 * Offer with prices would falsely imply commerce. Reference prices stay
 * visible on the page itself, labelled as varying by location.
 */
export function buildMenuItemJsonLd(item: MenuItem): Record<string, unknown> {
  const calories = verifiedCaloriesText(item);
  return {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description: item.description,
    image: absoluteUrl(`/images/items/${canonicalSlug(item)}.jpg`),
    url: absoluteUrl(`/us/item/${canonicalSlug(item)}`),
    ...(calories
      ? { nutrition: { "@type": "NutritionInformation", calories } }
      : {}),
  };
}

/**
 * Keep only the "number kcal" or "low–high kcal" part of a published UK
 * calorie range, dropping trailing notes such as "(depends on filling)".
 */
function cleanUKCalorieRange(range: string): string {
  const match = range.match(/^([\d,]+(?:\s*[–-]\s*[\d,]+)?\s*kcal)/);
  return match ? match[1] : range;
}

/**
 * Meta description for a UK item page, generated from the item's own
 * verified data — same rules as itemMetaDescription, but with kcal and
 * pounds and the UK menu as the tail. Always under 160 characters.
 *
 * `qualifier` is the short category label of a cross-listed copy
 * ("Fan Favourite" / "Vegetarian" / "Value Menu"): the copy's description
 * then differs from the home page's, so no two pages share one.
 */
export function ukItemMetaDescription(item: UKMenuItem, qualifier?: string): string {
  const name = qualifier ? `${item.name} (${qualifier})` : item.name;
  const calText =
    item.calories != null
      ? `${item.calories} kcal`
      : item.calorieRange?.startsWith("Not verified")
        ? "calories depend on filling"
        : item.calorieRange
          ? cleanUKCalorieRange(item.calorieRange)
          : "Calories not verified";
  const priceText = item.priceMin != null ? priceRangeLabel(item) : "Price not verified";
  const base = `${name} — ${calText}, ${priceText}.`;
  // Same enrichment as the US template, from this item's own data. UK
  // protein is unverified across the catalogue, so it is only included
  // if a verified figure ever appears. Prices stay labelled reference
  // prices (Just Eat Holborn delivery prices, not in-store prices).
  const categoryName =
    UK_CATEGORIES.find((c) => c.slug === item.category)?.name ?? item.category;
  const facts = [
    `Listed under ${categoryName} on the UK Taco Bell menu`,
    item.vegetarian ? "listed as vegetarian" : "not listed as vegetarian",
    ...(item.nutrition.protein != null
      ? [`${item.nutrition.protein}g protein`]
      : []),
  ];
  const factSentence = (count: number) =>
    count > 0 ? ` ${facts.slice(0, count).join(", ")}.` : "";
  return pickDescription([
    `${base}${factSentence(3)} Reference prices vary by location; nutrition inside.`,
    `${base}${factSentence(3)} Reference prices vary by location.`,
    `${base}${factSentence(2)} Reference prices vary by location; nutrition and vegetarian status inside.`,
    `${base}${factSentence(2)} Reference prices and calories for the UK Taco Bell menu.`,
    `${base}${factSentence(2)} Reference prices vary by location; nutrition inside.`,
    `${base}${factSentence(2)} Reference prices vary by location.`,
    `${base}${factSentence(1)} Reference prices vary by location; nutrition and vegetarian status inside.`,
    `${base}${factSentence(1)} Reference prices and calories for the UK Taco Bell menu.`,
    `${base}${factSentence(2)} Prices vary by location; nutrition inside.`,
    `${base}${factSentence(1)} Reference prices vary by location; nutrition inside.`,
    `${base} Reference prices vary by location; nutrition and vegetarian status inside.`,
    `${base} Reference prices and calories for the UK Taco Bell menu.`,
    `${base} Prices and calories, UK Taco Bell.`,
  ]);
}

/**
 * MenuItem structured data for a UK item page. Same rule as the US
 * version: emitted on every UK item page, NutritionInformation only
 * where verified. UK pages have no item photos, so no image field.
 * No "offers" block, same as the US version: the site sells nothing.
 */
export function buildUKMenuItemJsonLd(item: UKMenuItem): Record<string, unknown> {
  const calories = verifiedCaloriesText(item);
  return {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description: item.description,
    url: absoluteUrl(`/uk/item/${ukCanonicalSlug(item)}`),
    ...(calories
      ? { nutrition: { "@type": "NutritionInformation", calories } }
      : {}),
  };
}

// ---------------------------------------------------------------------------
// ItemList + WebApplication structured data (2026-12-13 audit batch)
// ---------------------------------------------------------------------------

export interface ItemListEntry {
  name: string;
  path: string;
}

/**
 * ItemList for a page that visibly lists items (category pages, menu
 * directory, ranking guides). Callers must pass only items actually
 * visible on the page, in visible order — schema must never list
 * anything the visitor cannot see. No ratings, prices or offers: each
 * entry is a plain name + URL ListItem.
 */
export function buildItemListJsonLd(options: {
  name: string;
  path: string;
  items: ItemListEntry[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: options.name,
    url: absoluteUrl(options.path),
    numberOfItems: options.items.length,
    itemListElement: options.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

/**
 * WebApplication for the site's real interactive tools (meal builder,
 * allergen finder, compare tool). The tools run in the browser on the
 * site's own verified data and are free to use; no "offers" block is
 * added — this site sells nothing, and an Offer would imply commerce.
 */
export function buildWebApplicationJsonLd(options: {
  name: string;
  path: string;
  description: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: options.name,
    url: absoluteUrl(options.path),
    description: options.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}
