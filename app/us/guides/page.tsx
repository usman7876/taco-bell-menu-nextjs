import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import BestOfSection from "@/components/BestOfSection";
import { MENU_ITEMS } from "@/lib/data/menu";
import { formatDate, latestVerified } from "@/lib/format";
import { ReviewedBy } from "@/components/AuthorBox";
import { VS_PAIRS, getVsPair } from "@/lib/vs-pairs";

const GUIDES: Array<{ href: string; title: string; description: string }> = [
  {
    href: "/us/best-value",
    title: "Best value: most calories per dollar",
    description: "Every dish ranked by calories per dollar, from verified prices and calories.",
  },
  {
    href: "/us/lowest-calorie",
    title: "Lowest-calorie items",
    description: "Every dish ranked by verified calories, lowest first.",
  },
  {
    href: "/us/highest-protein",
    title: "Highest protein per dollar",
    description: "Every dish with verified protein ranked by grams of protein per dollar.",
  },
  {
    href: "/us/vegetarian-guide",
    title: "Vegetarian guide",
    description: "All 64 vegetarian dishes, grouped by category, with verified prices and calories.",
  },
  {
    href: "/us/breakfast-guide",
    title: "Breakfast guide",
    description: "All 12 breakfast dishes, cheapest first, served until 11:00 a.m. at participating locations.",
  },
  {
    href: "/us/under-5-dollars",
    title: "Under $5",
    description: "Dishes under $5, cheapest first, plus full three-item meals under $5 with the arithmetic shown.",
  },
  {
    href: "/us/under-3-dollars",
    title: "Under $3",
    description: "57 dishes under $3, cheapest first, with calories where verified.",
  },
  {
    href: "/us/cheapest-by-category",
    title: "Cheapest in every category",
    description: "The cheapest dish in each of the 15 categories with a unique dish, with verified prices and calories.",
  },
  {
    href: "/us/gluten-free",
    title: "Gluten-free options",
    description: "The 15 dishes whose verified allergen list contains no Gluten or Wheat — a guide, not a guarantee.",
  },
  {
    href: "/us/kids-menu",
    title: "Kids menu picks",
    description: "Taco Bell has no official kids menu. These 16 small, cheap, mild dishes work well for kids.",
  },
  {
    href: "/us/meal-deals-under-10-dollars",
    title: "Meal deals under $10",
    description: "13 combos, Luxe Boxes and party packs whose lowest listed price is under $10, with what each includes.",
  },
  {
    href: "/us/lowest-sodium",
    title: "Lowest sodium",
    description: "Dishes ranked by verified sodium, lowest first — sodium numbers only, no health claims.",
  },
  {
    href: "/us/meal-builder",
    title: "Meal builder: build a meal for your budget",
    description: "Type an amount in dollars and see main + side + drink combos that fit, with the arithmetic shown.",
  },
  {
    href: "/us/keto",
    title: "Keto: lowest-carb options",
    description: "Dishes ranked by verified carbs, lowest first — no dish is called keto.",
  },
  {
    href: "/us/dairy-free",
    title: "Dairy-free options",
    description: "Dishes whose verified allergen list contains no Milk — an honestly short list, and what it means.",
  },
  {
    href: "/us/high-protein-low-calorie",
    title: "High-protein, low-calorie",
    description: "Dishes ranked by protein per 100 calories, from verified protein and calorie figures.",
  },
  {
    href: "/us/sauces",
    title: "Sauces: the full list",
    description: "All 18 sauces, dips and packets ranked by calories — 5 free packets at 0 calories, paid add-ons from $0.29.",
  },
  {
    href: "/us/catering",
    title: "Catering & party packs",
    description: "No national catering menu exists. All 12 party packs and group meals with reference prices and per-taco costs.",
  },
  {
    href: "/us/hours",
    title: "Opening hours",
    description: "Typical Taco Bell hours from real example stores, plus breakfast cut-off times.",
  },
  {
    href: "/us/delivery",
    title: "Taco Bell delivery",
    description: "How delivery ordering works, and why fees and minimums vary by location.",
  },
  {
    href: "/us/highest-calorie",
    title: "Highest-calorie items",
    description: "Every dish with a verified calorie figure ranked highest first — 107 dishes.",
  },
  {
    href: "/us/most-sodium",
    title: "Most sodium",
    description: "Dishes ranked by verified sodium, highest first — sodium verified for 104 of 164 dishes.",
  },
  {
    href: "/us/prices-explained",
    title: "Prices explained: why prices vary",
    description: "Why Taco Bell prices differ by restaurant and what reference price ranges mean.",
  },
  {
    href: "/us/low-carb",
    title: "Low-carb options",
    description: "Dishes ranked by verified carb grams, lowest first — no dish is called keto.",
  },
  {
    href: "/us/sugar-free-drinks",
    title: "Sugar-free drinks",
    description: "Every drink with verified 0 g sugar, plus low-sugar options, with calories.",
  },
  {
    href: "/us/meals-under-500-calories",
    title: "Meals under 500 calories",
    description: "Main + side + drink combinations under 500 verified calories, math shown.",
  },
  {
    href: "/us/family-meal-guide",
    title: "Family meals & sharing packs",
    description: "Every party pack compared for a family order: contents, prices, calories.",
  },
  {
    href: "/uk/nutrition-guide",
    title: "UK nutrition guide",
    description: "Verified UK kcal, protein and salt from the official table, explained.",
  },
  {
    href: "/uk/allergen-guide",
    title: "UK allergen guide",
    description: "Declared allergens counted across the UK menu, with cross-contact warnings.",
  },
  {
    href: "/uk/deals",
    title: "UK deals & cheapest items",
    description: "Cheapest UK dishes and meals by delivery reference price. No promo codes.",
  },
  {
    href: "/us/vegetarian-vs-vegan",
    title: "Vegetarian vs vegan",
    description: "Why vegetarian does not mean vegan, counted from verified allergen lists.",
  },
  {
    href: "/us/meals-under-800-calories",
    title: "Meals under 800 calories",
    description: "Fuller main + side + drink meals from 501 to 800 verified calories, math shown.",
  },
  {
    href: "/us/high-protein-under-5-dollars",
    title: "High protein under $5",
    description: "Budget first, then total verified protein — ranked with calories.",
  },
  {
    href: "/us/highest-protein-by-category",
    title: "Highest protein by category",
    description: "One verified protein winner in every menu category.",
  },
  {
    href: "/us/lowest-calorie-by-category",
    title: "Lowest calorie by category",
    description: "One verified lightest dish in every menu category.",
  },
  {
    href: "/us/what-to-order-first-time",
    title: "What to order first time",
    description: "First-order picks by goal, computed from verified data — no popularity claims.",
  },
  {
    href: "/uk/highest-protein",
    title: "UK highest protein",
    description: "UK dishes ranked by verified protein from the official table.",
  },
  {
    href: "/uk/vegetarian-guide",
    title: "UK vegetarian guide",
    description: "Every vegetarian UK dish, cheapest delivery reference price first.",
  },
];

const TOOLS: Array<{ href: string; title: string; description: string }> = [
  {
    href: "/us/nutrition/allergens",
    title: "Allergen guide",
    description: "Which dishes have verified allergen data, and Taco Bell's own allergen statements.",
  },
  {
    href: "/us/customise",
    title: "Customize guide",
    description: "Fresco style, Supreme, protein swaps and sauce add-ons — how to change a dish.",
  },
  {
    href: "/us/nutrition",
    title: "Nutrition explorer",
    description: "Sort the whole menu by calories, protein or sodium, and learn what “Not verified” means.",
  },
  {
    href: "/us/vegan-guide",
    title: "Vegan guide",
    description: "Taco Bell certifies no dish as vegan. How vegetarian dishes can be customized, and what Fresco style removes.",
  },
  {
    href: "/us/secret-menu",
    title: "Secret menu",
    description: "There is no official secret menu. Customization ideas built only from real items and listed options.",
  },
  {
    href: "/us/changes",
    title: "What changed on this site",
    description: "A dated log of every change: new dishes, corrected prices and calories, and new pages.",
  },
  {
    href: "/us/vs-chipotle",
    title: "Taco Bell vs Chipotle",
    description: "Prices, calories and value compared from verified data — Chipotle publishes no national prices.",
  },
  {
    href: "/us/halal",
    title: "Is Taco Bell halal?",
    description: "No halal certification is published for the US menu. What that means and what to order instead.",
  },
  {
    href: "/us/discontinued",
    title: "Discontinued items",
    description: "What left the menu, from our own checks of tacobell.com — no rumours, no announcements claimed.",
  },
  {
    href: "/us/allergen-finder",
    title: "Allergen finder",
    description: "Pick an allergen and see which dishes have a verified allergen list without it — unverified dishes are never shown as safe.",
  },
  {
    href: "/us/new-items",
    title: "New items tracker",
    description: "What appeared on the official menu between our dated checks — and what quietly left, with exact dates.",
  },
  {
    href: "/us/rewards",
    title: "Taco Bell Rewards explained",
    description: "Hot and Fire! tiers, 10–11 points per dollar, a free item every 250 points, and when points expire.",
  },
  {
    href: "/us/gift-cards",
    title: "Gift cards explained",
    description: "Where Taco Bell gift cards and eGift cards are sold, minimums, where each kind works, and how to check a balance.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "All Taco Bell menu guides in one place: best value, lowest calorie, highest protein, vegetarian, breakfast, under $5, under $3, cheapest by category and more.";
  return pageMetadata({
    title: "Taco Bell Menu Guides — Value, Calories, Protein & More",
    description,
    path: "/us/guides",
    keywords: ["Taco Bell menu guides", "Taco Bell best value", "Taco Bell vegetarian guide"],
  });
}

export default function GuidesHubPage() {
  const updated = latestVerified(MENU_ITEMS);

  const faqs = [
    {
      question: "Which guide should I start with?",
      answer:
        "For the cheapest meal, start with the Under $5 guide; for the most food per dollar, the Best value guide; for the lightest meal, the Lowest-calorie guide. Every guide is built from the same verified prices, calories, protein and sodium.",
    },
    {
      question: "Does any guide rank the most popular items?",
      answer:
        "No. This site has no popularity data, so nothing here claims an item is the most popular or best-selling. Every ranking is worked out from verified figures — calories per dollar, protein per dollar, calories, sodium or price.",
    },
    {
      question: "Do the guides change the prices or calories?",
      answer:
        "No. The guides only sort and group the figures already verified on the menu pages. Each guide page states its method and what it leaves out — for example, combos are left out of the calorie ranking because Taco Bell publishes their calories as a range, not one figure.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "Guides", path: "/us/guides" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Guides" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell menu guides</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every guide on this site in one place. Each one is built from the site&apos;s own verified
        menu data — prices, calories, protein and sodium as published by Taco Bell — and each page
        states its method and what it leaves out. No popularity rankings: the site has no
        popularity data, so nothing here claims an item is the most popular or best-selling.
      </p>

      <BestOfSection />

      <section aria-labelledby="guides-heading" className="mt-8">
        <h2 id="guides-heading" className="text-2xl font-extrabold">Guides</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {GUIDES.map((guide) => (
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

      {/* Item-vs-item comparisons: every pair page linked from the hub
          (2026-12-13 audit — pair pages had only their two item pages
          as inlink sources). */}
      <section aria-labelledby="comparisons-heading" className="mt-12">
        <h2 id="comparisons-heading" className="text-2xl font-extrabold">Item comparisons</h2>
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          Two dishes side by side — reference prices, calories and nutrition from verified
          menu data, with a plain verdict on which is cheaper, lighter or higher in protein.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {VS_PAIRS.map((pair) => {
            const resolved = getVsPair(pair.pair);
            if (!resolved) return null;
            return (
              <li key={pair.pair}>
                <Link
                  href={`/us/compare/${pair.pair}`}
                  className="font-semibold text-[#5E2B97] hover:underline"
                >
                  {resolved.itemA.name} vs {resolved.itemB.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="tools-heading" className="mt-12">
        <h2 id="tools-heading" className="text-2xl font-extrabold">More ways to use the menu</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]"
            >
              <h3 className="text-lg font-bold">{tool.title}</h3>
              <p className="mt-2 text-sm text-[#6B6259]">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading" className="text-2xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <p className="text-sm text-[#6B6259]">
          Menu data last verified: {updated ? formatDate(updated) : "Not verified"} · Source: Taco Bell&apos;s official menu (tacobell.com/food)
        </p>
        <div className="mt-3">
          <ReviewedBy />
        </div>
      </div>
    </div>
  );
}
