import type { Metadata } from "next";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { bestValueRanking } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export async function generateMetadata(): Promise<Metadata> {
  const ranking = bestValueRanking();
  const top = ranking[0];
  const base =
    "Best-value Taco Bell items ranked by calories per dollar, from verified prices and calories.";
  const withTop = top
    ? `${base} ${top.item.name} leads at ${Math.round(top.caloriesPerDollar)} calories per dollar.`
    : base;
  // Meta descriptions must stay under 160 characters; fall back to the
  // shorter text if the dish name pushes it over.
  const description = withTop.length <= 160 ? withTop : base;
  return pageMetadata({
    title: "Taco Bell Best Value — Most Calories per Dollar",
    description,
    path: "/us/best-value",
    keywords: ["Taco Bell best value", "Taco Bell calories per dollar", "cheapest Taco Bell items"],
  });
}

export default function BestValuePage() {
  const ranking = bestValueRanking();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const top = ranking[0];
  const cheapest = [...ranking].sort((a, b) => a.price - b.price)[0];
  const cheapestRank = ranking.findIndex((r) => r.item.slug === cheapest.item.slug) + 1;

  const faqs = [
    {
      question: "Which Taco Bell item gives the most calories per dollar?",
      answer: top
        ? `The ${top.item.name}, at ${Math.round(top.caloriesPerDollar)} calories per dollar (${top.calories} calories for a reference price of ${priceRangeLabel(top.item)}). Prices vary by location, so the exact figure depends on the restaurant.`
        : "No dish has both a verified calorie figure and a verified price yet.",
    },
    {
      question: "How is calories per dollar worked out?",
      answer:
        "Take the dish's verified calories and divide by the middle of its reference price range — the average of the lowest and highest listed prices. Only dishes with both a verified calorie figure and a verified price are ranked. Combos, boxes and party packs are not ranked: Taco Bell publishes their calories as a range, not a single figure.",
    },
    {
      question: "Is the cheapest item the best value?",
      answer: cheapest
        ? `Not always. The cheapest ranked item is the ${cheapest.item.name} at $${cheapest.price.toFixed(2)}, but it only lists ${cheapest.calories} calories, so it gives about ${Math.round(cheapest.caloriesPerDollar)} calories per dollar and ranks #${cheapestRank}. The top item gives more food for each dollar even though it costs more.`
        : "No dish has both a verified calorie figure and a verified price yet.",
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
              { name: "Best Value", path: "/us/best-value" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      {/* ItemList of the top 20 rows of the visible ranking table. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify(
            buildItemListJsonLd({
              name: "Top 20: Best value at Taco Bell: most calories per dollar",
              path: "/us/best-value",
              items: ranking.slice(0, 20).map((row) => ({
                name: row.item.name,
                path: `/us/item/${row.item.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Best Value" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Best value at Taco Bell: most calories per dollar</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        If you want the most food for your money at Taco Bell, calories per dollar is the simplest
        way to compare. This page ranks every dish we can verify both a price and a calorie figure
        for — {ranking.length} of the {UNIQUE_MENU_ITEMS.length} dishes — from the most calories per
        dollar to the fewest.
        {top ? (
          <>
            {" "}The {top.item.name} tops the list at about {Math.round(top.caloriesPerDollar)}{" "}
            calories per dollar.
          </>
        ) : null}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the ranking works: calories per dollar is the dish&apos;s verified calories divided by
        the middle of its reference price range — the average of the lowest and highest listed
        prices. Only dishes with a verified calorie figure and a verified price are ranked. Combos,
        boxes and party packs are not ranked: Taco Bell publishes their calories as a range, not a
        single figure. Prices are reference ranges and vary by location, so this is a guide, not a
        promise of what you will pay.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          Ranked by calories per dollar
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Calories", "Reference price", "Calories per $1"]}
            rows={ranking.map((r) => ({
              href: `/us/item/${r.item.slug}`,
              name: r.item.name,
              category: categoryName(r.item.category),
              values: [
                `${r.calories} cal`,
                priceRangeLabel(r.item),
                `${Math.round(r.caloriesPerDollar)} cal/$`,
              ],
            }))}
          />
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

      <RelatedGuides current="/us/best-value" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
