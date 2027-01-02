import Link from "next/link";
import type { Metadata } from "next";
import { UK_CATEGORIES, UK_MENU_ITEMS, UNIQUE_UK_MENU_ITEMS } from "@/lib/data/menu-uk";
import { formatDateGB, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import UkCategoryAnswerTable from "@/components/UkCategoryAnswerTable";
import UkMenuBrowser from "@/components/UkMenuBrowser";
import UkPriceNote from "@/components/UkPriceNote";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import RelatedGuides from "@/components/RelatedGuides";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Taco Bell Menu UK With Prices 2026 — All 93 Items",
  description:
    "Full Taco Bell UK menu with prices for all 93 items across 13 categories, plus calories where verified. Delivery reference prices from Just Eat, Holborn.",
  path: "/uk/menu",
  keywords: ["Taco Bell prices UK", "Taco Bell UK menu prices", "Taco Bell UK menu with prices", "Taco Bell UK menu items"],
  locale: "en_GB",
});

// Cheapest / vegetarian / Baja Blast facts, computed from the UK data
// so the intro and FAQs can never drift from the table below. Prices
// are Just Eat (Holborn) delivery reference prices, as labelled on the
// page — never official or national prices.
const CHEAPEST_UK = [...UNIQUE_UK_MENU_ITEMS]
  .filter((i) => i.priceMin != null)
  .sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity))[0];
const SAUCE_POTS = UNIQUE_UK_MENU_ITEMS.filter(
  (i) => i.priceMin === CHEAPEST_UK?.priceMin && /sauce/i.test(i.name),
);
const CHEAPEST_TACO = [...UNIQUE_UK_MENU_ITEMS]
  .filter((i) => i.category === "tacos" && i.priceMin != null)
  .sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity))[0];
const CHEAPEST_TACO_NAMES = UNIQUE_UK_MENU_ITEMS.filter(
  (i) => i.category === "tacos" && i.priceMin === CHEAPEST_TACO?.priceMin,
).map((i) => i.name);
const CHEESY_ROLL_UP = UNIQUE_UK_MENU_ITEMS.find((i) => i.slug === "cheesy-roll-up");
const BAJA_BLAST_ZERO = UNIQUE_UK_MENU_ITEMS.find(
  (i) => i.slug === "mountain-dew-baja-blast-zero-sugar",
);
const VEG_CATEGORY_COUNT = UK_MENU_ITEMS.filter(
  (i) => i.category === "vegetarian-cravings",
).length;
const VEG_UNIQUE_COUNT = UNIQUE_UK_MENU_ITEMS.filter((i) => i.vegetarian).length;

const FAQS = [
  {
    question: "How many items are on the Taco Bell UK menu?",
    answer: `${UNIQUE_UK_MENU_ITEMS.length} unique dishes across ${UK_CATEGORIES.length} categories. The category counts on this page add up to ${UK_MENU_ITEMS.length} listings because ${UK_MENU_ITEMS.length - UNIQUE_UK_MENU_ITEMS.length} dishes appear in more than one category — for example a dish listed under both fan favourites and its home category.`,
  },
  {
    question: "What is the cheapest item on the Taco Bell UK menu?",
    answer: `By delivery reference price, the side sauce pots — ${SAUCE_POTS.map((i) => i.name.replace(/^Side /, "")).join(", ")} — at ${CHEAPEST_UK ? priceRangeLabel(CHEAPEST_UK) : "not verified"} each. For a main, tacos start at ${CHEAPEST_TACO ? priceRangeLabel(CHEAPEST_TACO) : "not verified"} (${CHEAPEST_TACO_NAMES.join(" and ")}), and the Cheesy Roll-Up is ${CHEESY_ROLL_UP ? priceRangeLabel(CHEESY_ROLL_UP) : "not verified"}. These are Just Eat delivery reference prices from Holborn, London; in-store prices may be lower and prices vary by location.`,
  },
  {
    question: "Does Taco Bell UK have Baja Blast?",
    answer: `The UK drinks list includes Mountain Dew Baja Blast Zero Sugar at ${BAJA_BLAST_ZERO?.calorieRange ?? "calories not verified"}. No delivery reference price is verified for it in our data, so no price is shown for it here.`,
  },
  {
    question: "How many vegetarian dishes does Taco Bell UK have?",
    answer: `The official Vegetarian Cravings category lists ${VEG_CATEGORY_COUNT} dishes, and ${VEG_UNIQUE_COUNT} of the ${UNIQUE_UK_MENU_ITEMS.length} unique items on this page are listed as vegetarian across all categories, including sides, desserts and drinks. Vegetarian does not automatically mean vegan.`,
  },
  {
    question: "Are the prices on this page exact?",
    answer:
      "No. Taco Bell UK publishes no prices on its own site, so the prices here are delivery reference prices from Just Eat, Taco Bell Holborn, London, seen 30 November 2026. Delivery prices are higher than in-store, and prices vary by location. Always confirm the price in the Taco Bell app or in store before ordering.",
  },
  {
    question: "How can I narrow down the full menu?",
    answer:
      "Use the filters under “All items” below: vegetarian only, under a price you type in, under a calorie limit, new items only, or sort by price or calories. The table above it lists every dish with its delivery reference price, calories and vegetarian status, and can be sorted by price or calories.",
  },
];

export default function UkMenuDirectoryPage() {
  const updated = latestVerified(UK_MENU_ITEMS);
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/uk" }, { name: "Full Menu", path: "/uk/menu" }])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      {/* ItemList of the visible category cards (same approach as the
          US menu page; the full dish table is not duplicated). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildItemListJsonLd({
              name: "Taco Bell UK menu categories",
              path: "/uk/menu",
              items: UK_CATEGORIES.map((c) => ({
                name: c.name,
                path: `/uk/menu/${c.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "Full Menu" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Full Taco Bell Menu — UK</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every item on the UK menu, across {UK_CATEGORIES.length} categories. Prices are delivery
        reference prices and vary by location. Use the filters to narrow by price, calories, or
        vegetarian options.
      </p>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        The cheapest items are the side sauce pots at{" "}
        {CHEAPEST_UK ? priceRangeLabel(CHEAPEST_UK) : "not verified"} each; for a main, tacos
        start at {CHEAPEST_TACO ? priceRangeLabel(CHEAPEST_TACO) : "not verified"} (
        {CHEAPEST_TACO_NAMES.join(" and ")}), with the Cheesy Roll-Up at{" "}
        {CHEESY_ROLL_UP ? priceRangeLabel(CHEESY_ROLL_UP) : "not verified"}. Mountain Dew Baja
        Blast Zero Sugar lists {BAJA_BLAST_ZERO?.calorieRange ?? "calories not verified"}, and
        the Vegetarian Cravings category lists {VEG_CATEGORY_COUNT} dishes —{" "}
        {VEG_UNIQUE_COUNT} of the {UNIQUE_UK_MENU_ITEMS.length} unique items here are listed as
        vegetarian in total. All prices are delivery reference prices and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDateGB(updated) : "Not verified"} · {UNIQUE_UK_MENU_ITEMS.length} unique items
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Source:{" "}
        <a
          href="https://www.tacobell.co.uk/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#5E2B97] hover:underline"
        >
          Taco Bell UK&apos;s official menu (tacobell.co.uk) ↗
        </a>
        . The category counts below add up to {UK_MENU_ITEMS.length} listings because{" "}
        {UK_MENU_ITEMS.length - UNIQUE_UK_MENU_ITEMS.length} dishes appear in more than one
        category — there are {UNIQUE_UK_MENU_ITEMS.length} unique dishes in total.
      </p>
      <UkPriceNote />

      <section aria-labelledby="categories-heading" className="mt-8">
        <h2 id="categories-heading" className="text-2xl font-extrabold">Categories</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {UK_CATEGORIES.map((c) => {
            const count = UK_MENU_ITEMS.filter((i) => i.category === c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/uk/menu/${c.slug}`}
                className="rounded-md border border-[#E7DED2] bg-white p-4 hover:border-[#5E2B97] hover:bg-[#FDF8F0]"
              >
                <span className="text-lg font-bold text-[#1F1B24]">{c.name}</span>
                <span className="mt-1 block text-sm text-[#6B6259]">
                  {count} item{count === 1 ? "" : "s"}
                </span>
                <span className="mt-2 block text-sm font-semibold text-[#5E2B97]">Browse →</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Answer-first table: price, calories and vegetarian status for
          every dish on the full menu, above the cards — the same table
          the category pages use, with the same 93 unique dishes as the
          cards below. Sortable by price and by calories. */}
      <section aria-labelledby="full-menu-table-heading" className="mt-12">
        <h2 id="full-menu-table-heading" className="text-2xl font-extrabold">
          Full menu at a glance
        </h2>
        <p className="mt-1 text-sm text-[#6B6259]">
          Every dish on the UK menu with its delivery reference price, calories and vegetarian
          status. Tap a column heading to sort by price or calories.
        </p>
        <div className="mt-4">
          <UkCategoryAnswerTable items={UNIQUE_UK_MENU_ITEMS} categoryName="Full menu" lastVerified={updated} />
        </div>
      </section>

      <section aria-labelledby="all-items-heading" className="mt-12">
        <h2 id="all-items-heading" className="text-2xl font-extrabold">All items</h2>
        <div className="mt-4">
          <UkMenuBrowser items={UNIQUE_UK_MENU_ITEMS} categories={UK_CATEGORIES} showCategoryFilter />
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading" className="text-2xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {FAQS.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedGuides current="/uk/menu" hrefs={["/uk/vegan-guide", "/uk/prices-explained"]} heading="UK guides" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
