// Original editorial content (Phase 3).
//
// Top-20 rule (one rule, used everywhere): the top 20 dishes in the
// existing best-value ranking — most calories per dollar — computed from
// verified calories and the midpoint of each dish's verified reference
// price range (see bestValueRanking() in lib/guides.ts). Only dishes with
// a verified single calorie figure and a verified price are ranked, so
// combos, boxes and party packs never appear here: Taco Bell publishes
// their calories as a range, not a single figure.
//
// The copy below is written in our own words from each item's own verified
// data (its description, ingredients, price, calories, vegetarian flag,
// availability and the customization options its page already lists).
// Nothing is invented: no taste claims beyond what the item's own verified
// description supports, no first-person stories, no popularity claims
// (the site has no popularity data), and no ordering advice beyond the
// customization options the item page lists. Where an item lists no
// customization options, the "Best way to order it" part says so plainly.
// The "Value note" is never hand-typed: it is computed at render time
// from the ranking row (verified calories / midpoint reference price).

import {
  bestValueRanking,
  groupsRanking,
  highestProteinRanking,
  lowestCalorieRanking,
  midPrice,
  type BestValueRow,
} from "@/lib/guides";
import { priceRangeLabel } from "@/lib/format";
import type { MenuItem } from "@/lib/data/menu";

/** How many dishes get an editorial block. */
export const EDITORIAL_TOP_COUNT = 20;

/** The four labelled parts of an editorial block. */
export interface EditorialCopy {
  /** What the dish is, from its description and ingredients. */
  what: string;
  /** Who it suits, from its vegetarian flag, price, calories and availability. */
  who: string;
  /** How to order it, from the customization options its page lists. */
  order: string;
}

/**
 * Original copy for the top-20 dishes, keyed by item slug. A dish only
 * gets a block when it is in the top 20 of the best-value ranking — the
 * page layer checks that — so this table is never shown for any other dish.
 */
export const EDITORIAL_COPY: Record<string, EditorialCopy> = {
  "cheesy-bean-and-rice-burrito": {
    what: "Refried beans and seasoned rice with nacho cheese sauce and Creamy Jalapeño sauce, wrapped in a flour tortilla. At 400 calories it is listed on its page as the most filling item on the Luxe Value Menu.",
    who: "Suits anyone after a filling, low-price burrito without meat — it is listed as vegetarian, and at $1.49 to $1.99 it is one of the cheapest hot items on the menu.",
    order:
      "Order it as listed, or add sour cream or onions, or ask for it Fresco style — those are the customization options listed on this page.",
  },
  "cheesy-double-beef-burrito": {
    what: "A double portion of seasoned beef with cheese and seasoned rice in a flour tortilla. At 560 calories it is listed on its page as the heaviest item on the Luxe Value Menu.",
    who: "Suits beef eaters who want a filling burrito for $2.99. It is not listed as vegetarian.",
    order: "Order it as listed, or add sour cream or nacho cheese sauce — the two customization options listed on this page.",
  },
  "value-flamin-hot-mini-taco-salad": {
    what: "New in November 2026: a fried flour shell bowl with seasoned beef, spicy rice, refried beans, lettuce, tomatoes, Creamy Chipotle sauce, Fritos Flamin’ Hot and cheddar cheese. It lists 430 calories for one mini salad bowl.",
    who: "Suits beef eaters who want crunch and heat in a small bowl. It is not listed as vegetarian, and it is a limited-time item, so availability may end without notice.",
    order: "Order it as listed — no customization options are listed on this page.",
  },
  "cheesy-toasted-breakfast-burrito-bacon": {
    what: "Eggs, bacon and melted cheese in a toasted flour tortilla, at 350 calories for one burrito.",
    who: "Suits bacon eaters looking for a cheap hot breakfast — but only in the morning: breakfast is served until 11:00 a.m. at participating locations.",
    order: "Order it as listed, or add a hash brown or jalapeños — the customization options listed on this page.",
  },
  "cheesy-toasted-breakfast-burrito-sausage": {
    what: "Eggs, sausage and melted cheese in a toasted flour tortilla, at 350 calories for one burrito — the sausage version of the budget breakfast burrito.",
    who: "Suits sausage eaters looking for a cheap hot breakfast — but only in the morning: breakfast is served until 11:00 a.m. at participating locations.",
    order: "Order it as listed, or add a hash brown or jalapeños — the customization options listed on this page.",
  },
  "value-beefy-potato-loaded-griller": {
    what: "A grilled tortilla loaded with seasoned beef, crispy potato bites, cheddar cheese and chipotle sauce. It lists 480 calories for one griller, at $2.79 to $2.99.",
    who: "Suits beef eaters who want a filling Luxe Value Menu item. It is not listed as vegetarian.",
    order: "Order it as listed, or add sour cream — the customization option listed on this page.",
  },
  "cheesy-toasted-breakfast-burrito-potato": {
    what: "Eggs, crispy potato bites and melted cheese in a toasted flour tortilla, at 340 calories for one burrito — the meat-free version of the budget breakfast burrito.",
    who: "Suits vegetarian breakfast eaters: it is listed as vegetarian, and at $1.99 to $2.19 it is one of the cheapest hot breakfast items. Breakfast is served until 11:00 a.m. at participating locations.",
    order: "Order it as listed, or add a hash brown or jalapeños — the customization options listed on this page.",
  },
  "fritos-flamin-hot": {
    what: "Crunchy corn chips coated in Flamin’ Hot seasoning, served as a snack-sized side. It lists 80 calories for one order, and at $0.50 it is the cheapest item on the menu.",
    who: "Suits anyone who wants a small, cheap, spicy side to go with a main. It is not listed as vegetarian.",
    order: "Order it as a side alongside a main — no customization options are listed on this page.",
  },
  "spicy-potato-soft-taco": {
    what: "Crispy potato bites, lettuce, cheddar and chipotle sauce in a soft tortilla. It lists 240 calories for one taco, at $1.39 to $1.79.",
    who: "Suits vegetarian eaters on a budget: it is listed as vegetarian and is one of the cheapest hot items on the menu.",
    order: "Order it as listed, or add black beans, ask for it Fresco style, or add extra chipotle sauce — the customization options listed on this page.",
  },
  "breakfast-crunchwrap-sausage": {
    what: "Eggs, sausage, a hash brown, cheddar and Creamy Jalapeño sauce in a flour tortilla, folded Crunchwrap-style and grilled. At 740 calories it is listed on its page as the heaviest breakfast item on the menu.",
    who: "Suits sausage eaters with a big breakfast appetite — but only in the morning: breakfast is served until 11:00 a.m. at participating locations.",
    order: "Order it as listed, or add sour cream — the customization option listed on this page.",
  },
  "chips-and-nacho-supreme-dip": {
    what: "Tortilla chips with a supreme-style dip of seasoned beef, nacho cheese sauce, reduced-fat sour cream and diced tomatoes. It lists 360 calories for one order, at $2.49.",
    who: "Suits beef eaters who want chips and dip rather than a taco or burrito. It is not listed as vegetarian.",
    order: "Order it as listed — no customization options are listed on this page.",
  },
  "mtn-dew-baja-midnight": {
    what: "A passionfruit-flavored Baja Blast variant, served as a fountain drink. The listed figure is 420 calories for a regular fountain serving, and calories vary by size.",
    who: "Suits anyone who wants a sweet fountain drink with their meal. It is listed as vegetarian.",
    order: "Order it as listed, or ask for it as a dirty soda — the customization option listed on this page.",
  },
  "3-cheese-chicken-flatbread-melt": {
    what: "Chicken and a three-cheese blend on a flatbread, grilled until melty. It lists 320 calories and 20 grams of protein for one melt, at $2.39 — it also tops this site's protein-per-dollar ranking.",
    who: "Suits chicken eaters who want a lower-priced hot item with a good amount of protein for the price.",
    order: "Order it as listed — no customization options are listed on this page.",
  },
  "breakfast-crunchwrap-bacon": {
    what: "A warm tortilla layered with a crispy hash brown, eggs, bacon, cheddar and Creamy Jalapeño sauce, folded Crunchwrap-style and grilled. It lists 660 calories for one Crunchwrap.",
    who: "Suits bacon eaters with a big breakfast appetite — but only in the morning: breakfast is served until 11:00 a.m. at participating locations.",
    order: "Order it as listed, or add sour cream — the customization option listed on this page.",
  },
  "cinnabon-delights-12-pack": {
    what: "Twelve warm Cinnabon Delights — fried dough with Cinnabon frosting and cinnamon sugar — for sharing. The box lists 1,010 calories, which works out at about 84 calories per piece (1,010 divided by 12).",
    who: "Suits sharing: the serving is 12 pieces, and it is listed as vegetarian. As a whole box it is the highest-calorie item in the nutrition guide, so it is a dessert to split, not a single serving.",
    order: "Order it as listed — no customization options are listed on this page.",
  },
  "chili-cheese-burrito": {
    what: "Seasoned beef chili and melted cheese rolled in a soft flour tortilla. It lists 380 calories for one burrito, at $2.99.",
    who: "Suits beef and chili eaters who want a simple, low-price burrito. It is not listed as vegetarian.",
    order: "Order it as listed, or add onions or sour cream — the customization options listed on this page.",
  },
  "large-nacho-fries": {
    what: "A larger portion of seasoned Nacho Fries with more warm nacho cheese sauce. It lists 500 calories for a large order, at $3.89 to $3.99.",
    who: "Suits vegetarian eaters who want fries to share or a hungrier appetite — the page describes it as built for sharing or for a hungrier appetite. It is listed as vegetarian.",
    order: "Order it as listed, or add jalapeños — the customization option listed on this page.",
  },
  "black-bean-grilled-cheese-burrito": {
    what: "A grilled cheese burrito filled with black beans instead of beef, wrapped in a layer of melty cheese. It lists 680 calories and 23 grams of protein for one burrito, at $5.39.",
    who: "Suits vegetarian eaters who want a filling burrito — it is listed as vegetarian, and at 680 calories it is the heaviest vegetarian burrito with a verified calorie figure.",
    order: "Order it as listed — no customization options are listed on this page.",
  },
  "breakfast-california-crunchwrap": {
    what: "A breakfast Crunchwrap, California style, with eggs, cheese and potato in a grilled hexagonal fold. It lists 640 calories for one Crunchwrap, at $5.19.",
    who: "Suits anyone who wants a full breakfast in a Crunchwrap — but only in the morning: breakfast is served until 11:00 a.m. at participating locations.",
    order: "Order it as listed — no customization options are listed on this page.",
  },
  "flamin-hot-grilled-cheese-burrito": {
    what: "The returning limited-time burrito: seasoned beef, nacho cheese, sour cream and spicy rice seasoned with Fritos Flamin’ Hot, plus crunchy Fritos and a grilled cheese coating. It lists 720 calories for one burrito, at $5.49 to $6.49.",
    who: "Suits beef eaters who like heat. It is not listed as vegetarian, and it is a limited-time item, so availability may end without notice.",
    order: "Order it as listed, or add extra Fritos Flamin’ Hot — the customization option listed on this page.",
  },
};

/** One editorial block: the dish, its best-value rank, its ranking row and its copy. */
export interface EditorialBlockData {
  item: MenuItem;
  /** Rank in the best-value ranking, 1-based. */
  rank: number;
  row: BestValueRow;
  copy: EditorialCopy;
}

/**
 * The editorial block for an item, or null when the item is not in the
 * top 20 of the best-value ranking or has no copy written for it.
 */
export function editorialFor(item: MenuItem): EditorialBlockData | null {
  const ranking = bestValueRanking();
  const index = ranking.findIndex((r) => r.item.slug === item.slug);
  if (index < 0 || index >= EDITORIAL_TOP_COUNT) return null;
  const copy = EDITORIAL_COPY[item.slug];
  if (!copy) return null;
  return { item, rank: index + 1, row: ranking[index], copy };
}

/** The top 20 best-value rows, for tests and reuse. */
export function topEditorialRows(): BestValueRow[] {
  return bestValueRanking().slice(0, EDITORIAL_TOP_COUNT);
}

/**
 * The "Value note" sentence, computed from the ranking row — never
 * hand-typed. "Calories per dollar" means verified calories divided by
 * the middle (average) of the reference price range.
 */
export function valueNote(row: BestValueRow): string {
  return `${row.calories} calories ÷ $${row.price.toFixed(2)} (the middle of the ${priceRangeLabel(row.item)} reference price range) = about ${Math.round(row.caloriesPerDollar)} calories per dollar. Computed from verified calories and price; prices are reference ranges and vary by location.`;
}

// ---------------------------------------------------------------------------
// "Best of" section (guides hub)
// ---------------------------------------------------------------------------

/** One entry in the "Best of" section. */
export interface BestOfEntry {
  key: string;
  title: string;
  /** One or two sentences, computed from the data. */
  blurb: string;
  /** The guide page that explains the ranking. */
  guideHref: string;
  guideLabel: string;
  /** The top item (or items, for a tie) for this entry. */
  items: MenuItem[];
}

/**
 * One "Best of" section, computed from the data: best value, highest
 * protein, lowest calorie, best vegetarian and best for groups. The first
 * four reuse the existing guide rankings; "best for groups" reuses the
 * party-pack ranking in lib/guides.ts (groupsRanking). No popularity
 * ranking exists — the site has no popularity data — so none is shown.
 */
export function bestOfEntries(): BestOfEntry[] {
  const value = bestValueRanking();
  const protein = highestProteinRanking();
  const lowestCal = lowestCalorieRanking();
  const groups = groupsRanking();

  const entries: BestOfEntry[] = [];

  if (value.length > 0) {
    const top = value[0];
    entries.push({
      key: "best-value",
      title: "Best value",
      blurb: `The ${top.item.name} gives the most food for the money: about ${Math.round(top.caloriesPerDollar)} calories per dollar (${top.calories} calories for a midpoint reference price of $${top.price.toFixed(2)}).`,
      guideHref: "/us/best-value",
      guideLabel: "Best value guide",
      items: [top.item],
    });
  }

  if (protein.length > 0) {
    const top = protein[0];
    entries.push({
      key: "highest-protein",
      title: "Highest protein per dollar",
      blurb: `The ${top.item.name} gives the most protein for the money: ${top.protein} g of protein for a midpoint reference price of $${top.price.toFixed(2)} — about ${top.proteinPerDollar.toFixed(1)} g per dollar.`,
      guideHref: "/us/highest-protein",
      guideLabel: "Highest protein guide",
      items: [top.item],
    });
  }

  // Lowest calorie: the lowest-calorie items overall are zero-calorie
  // drinks, so the pick shown here is the lowest-calorie food — and the
  // blurb says so plainly.
  const lowestFood = lowestCal.find((r) => r.item.category !== "drinks");
  if (lowestFood) {
    entries.push({
      key: "lowest-calorie",
      title: "Lowest calorie",
      blurb: `The lowest-calorie food is ${lowestFood.item.name} at ${lowestFood.calories} calories. The lowest-calorie items overall are zero-calorie drinks, such as Aquafina Bottled Water.`,
      guideHref: "/us/lowest-calorie",
      guideLabel: "Lowest-calorie guide",
      items: [lowestFood.item],
    });
  }

  // Best vegetarian: the vegetarian dish with the most calories per
  // dollar — the same ranking as best value, vegetarian dishes only.
  const bestVeg = value.find((r) => r.item.vegetarian);
  if (bestVeg) {
    entries.push({
      key: "best-vegetarian",
      title: "Best vegetarian",
      blurb: `The ${bestVeg.item.name} is the best-value vegetarian dish: about ${Math.round(bestVeg.caloriesPerDollar)} calories per dollar (${bestVeg.calories} calories for a midpoint reference price of $${bestVeg.price.toFixed(2)}).`,
      guideHref: "/us/vegetarian-guide",
      guideLabel: "Vegetarian guide",
      items: [bestVeg.item],
    });
  }

  // Best for groups: the party pack with the lowest midpoint price per
  // item. The top two packs tie, so both are named.
  if (groups.length > 0) {
    const cheapest = groups[0].pricePerItem;
    const tied = groups.filter((g) => Math.abs(g.pricePerItem - cheapest) < 0.005);
    const names = tied.map((g) => g.item.name).join(" and ");
    entries.push({
      key: "best-for-groups",
      title: "Best for groups",
      blurb: `${names} ${tied.length > 1 ? "tie" : "leads"} at $${cheapest.toFixed(2)} per taco — each pack holds ${tied[0].itemsPerPack} tacos for a midpoint reference price of $${tied[0].price.toFixed(2)}. Priced per item from the packs' listed contents; the drinks-only pack is left out.`,
      guideHref: "/us/deals#party-packs",
      guideLabel: "Party Packs on the deals page",
      items: tied.map((g) => g.item),
    });
  }

  return entries;
}

/** Midpoint reference price, re-exported for pages that build tip arithmetic. */
export { midPrice };
