// Item-vs-item comparison pages (/us/compare/[a]-vs-[b], added 2026-12-12,
// Batch 1A of the page-expansion plan; 10 more pairs added 2026-12-13,
// Batch 3). Each pair is two dishes people plausibly choose between.
// Every figure on a vs page is computed from lib/data/menu.ts at build
// time — nothing is hand-typed, and a figure that is null in the data
// renders as "Not verified".
//
// The compare TOOL stays at /us/compare (noindex, query-driven). These
// static pair pages live under it at /us/compare/<a>-vs-<b> and are
// indexable: Next.js routes the static tool page and the dynamic [pair]
// segment side by side with no conflict, and each page sets its own
// robots metadata.

import { UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";

export interface VsPair {
  /** URL segment, e.g. "crunchy-taco-vs-soft-taco". */
  pair: string;
  a: string;
  b: string;
  /** Date the pair page was added (sitemap lastModified). */
  added: string;
}

const PAIR_SLUGS: Array<[string, string, string]> = [
  // Batch 1A (2026-12-12)
  ["crunchy-taco", "soft-taco", "2026-12-12"],
  ["bean-burrito", "beefy-5-layer-burrito", "2026-12-12"],
  ["crunchwrap-supreme", "chalupa-supreme", "2026-12-12"],
  ["classic-luxe-box", "supreme-luxe-box", "2026-12-12"],
  ["nacho-fries", "cheesy-fiesta-potatoes", "2026-12-12"],
  ["cantina-chicken-bowl", "veggie-bowl", "2026-12-12"],
  ["cheese-quesadilla", "chicken-quesadilla", "2026-12-12"],
  ["spicy-potato-soft-taco", "cheesy-bean-and-rice-burrito", "2026-12-12"],
  ["mexican-pizza", "crunchwrap-supreme", "2026-12-12"],
  ["nacho-cheese-doritos-locos-tacos", "crunchy-taco", "2026-12-12"],
  // Batch 3 (2026-12-13)
  ["grilled-cheese-burrito", "flamin-hot-grilled-cheese-burrito", "2026-12-13"],
  ["crunchwrap-supreme", "chicken-quesadilla", "2026-12-13"],
  ["soft-taco", "spicy-potato-soft-taco", "2026-12-13"],
  ["nachos-bellgrande", "supreme-nacho-fries", "2026-12-13"],
  ["chalupa-supreme", "cheesy-gordita-crunch", "2026-12-13"],
  ["bean-burrito", "cheesy-bean-and-rice-burrito", "2026-12-13"],
  ["classic-luxe-box", "discovery-luxe-box", "2026-12-13"],
  ["mtn-dew-baja-blast", "mtn-dew-baja-blast-zero-sugar", "2026-12-13"],
  ["cinnamon-twists", "cinnabon-delights-2-pack", "2026-12-13"],
  ["cantina-chicken-soft-taco", "crunchy-taco", "2026-12-13"],
  // Programmatic SEO batch (2026-12-25): meat vs meat-free and size/protein
  // choices people plausibly decide between, all from verified dishes.
  ["crunchwrap-supreme", "black-bean-crunchwrap-supreme", "2026-12-25"],
  ["mexican-pizza", "veggie-mexican-pizza", "2026-12-25"],
  ["chalupa-supreme", "black-bean-chalupa-supreme", "2026-12-25"],
  ["chicken-quesadilla", "steak-quesadilla", "2026-12-25"],
  ["nacho-fries", "large-nacho-fries", "2026-12-25"],
  ["discovery-luxe-box", "supreme-luxe-box", "2026-12-25"],
];

export const VS_PAIRS: VsPair[] = PAIR_SLUGS.map(([a, b, added]) => ({
  pair: `${a}-vs-${b}`,
  a,
  b,
  added,
}));

const bySlug = new Map(UNIQUE_MENU_ITEMS.map((i) => [i.slug, i]));

export interface ResolvedVsPair extends VsPair {
  itemA: MenuItem;
  itemB: MenuItem;
}

/** Resolve a pair URL segment to its two dishes, or undefined. */
export function getVsPair(pair: string): ResolvedVsPair | undefined {
  const found = VS_PAIRS.find((p) => p.pair === pair);
  if (!found) return undefined;
  const itemA = bySlug.get(found.a);
  const itemB = bySlug.get(found.b);
  if (!itemA || !itemB) return undefined;
  return { ...found, itemA, itemB };
}

/** Every vs page that involves this dish (for item-page compare links). */
export function vsPairsForItem(slug: string): ResolvedVsPair[] {
  return VS_PAIRS.filter((p) => p.a === slug || p.b === slug)
    .map((p) => getVsPair(p.pair))
    .filter((p): p is ResolvedVsPair => p !== undefined);
}
