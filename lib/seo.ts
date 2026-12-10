// SEO helpers for the Taco Bell Menu guide.
//
// lib/site.ts is the single source of truth for SITE_NAME / SITE_URL.
// Do not present the site as live on a custom domain until one is bought:
// https://tacobellmenu.example is a placeholder.

import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "@/lib/site";
import type { MenuItem } from "@/lib/data/menu";
import type { UKMenuItem } from "@/lib/data/menu-uk";
import { canonicalSlug } from "@/lib/data/menu";
import { ukCanonicalSlug } from "@/lib/data/menu-uk";
import { priceRangeLabel } from "@/lib/format";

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
  // The rendered <title> is the template suffix applied to `title`, or the
  // absolute title when one is given. og:title / twitter:title must match
  // that rendered title exactly.
  const fullTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale,
      images: [{ url: imageUrl }],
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
 * range, dropping trailing notes such as "depending on drink".
 */
function cleanCalorieRange(range: string): string {
  const match = range.match(/^([\d,]+(?:\s*[–-]\s*[\d,]+)?\s*cal)/);
  return match ? match[1] : range;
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
  const tail = "Reference prices and calories for the US Taco Bell menu.";
  const full = `${name} — ${calText}, ${priceText}. ${tail}`;
  if (full.length <= 160) return full;
  const shortTail = "Prices and calories, US Taco Bell.";
  return `${name} — ${calText}, ${priceText}. ${shortTail}`;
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
  return `${item.name}, ${phrase}`;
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
 * MenuItem structured data for an item page. "MenuItem" is the schema.org
 * type for a single dish on a restaurant menu (a "Product" would imply
 * something sold online, which this is not — the site takes no orders).
 *
 * Only call this when BOTH the price and a single calorie figure are
 * verified (priceMin != null and calories != null). Where either is
 * unverified — a price with only a calorie range, a calorie figure with
 * no verified price, or neither — the item page gets NO MenuItem block
 * at all: a range or a "Not verified" value must never go into schema.
 * The price is the verified reference range (lowPrice/highPrice in USD);
 * calories are the single verified figure, as "530 calories".
 */
export function buildMenuItemJsonLd(item: MenuItem): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description: item.description,
    image: absoluteUrl(`/images/items/${canonicalSlug(item)}.jpg`),
    url: absoluteUrl(`/us/item/${canonicalSlug(item)}`),
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      lowPrice: item.priceMin,
      highPrice: item.priceMax,
    },
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${item.calories} calories`,
    },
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
  const tail = "Reference prices and calories for the UK Taco Bell menu.";
  const full = `${name} — ${calText}, ${priceText}. ${tail}`;
  if (full.length <= 160) return full;
  const shortTail = "Prices and calories, UK Taco Bell.";
  return `${name} — ${calText}, ${priceText}. ${shortTail}`;
}

/**
 * MenuItem structured data for a UK item page. Same rule as the US
 * version: only call when BOTH the price and a single calorie figure are
 * verified. UK pages have no item photos, so there is no image field;
 * the price is in GBP and the URL is the /uk/item/ page.
 */
export function buildUKMenuItemJsonLd(item: UKMenuItem): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: item.name,
    description: item.description,
    url: absoluteUrl(`/uk/item/${ukCanonicalSlug(item)}`),
    offers: {
      "@type": "Offer",
      priceCurrency: "GBP",
      lowPrice: item.priceMin,
      highPrice: item.priceMax,
    },
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${item.calories} calories`,
    },
  };
}
