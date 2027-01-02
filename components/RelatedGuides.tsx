import Link from "next/link";

// Related-guides block (2026-12-13 audit, internal linking).
//
// The newest guide/tool pages had only 1–2 inlinking pages (mostly the
// guides hub), which slows discovery and indexing. This block gives
// every guide page contextual links to other guides: either an explicit
// list (category pages pass the guides relevant to that category) or a
// deterministic rotation through the full list, so inlinks spread
// evenly instead of every page linking to the same three guides.
// Anchors are descriptive, never exact-match keyword stuffing.

export interface GuideLink {
  href: string;
  title: string;
  description: string;
}

export const GUIDE_LINKS: GuideLink[] = [
  { href: "/us/best-value", title: "Best value: most calories per dollar", description: "Every dish ranked by calories per dollar, from verified prices and calories." },
  { href: "/us/lowest-calorie", title: "Lowest-calorie items", description: "Every dish ranked by verified calories, lowest first." },
  { href: "/us/highest-calorie", title: "Highest-calorie items", description: "Every dish with a verified calorie figure ranked highest first." },
  { href: "/us/highest-protein", title: "Highest protein per dollar", description: "Dishes with verified protein ranked by grams of protein per dollar." },
  { href: "/us/high-protein-low-calorie", title: "High-protein, low-calorie", description: "Dishes ranked by protein per 100 calories, from verified figures." },
  { href: "/us/lowest-sodium", title: "Lowest sodium", description: "Dishes ranked by verified sodium, lowest first." },
  { href: "/us/most-sodium", title: "Most sodium", description: "Dishes ranked by verified sodium, highest first." },
  { href: "/us/vegetarian-guide", title: "Vegetarian guide", description: "All vegetarian dishes, grouped by category, with verified prices and calories." },
  { href: "/us/vegan-guide", title: "Vegan guide", description: "No dish is certified vegan — how vegetarian dishes can be customized." },
  { href: "/us/halal", title: "Is Taco Bell halal?", description: "No halal certification is published for the US menu — what to order instead." },
  { href: "/us/keto", title: "Keto: lowest-carb options", description: "Dishes ranked by verified carbs, lowest first — no dish is called keto." },
  { href: "/us/gluten-free", title: "Gluten-free options", description: "Dishes whose verified allergen list contains no Gluten or Wheat." },
  { href: "/us/dairy-free", title: "Dairy-free options", description: "Dishes whose verified allergen list contains no Milk — an honestly short list." },
  { href: "/us/allergen-finder", title: "Allergen finder", description: "Pick an allergen and see which dishes have a verified list without it." },
  { href: "/us/breakfast-guide", title: "Breakfast guide", description: "All breakfast dishes, cheapest first, served until 11:00 a.m. at participating locations." },
  { href: "/us/under-5-dollars", title: "Under $5", description: "Dishes under $5, cheapest first, plus full three-item meals under $5." },
  { href: "/us/under-3-dollars", title: "Under $3", description: "Dishes under $3, cheapest first, with calories where verified." },
  { href: "/us/cheapest-by-category", title: "Cheapest in every category", description: "The cheapest dish in each category, with verified prices and calories." },
  { href: "/us/meal-deals-under-10-dollars", title: "Meal deals under $10", description: "Combos, Luxe Boxes and party packs whose lowest listed price is under $10." },
  { href: "/us/meal-builder", title: "Meal builder", description: "Type a budget in dollars and see main + side + drink combos that fit." },
  { href: "/us/sauces", title: "Sauces: the full list", description: "All sauces, dips and packets ranked by calories, with the heat ladder." },
  { href: "/us/catering", title: "Catering for groups", description: "No national catering menu exists — party packs and group meals with reference prices." },
  { href: "/us/kids-menu", title: "Kids menu picks", description: "There is no official kids menu — small, cheap, mild dishes that work well for kids." },
  { href: "/us/rewards", title: "Taco Bell Rewards explained", description: "Hot and Fire! tiers, points per dollar, and when points expire." },
  { href: "/us/gift-cards", title: "Gift cards explained", description: "Where gift cards and eGift cards are sold, minimums, and how to check a balance." },
  { href: "/us/new-items", title: "New items tracker", description: "What appeared on the official menu between our dated checks, with exact dates." },
  { href: "/us/discontinued", title: "Discontinued items", description: "What left the menu, from our own checks of the official menu." },
  { href: "/us/vs-chipotle", title: "Taco Bell vs Chipotle", description: "Prices, calories and value compared from verified data." },
  { href: "/uk/vegan-guide", title: "UK vegan guide", description: "Vegan options and how to order on the UK menu, with the honest limits stated." },
  { href: "/us/hours", title: "Opening hours", description: "Typical Taco Bell hours from real example stores, plus breakfast cut-off times." },
  { href: "/us/menu/drinks", title: "Drinks menu", description: "Every drink with verified reference prices and calories, cheapest first." },
  { href: "/us/menu/party-packs", title: "Party packs", description: "Taco and burrito party packs with reference prices and per-taco costs." },
  { href: "/us/item/luxe-cravings-box", title: "Luxe Cravings Box", description: "The current Luxe box at $10.99, with 860–1,420 calories depending on contents and drink." },
  { href: "/us/item/discovery-luxe-box", title: "Discovery Luxe Box", description: "Price range, calories and exactly what is inside the Discovery Luxe Box." },
  { href: "/uk/prices-explained", title: "UK prices explained", description: "Why UK prices on this site are labelled reference prices." },
  { href: "/us/prices-explained", title: "US prices explained", description: "Why Taco Bell prices vary by location and what reference ranges mean." },
  { href: "/us/low-carb", title: "Low-carb options", description: "Dishes ranked by verified carb grams, lowest first — no dish is called keto." },
  { href: "/us/sugar-free-drinks", title: "Sugar-free drinks", description: "Drinks with verified 0 g sugar, plus low-sugar options, with calories." },
  { href: "/us/meals-under-500-calories", title: "Meals under 500 calories", description: "Main + side + drink combinations under 500 verified calories, math shown." },
  { href: "/us/family-meal-guide", title: "Family meals & sharing packs", description: "Every party pack compared: contents, reference prices, per-item calories." },
  { href: "/uk/nutrition-guide", title: "UK nutrition guide", description: "Verified UK kcal, protein and salt from the official table, explained." },
  { href: "/uk/allergen-guide", title: "UK allergen guide", description: "Declared allergens counted across the UK menu, with cross-contact warnings." },
  { href: "/uk/deals", title: "UK deals & cheapest items", description: "Cheapest UK dishes and meals by delivery reference price. No promo codes." },
  { href: "/us/vegetarian-vs-vegan", title: "Vegetarian vs vegan", description: "Why vegetarian does not mean vegan, counted from verified allergen lists." },
  { href: "/us/meals-under-800-calories", title: "Meals under 800 calories", description: "Fuller main + side + drink meals from 501 to 800 verified calories." },
  { href: "/us/high-protein-under-5-dollars", title: "High protein under $5", description: "Budget first, then total verified protein — ranked." },
  { href: "/us/highest-protein-by-category", title: "Highest protein by category", description: "One verified protein winner in every menu category." },
  { href: "/us/lowest-calorie-by-category", title: "Lowest calorie by category", description: "One verified lightest dish in every menu category." },
  { href: "/us/what-to-order-first-time", title: "What to order first time", description: "First-order picks by goal, computed from verified data." },
  { href: "/uk/highest-protein", title: "UK highest protein", description: "UK dishes ranked by verified protein from the official table." },
  { href: "/uk/vegetarian-guide", title: "UK vegetarian guide", description: "Every vegetarian UK dish, cheapest reference price first." },
  { href: "/us/delivery", title: "Taco Bell delivery", description: "How delivery ordering works, and why fees and minimums vary by location." },
  { href: "/uk/menu", title: "Taco Bell UK menu with prices", description: "All 93 UK items with delivery reference prices and calories." },
  { href: "/us/nutrition/allergens", title: "Allergen information", description: "Verified allergen lists counted across the US menu, dish by dish." },
  { href: "/us/nutrition", title: "Nutrition center", description: "Calories and nutrition for the US menu, sortable by protein and sodium." },
  { href: "/us/deals", title: "Deals and value menu", description: "Value menu items, Luxe Boxes and combos with reference prices." },
  { href: "/us/customise", title: "Customize your order", description: "Add, remove and swap ingredients — what customization options exist." },
  { href: "/us/menu/desserts", title: "Desserts menu", description: "Every dessert with reference prices and verified calories." },
  { href: "/us/menu/chalupas", title: "Chalupas menu", description: "Chalupa varieties with reference prices and calories." },
  { href: "/us/menu/burritos", title: "Burritos menu", description: "Every burrito with reference prices, calories and protein." },
  { href: "/us/item/taco-party-pack", title: "Taco Party Pack", description: "What is inside the Taco Party Pack, with price and per-taco calories." },
  { href: "/us/item/classic-luxe-box", title: "Classic Luxe Box", description: "Price range, calories and exactly what is inside the Classic Luxe Box." },
  { href: "/us/item/flamin-hot-grilled-cheese-burrito", title: "Flamin' Hot Grilled Cheese Burrito", description: "Price, calories and nutrition for the Flamin' Hot Grilled Cheese Burrito." },
  { href: "/us/secret-menu", title: "Secret menu & ordering hacks", description: "Named fan builds and how to order them — custom prices and calories are not verified." },
  { href: "/us/changes", title: "Menu changes tracker", description: "What changed between our dated checks of the official menu." },
  { href: "/uk", title: "Taco Bell UK guide", description: "The UK section: menu, categories, nutrition, allergens and deals." },
];

/**
 * Guides relevant to each US menu category, for the category template's
 * "More guides" block. Every newest guide appears in at least one
 * category list, so category pages (16 of them) pass inlinks to them.
 */
export const US_CATEGORY_GUIDES: Record<string, string[]> = {
  tacos: ["/us/halal", "/us/keto", "/us/lowest-calorie", "/us/best-value", "/us/sauces", "/us/nutrition/allergens"],
  burritos: ["/us/menu/burritos", "/us/item/flamin-hot-grilled-cheese-burrito", "/us/highest-protein", "/us/best-value", "/us/keto", "/us/sauces", "/us/nutrition/allergens"],
  quesadillas: ["/us/highest-calorie", "/us/highest-protein", "/us/vegetarian-guide", "/us/dairy-free", "/us/best-value", "/us/allergen-finder"],
  specialties: ["/us/new-items", "/us/discontinued", "/us/item/luxe-cravings-box", "/us/item/classic-luxe-box", "/us/item/discovery-luxe-box", "/us/deals"],
  crunchwraps: ["/us/highest-calorie", "/us/highest-protein", "/us/vegetarian-guide", "/us/best-value", "/us/most-sodium", "/us/allergen-finder"],
  chalupas: ["/us/menu/chalupas", "/us/new-items", "/us/best-value", "/us/highest-protein", "/us/sauces", "/us/discontinued"],
  nachos: ["/us/highest-calorie", "/us/most-sodium", "/us/vegetarian-guide", "/us/dairy-free", "/us/best-value", "/us/sauces"],
  bowls: ["/us/keto", "/us/high-protein-low-calorie", "/us/gluten-free", "/us/vegetarian-guide", "/us/low-carb", "/us/nutrition/allergens"],
  breakfast: ["/us/breakfast-guide", "/us/hours", "/us/kids-menu", "/us/under-5-dollars", "/us/lowest-calorie", "/us/rewards"],
  sides: ["/us/sauces", "/us/under-3-dollars", "/us/lowest-calorie", "/us/dairy-free", "/us/gluten-free", "/us/cheapest-by-category"],
  desserts: ["/us/menu/desserts", "/us/highest-calorie", "/us/lowest-calorie", "/us/kids-menu", "/us/nutrition/allergens", "/us/gift-cards"],
  drinks: ["/us/nutrition/allergens", "/us/sugar-free-drinks", "/us/sauces", "/us/lowest-calorie", "/us/nutrition", "/us/rewards"],
  "vegetarian-options": ["/us/vegetarian-guide", "/us/vegan-guide", "/us/vegetarian-vs-vegan", "/us/dairy-free", "/us/gluten-free", "/us/halal"],
  combos: ["/us/deals", "/us/item/luxe-cravings-box", "/us/item/classic-luxe-box", "/us/item/discovery-luxe-box", "/us/meal-deals-under-10-dollars", "/us/catering"],
  "value-menu": ["/us/under-3-dollars", "/us/under-5-dollars", "/us/prices-explained", "/us/best-value", "/us/high-protein-under-5-dollars", "/us/cheapest-by-category"],
  "party-packs": ["/us/hours", "/us/item/taco-party-pack", "/us/catering", "/us/family-meal-guide", "/us/meal-deals-under-10-dollars", "/us/delivery"],
};

/** Guides relevant to each UK menu category. */
export const UK_CATEGORY_GUIDES: Record<string, string[]> = {
  "crispy-chicken": ["/uk/nutrition-guide", "/uk/allergen-guide", "/uk/prices-explained", "/uk/highest-protein", "/uk/deals", "/uk/vegan-guide"],
  fries: ["/uk/deals", "/uk/nutrition-guide", "/uk/prices-explained", "/uk/vegetarian-guide", "/uk/allergen-guide", "/uk/vegan-guide"],
  "fan-favourites": ["/uk/deals", "/uk/highest-protein", "/uk/nutrition-guide", "/uk/prices-explained", "/uk/allergen-guide", "/uk/vegetarian-guide"],
  meals: ["/uk/deals", "/uk/prices-explained", "/uk/nutrition-guide", "/uk/highest-protein", "/uk/allergen-guide", "/uk/vegetarian-guide"],
  tacos: ["/uk/vegetarian-guide", "/uk/allergen-guide", "/uk/nutrition-guide", "/uk/prices-explained", "/uk/deals", "/uk/vegan-guide"],
  burritos: ["/uk/highest-protein", "/uk/nutrition-guide", "/uk/vegetarian-guide", "/uk/allergen-guide", "/uk/prices-explained", "/uk/deals"],
  specialities: ["/uk/nutrition-guide", "/uk/deals", "/uk/allergen-guide", "/uk/highest-protein", "/uk/prices-explained", "/uk/vegan-guide"],
  sides: ["/uk/deals", "/uk/vegetarian-guide", "/uk/allergen-guide", "/uk/nutrition-guide", "/uk/prices-explained", "/uk/vegan-guide"],
  dessert: ["/uk/nutrition-guide", "/uk/deals", "/uk/allergen-guide", "/uk/prices-explained", "/uk/vegetarian-guide", "/uk/vegan-guide"],
  drinks: ["/uk/nutrition-guide", "/uk/prices-explained", "/uk/deals", "/uk/allergen-guide", "/uk/vegan-guide", "/uk/vegetarian-guide"],
  "value-menu": ["/uk/deals", "/uk/prices-explained", "/uk/nutrition-guide", "/uk/vegetarian-guide", "/uk/allergen-guide", "/uk/highest-protein"],
  "vegetarian-cravings": ["/uk/vegetarian-guide", "/uk/vegan-guide", "/uk/allergen-guide", "/uk/nutrition-guide", "/uk/prices-explained", "/uk/deals"],
  groups: ["/uk/deals", "/uk/prices-explained", "/uk/nutrition-guide", "/uk/allergen-guide", "/uk/highest-protein", "/uk/vegetarian-guide"],
};

function guideByHref(href: string): GuideLink | undefined {
  return GUIDE_LINKS.find((g) => g.href === href);
}

/** Small deterministic hash so each page rotates to a different window. */
function hashPath(path: string): number {
  let hash = 0;
  for (let i = 0; i < path.length; i++) {
    hash = (hash * 31 + path.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export default function RelatedGuides({
  current,
  hrefs,
  heading = "Related guides",
  count = 6,
}: {
  /** Path of the page rendering the block (excluded from its own list). */
  current?: string;
  /** Explicit guide hrefs to show; overrides the rotation. */
  hrefs?: string[];
  heading?: string;
  count?: number;
}) {
  let links: GuideLink[];
  if (hrefs) {
    links = hrefs
      .map(guideByHref)
      .filter((g): g is GuideLink => g !== undefined && g.href !== current)
      .slice(0, count);
  } else {
    const pool = GUIDE_LINKS.filter((g) => g.href !== current);
    const start = current ? hashPath(current) % pool.length : 0;
    links = Array.from(
      { length: Math.min(count, pool.length) },
      (_, i) => pool[(start + i) % pool.length]
    );
  }
  if (links.length === 0) return null;
  return (
    <section aria-labelledby="related-guides-heading" className="mt-12">
      <h2 id="related-guides-heading" className="text-2xl font-extrabold">
        {heading}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {links.map((guide) => (
          <Link
            key={guide.href}
            href={guide.href}
            className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]"
          >
            <h3 className="text-lg font-bold">{guide.title}</h3>
            <p className="mt-2 text-sm text-[#6B6259]">{guide.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
