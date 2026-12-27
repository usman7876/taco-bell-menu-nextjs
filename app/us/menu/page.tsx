import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, MENU_ITEMS, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import CategoryAnswerTable from "@/components/CategoryAnswerTable";
import MenuBrowser from "@/components/MenuBrowser";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import RelatedGuides from "@/components/RelatedGuides";
import { ReviewedBy } from "@/components/AuthorBox";

export const metadata: Metadata = pageMetadata({
  title: "Taco Bell Menu With Prices 2026 — 152 Items, Calories",
  description:
    "Full Taco Bell menu with prices for all 152 US items, from $0.50 sides to party packs — calories and allergen notes included. Prices vary by location.",
  path: "/us/menu",
  keywords: ["Taco Bell prices", "Taco Bell menu prices", "Taco Bell menu with prices", "Taco Bell menu items"],
});

const FAQS = [
  {
    question: "How many items are on the Taco Bell menu?",
    answer:
      "152 unique dishes across 16 categories. The category counts on this page add up to 164 listings because 12 dishes appear in more than one category — for example a dish listed under both vegetarian options and the value menu.",
  },
  {
    question: "Are the prices on this page exact?",
    answer:
      "No. Prices are reference price ranges and vary by location, because Taco Bell restaurants are franchised and set their own prices. Always confirm the price at your own restaurant before ordering.",
  },
  {
    question: "How can I narrow down the full menu?",
    answer:
      "Use the filters under “All items” below: vegetarian only, under a price you type in, under a calorie limit, new items only, or sort by price or calories. The table above it lists every dish with its price, calories, vegetarian status and allergens, and can be sorted by price or calories.",
  },
];

export default function MenuDirectoryPage() {
  const updated = latestVerified(MENU_ITEMS);
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Full Menu", path: "/us/menu" }])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      {/* ItemList of the visible category cards. The 152-dish table is
          deliberately not duplicated into schema: this page's HTML is
          already the heaviest on the site (2026-12-13 audit). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildItemListJsonLd({
              name: "Taco Bell US menu categories",
              path: "/us/menu",
              items: CATEGORIES.map((c) => ({
                name: c.name,
                path: `/us/menu/${c.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Full Menu" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Full Taco Bell Menu — US</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every item on the US menu, across {CATEGORIES.length} categories. Prices are reference price
        ranges and vary by location. Use the filters to narrow by price, calories, or vegetarian options.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"} · {UNIQUE_MENU_ITEMS.length} unique items
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Source:{" "}
        <a
          href="https://www.tacobell.com/food"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#5E2B97] hover:underline"
        >
          Taco Bell&apos;s official menu (tacobell.com/food) ↗
        </a>
        . The category counts below add up to 164 listings because 12 dishes appear in more than
        one category — there are {UNIQUE_MENU_ITEMS.length} unique dishes in total.
      </p>

      <section aria-labelledby="categories-heading" className="mt-8">
        <h2 id="categories-heading" className="text-2xl font-extrabold">Categories</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const count = MENU_ITEMS.filter((i) => i.category === c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/us/menu/${c.slug}`}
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

      {/* Answer-first table: price, calories, vegetarian and allergens
          for every dish on the full menu, above the cards — the same
          table the category pages use, with the same 152 unique dishes
          as the cards below. Sortable by price and by calories. */}
      <section aria-labelledby="full-menu-table-heading" className="mt-12">
        <h2 id="full-menu-table-heading" className="text-2xl font-extrabold">
          Full menu at a glance
        </h2>
        <p className="mt-1 text-sm text-[#6B6259]">
          Every dish on the US menu with its reference price, calories, vegetarian status and
          allergens. Tap a column heading to sort by price or calories.
        </p>
        <div className="mt-4">
          <CategoryAnswerTable items={UNIQUE_MENU_ITEMS} categoryName="Full menu" lastVerified={updated} />
        </div>
      </section>

      <section aria-labelledby="all-items-heading" className="mt-12">
        <h2 id="all-items-heading" className="text-2xl font-extrabold">All items</h2>
        <div className="mt-4">
          <MenuBrowser items={UNIQUE_MENU_ITEMS} categories={CATEGORIES} showCategoryFilter />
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

      <RelatedGuides current="/us/menu" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
