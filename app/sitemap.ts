import type { MetadataRoute } from "next";
import { MENU_ITEMS, UNIQUE_MENU_ITEMS, CATEGORIES, getItemsByCategory } from "@/lib/data/menu";
import { VS_PAIRS } from "@/lib/vs-pairs";
import { UK_MENU_ITEMS, UNIQUE_UK_MENU_ITEMS, UK_CATEGORIES, getUKItemsByCategory } from "@/lib/data/menu-uk";
import { latestVerified } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

// Dynamic sitemap for the Taco Bell Menu guide (US + UK).
// No /ca/ or /in/ URLs: those regions are out of scope at launch.
//
// lastmod (last-modified date) rules — real dates only, never the build
// time (2026-11-26): a sitemap that stamps every page with "today" tells
// search engines nothing, and goes stale the moment the build finishes.
//   - Item pages: the item's own lastUpdated (2026-11-20 for the original
//     price/calorie verification; 2026-11-26 for the 109 items whose
//     nutrition and allergens were filled from Nutritionix that day).
//   - Category, home, menu, nutrition and deals pages: the most recent
//     verification date of the items they list.
//   - Allergen guide: 2026-11-26, when its content was rewritten for the
//     Nutritionix fill. Customize guide and the trust pages (About,
//     Contact, Privacy, Terms, Disclaimer, Editorial Policy, Data
//     Accuracy): 2026-11-20, the "Last updated" date printed on the
//     pages themselves.
// changefreq and priority were removed (2026-11-26): search engines
// ignore them, and they added nothing but noise.
//   /us/search is intentionally NOT listed: it is noindex (search results
//   pages should not be indexed), so it must not appear in the sitemap.
//
// Data contract (verified against lib/data/menu.ts, 2026-11-20, and
// lib/data/menu-uk.ts, 2026-11-30):
//   CATEGORIES: Array<{ slug: CategorySlug; name: string; shortDescription: string }>
//   MENU_ITEMS: Array<MenuItem> with slug, category: CategorySlug,
//     lastUpdated: string (ISO date). Item pages live at /us/item/[slug].
//   UK_CATEGORIES / UK_MENU_ITEMS: the same shapes for the UK catalogue.
//     UK item pages live at /uk/item/[slug]. UK lastmod is 2026-11-30,
//     the date the UK data was verified (prices: Just Eat, Taco Bell
//     Holborn, seen 30 Nov 2026; calories: the official UK Nutritionix
//     table).
//   Cross-listed copies (US veg-/value-, UK fan-/veg-/value- slugs) are
//     EXCLUDED (2026-12-13 audit fix): their canonical points at the home
//     item page, so listing them here only wastes crawl and manual
//     indexing quota. The copy pages stay live for category browsing;
//     only the unique-dish lists (UNIQUE_MENU_ITEMS /
//     UNIQUE_UK_MENU_ITEMS) are sitemapped. Sitemap total: 345 URLs.

/** Last-change date for a content page, from its own printed date. */
const CONTENT_LAST_UPDATED = "2026-11-20";

export default function sitemap(): MetadataRoute.Sitemap {
  // Most recent verification date across the whole menu, e.g. "2026-11-20".
  const menuUpdated = latestVerified(MENU_ITEMS) ?? CONTENT_LAST_UPDATED;
  // UK data was all verified on one day: 2026-11-30.
  // UK pages changed 2026-12-15 (official nutrition/allergen adoption)
  // even though item verificationDate stayed 2026-11-30.
  const ukLatest = latestVerified(UK_MENU_ITEMS) ?? "2026-11-30";
  const ukUpdated = ukLatest > "2026-12-15" ? ukLatest : "2026-12-15";

  const staticPages: Array<{ path: string; lastModified: string }> = [
    { path: "/us", lastModified: menuUpdated },
    { path: "/us/menu", lastModified: menuUpdated },
    { path: "/uk", lastModified: ukUpdated },
    { path: "/uk/menu", lastModified: ukUpdated },
    { path: "/us/deals", lastModified: menuUpdated },
    { path: "/us/nutrition", lastModified: menuUpdated },
    { path: "/us/nutrition/allergens", lastModified: "2026-11-26" },
    { path: "/us/customise", lastModified: CONTENT_LAST_UPDATED },
    // Guide pages (data-driven rankings, added 2026-11-26): lastmod is
    // the date the pages were created.
    { path: "/us/best-value", lastModified: "2026-11-26" },
    { path: "/us/lowest-calorie", lastModified: "2026-11-26" },
    { path: "/us/highest-protein", lastModified: "2026-11-26" },
    { path: "/us/vegetarian-guide", lastModified: "2026-11-26" },
    { path: "/us/breakfast-guide", lastModified: "2026-11-26" },
    { path: "/us/under-5-dollars", lastModified: "2026-11-26" },
    // Phase 1 programmatic SEO (added 2026-12-01): under-$3, cheapest by
    // category, gluten-free, kids picks, meal deals under $10.
    { path: "/us/under-3-dollars", lastModified: "2026-12-01" },
    { path: "/us/cheapest-by-category", lastModified: "2026-12-01" },
    { path: "/us/gluten-free", lastModified: "2026-12-01" },
    { path: "/us/kids-menu", lastModified: "2026-12-01" },
    { path: "/us/meal-deals-under-10-dollars", lastModified: "2026-12-01" },
    { path: "/us/lowest-sodium", lastModified: "2026-11-26" },
    { path: "/us/guides", lastModified: "2026-12-25" },
    { path: "/us/hours", lastModified: "2026-11-26" },
    { path: "/us/delivery", lastModified: "2026-11-26" },
    { path: "/us/vegan-guide", lastModified: "2026-11-26" },
    { path: "/us/secret-menu", lastModified: "2026-11-26" },
    // Phase 7 pages (added 2026-11-26): meal builder and changes log.
    { path: "/us/meal-builder", lastModified: "2026-11-26" },
    { path: "/us/changes", lastModified: "2026-11-27" },
    // Informational pages (added 2026-12-11): vs-chipotle, halal, keto, discontinued.
    { path: "/us/vs-chipotle", lastModified: "2026-12-11" },
    { path: "/us/halal", lastModified: "2026-12-11" },
    { path: "/us/keto", lastModified: "2026-12-11" },
    { path: "/us/discontinued", lastModified: "2026-12-11" },
    // Batch 1A page expansion (added 2026-12-12): dairy-free and
    // high-protein-low-calorie guides; the 10 item-vs-item pages are
    // appended from VS_PAIRS below. /us/compare (the tool) stays out:
    // it is noindex. The pair pages under it are indexable.
    { path: "/us/dairy-free", lastModified: "2026-12-12" },
    { path: "/us/high-protein-low-calorie", lastModified: "2026-12-12" },
    // Batch 2 page expansion (added 2026-12-13): sauces, catering,
    // highest-calorie and most-sodium guides, plus the two UK guides.
    { path: "/us/sauces", lastModified: "2026-12-13" },
    { path: "/us/catering", lastModified: "2026-12-13" },
    { path: "/us/highest-calorie", lastModified: "2026-12-13" },
    { path: "/us/most-sodium", lastModified: "2026-12-13" },
    { path: "/uk/vegan-guide", lastModified: "2026-12-15" },
    { path: "/uk/prices-explained", lastModified: "2026-12-15" },
    // Batch 3 page expansion (added 2026-12-13): rewards and gift-card
    // explainers, new-items tracker, allergen finder tool; the 10 new
    // item-vs-item pages are appended from VS_PAIRS below.
    { path: "/us/rewards", lastModified: "2026-12-13" },
    { path: "/us/gift-cards", lastModified: "2026-12-13" },
    { path: "/us/new-items", lastModified: "2026-12-13" },
    { path: "/us/allergen-finder", lastModified: "2026-12-13" },
    // Informational SEO batch (added 2026-12-18).
    { path: "/us/prices-explained", lastModified: "2026-12-18" },
    { path: "/us/low-carb", lastModified: "2026-12-18" },
    { path: "/us/sugar-free-drinks", lastModified: "2026-12-18" },
    { path: "/us/meals-under-500-calories", lastModified: "2026-12-18" },
    { path: "/us/family-meal-guide", lastModified: "2026-12-18" },
    { path: "/uk/nutrition-guide", lastModified: "2026-12-18" },
    { path: "/uk/allergen-guide", lastModified: "2026-12-18" },
    { path: "/uk/deals", lastModified: "2026-12-18" },
    // Programmatic SEO + competitor-intent batch (added 2026-12-25).
    { path: "/us/vegetarian-vs-vegan", lastModified: "2026-12-25" },
    { path: "/us/meals-under-800-calories", lastModified: "2026-12-25" },
    { path: "/us/high-protein-under-5-dollars", lastModified: "2026-12-25" },
    { path: "/us/highest-protein-by-category", lastModified: "2026-12-25" },
    { path: "/us/lowest-calorie-by-category", lastModified: "2026-12-25" },
    { path: "/us/what-to-order-first-time", lastModified: "2026-12-25" },
    { path: "/uk/highest-protein", lastModified: "2026-12-25" },
    { path: "/uk/vegetarian-guide", lastModified: "2026-12-25" },
    // Country chooser: a real indexed page (added to the sitemap
    // 27 Nov 2026 — it had been left out). /us/compare stays out: it
    // is noindex, so it must not appear in the sitemap.
    { path: "/us/country", lastModified: "2026-11-27" },
    // /us/search is intentionally NOT listed: it is noindex (search results
    // pages should not be indexed), so it must not appear in the sitemap.
    { path: "/about", lastModified: "2026-12-04" },
    { path: "/contact", lastModified: "2026-12-04" },
    { path: "/privacy", lastModified: "2026-12-19" },
    { path: "/terms", lastModified: "2026-12-19" },
    { path: "/disclaimer", lastModified: CONTENT_LAST_UPDATED },
    { path: "/editorial-policy", lastModified: "2026-12-11" },
    { path: "/data-accuracy", lastModified: "2026-12-18" },
  ];

  return [
    ...staticPages.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: page.lastModified,
    })),
    ...CATEGORIES.map((category) => ({
      url: `${SITE_URL}/us/menu/${category.slug}`,
      // Most recent verification date of the items in this category.
      lastModified:
        latestVerified(getItemsByCategory(category.slug)) ?? CONTENT_LAST_UPDATED,
    })),
    ...UK_CATEGORIES.map((category) => ({
      url: `${SITE_URL}/uk/menu/${category.slug}`,
      // Most recent verification date of the items in this category.
      lastModified: (() => {
        const d = latestVerified(getUKItemsByCategory(category.slug)) ?? "2026-11-30";
        return d > "2026-12-15" ? d : "2026-12-15";
      })(),
    })),
    ...UNIQUE_MENU_ITEMS.map((item) => ({
      url: `${SITE_URL}/us/item/${item.slug}`,
      // 2026-12-15: CTR title/description batch changed every US item
      // page's meta; lastmod is the later of data date and that change.
      lastModified:
        item.lastUpdated && item.lastUpdated > "2026-12-15"
          ? item.lastUpdated
          : "2026-12-15",
    })),
    ...UNIQUE_UK_MENU_ITEMS.map((item) => ({
      url: `${SITE_URL}/uk/item/${item.slug}`,
      // 2026-12-15: official UK nutrition/allergen data adopted.
      lastModified:
        item.lastUpdated && item.lastUpdated > "2026-12-15"
          ? item.lastUpdated
          : "2026-12-15",
    })),
    // Item-vs-item comparison pages (Batch 1A 2026-12-12, Batch 3
    // 2026-12-13). Each pair carries its own added date.
    ...VS_PAIRS.map((p) => ({
      url: `${SITE_URL}/us/compare/${p.pair}`,
      lastModified: p.added,
    })),
  ];
}
