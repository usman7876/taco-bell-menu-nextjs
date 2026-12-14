import type { Metadata } from "next";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { cheapestByCategory } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "The cheapest Taco Bell item in every category, with verified prices and calories — from the $0.50 Fritos Flamin' Hot to the cheapest bowl, combo and party pack.";
  return pageMetadata({
    title: "Cheapest Taco Bell Item in Every Category",
    description,
    path: "/us/cheapest-by-category",
    keywords: ["cheapest Taco Bell item", "cheapest Taco Bell taco", "cheapest Taco Bell burrito", "Taco Bell cheapest by category"],
  });
}

export default function CheapestByCategoryPage() {
  const rows = cheapestByCategory();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const cheapestOverall = rows
    .flatMap((r) => r.items.map((item) => ({ item, price: r.price })))
    .sort((a, b) => a.price - b.price || a.item.name.localeCompare(b.item.name))[0];
  const priciestCheapest = [...rows].sort((a, b) => b.price - a.price)[0];
  const cheapestVegetarian = UNIQUE_MENU_ITEMS.filter(
    (i) => i.vegetarian && i.priceMin != null,
  ).sort((a, b) => (a.priceMin as number) - (b.priceMin as number) || a.name.localeCompare(b.name))[0];

  const faqs = [
    {
      question: "What is the cheapest item on the Taco Bell menu?",
      answer: cheapestOverall
        ? `The ${cheapestOverall.item.name}, in the ${categoryName(cheapestOverall.item.category)} category, at a reference price of ${priceRangeLabel(cheapestOverall.item)}${cheapestOverall.item.calories != null ? ` and ${cheapestOverall.item.calories} calories` : ""}. Prices are reference prices and vary by location.`
        : "No dish has a verified price yet.",
    },
    {
      question: "Which category has the most expensive cheapest item?",
      answer: priciestCheapest
        ? `${categoryName(priciestCheapest.category)}. The cheapest dish in that category is the ${priciestCheapest.items.map((i) => i.name).join(", ")} at ${priceRangeLabel(priciestCheapest.items[0])}, which is more than the cheapest item in any other category. Every other category's cheapest dish is under $6.`
        : "No category has a verified cheapest item yet.",
    },
    {
      question: "How is “cheapest” worked out here?",
      answer:
        "By the lowest listed price in each dish's reference price range. Where two dishes tie at the same lowest price, both are shown together. Prices are reference ranges and vary by location, so the cheapest dish at your restaurant may differ.",
    },
    {
      question: "Why is there no Vegetarian Options section?",
      answer: cheapestVegetarian
        ? `The Vegetarian Options category has no dishes of its own — every dish there is a cross-listing of a dish whose home category is elsewhere, so listing it again would repeat the same dish. The cheapest vegetarian dish on the menu is the ${cheapestVegetarian.name}, at ${priceRangeLabel(cheapestVegetarian)}.`
        : "The Vegetarian Options category has no dishes of its own — every dish there is a cross-listing of a dish whose home category is elsewhere.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "Cheapest by category", path: "/us/cheapest-by-category" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Cheapest by category" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Cheapest Taco Bell item in every category</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        The cheapest dish in each of the {rows.length} menu categories with a unique dish, worked
        out from verified prices. {cheapestOverall ? `The cheapest dish on the whole menu is the ${cheapestOverall.item.name} at ${priceRangeLabel(cheapestOverall.item)}.` : ""}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How this page works: &ldquo;cheapest&rdquo; means the lowest listed price in the
        dish&rsquo;s reference price range. Where two dishes tie at the same lowest price, both
        are shown together. Prices are reference ranges and vary by location. Calories are shown
        where verified; where Taco Bell publishes no calorie figure the table says
        &ldquo;Not verified&rdquo; rather than guessing. The Vegetarian Options category is not
        listed below because it has no dishes of its own — every dish there is a cross-listing
        of a dish whose home category is elsewhere.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        Independent reference guide — not affiliated with Taco Bell, and this site takes no orders.
      </p>

      {rows.map((row) => {
        const count = UNIQUE_MENU_ITEMS.filter((i) => i.category === row.category).length;
        return (
          <section key={row.category} aria-labelledby={`${row.category}-heading`} className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
            <h2 id={`${row.category}-heading`} className="text-xl font-extrabold">
              {categoryName(row.category)}
            </h2>
            <p className="mt-1 text-sm text-[#6B6259]">
              Cheapest: {row.items.map((i) => i.name).join(" and ")} at{" "}
              {priceRangeLabel(row.items[0])}
              {row.items.length > 1 ? " (a tie)" : ""} — {count} dish{count === 1 ? "" : "es"} in
              this category.
            </p>
            <div className="mt-4">
              <GuideTable
                headers={["Reference price", "Calories"]}
                showCategory={false}
                rows={row.items.map((item) => ({
                  href: `/us/item/${item.slug}`,
                  name: item.name,
                  category: categoryName(item.category),
                  values: [priceRangeLabel(item), caloriesLabel(item)],
                }))}
              />
            </div>
          </section>
        );
      })}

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

      <RelatedGuides current="/us/cheapest-by-category" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
