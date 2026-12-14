import type { Metadata } from "next";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { underThreeRanking } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell items under $3 with verified prices, cheapest first, with calories where verified. Reference prices are ranges and vary by location.";
  return pageMetadata({
    title: "Taco Bell Under $3 — Cheapest Items",
    description,
    path: "/us/under-3-dollars",
    keywords: ["Taco Bell under $3", "cheapest Taco Bell items", "Taco Bell $1 menu", "Taco Bell value items"],
  });
}

export default function UnderThreePage() {
  const ranking = underThreeRanking();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const cheapest = ranking[0];
  const noPrice = UNIQUE_MENU_ITEMS.filter((i) => i.priceMin == null).length;
  const withoutCalories = ranking.filter((r) => r.item.calories == null).length;
  const straddler = ranking.find(
    (r) => r.item.priceMax != null && r.item.priceMax > 3,
  );

  const faqs = [
    {
      question: "What is the cheapest item on the Taco Bell menu?",
      answer: cheapest
        ? `The ${cheapest.item.name}, at a reference price of ${priceRangeLabel(cheapest.item)} and ${cheapest.item.calories != null ? `${cheapest.item.calories} calories` : "calories not verified"}. Prices are reference prices and vary by location.`
        : "No dish has a verified price under $3 yet.",
    },
    {
      question: "How many Taco Bell items cost under $3?",
      answer: `${ranking.length} of the ${UNIQUE_MENU_ITEMS.length} dishes have a lowest listed price under $3.00. A dish counts if the lowest price in its reference range is below $3.00. ${noPrice} dishes have no verified price at all, so they are not listed here.`,
    },
    {
      question: "Why do some items on this page show prices above $3?",
      answer: straddler
        ? `Because the test uses the lowest listed price, not the highest. The ${straddler.item.name} is listed at ${priceRangeLabel(straddler.item)} — its lowest price is under $3, so it counts, even though the top of its range is above $3. Prices are reference ranges and vary by location.`
        : "The test uses the lowest listed price, so a dish whose range straddles $3 can still appear here. Prices are reference ranges and vary by location.",
    },
    {
      question: "Do all under-$3 items show calories?",
      answer:
        withoutCalories === 0
          ? "Yes — every dish on this page has a verified calorie figure."
          : `${withoutCalories} of the ${ranking.length} dishes on this page have no verified calorie figure, so the table says “Not verified” for them rather than guessing.`,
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
              { name: "Under $3", path: "/us/under-3-dollars" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Under $3" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell under $3: the cheapest items</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        {ranking.length} dishes on the US Taco Bell menu have a lowest listed price under $3,
        cheapest first below. {cheapest ? `The cheapest is the ${cheapest.item.name} at ${priceRangeLabel(cheapest.item)}.` : ""}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How this page works: a dish counts as under $3 when the lowest price in its reference
        price range is below $3.00. Prices are reference ranges and vary by location, so a dish
        whose range straddles $3 can still appear here. Dishes without a verified price are not
        listed. Calories are shown where verified; where Taco Bell publishes no calorie figure
        the table says &ldquo;Not verified&rdquo; rather than guessing.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        Independent reference guide — not affiliated with Taco Bell, and this site takes no orders.
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          Dishes under $3, cheapest first
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Reference price", "Calories"]}
            rows={ranking.map((r) => ({
              href: `/us/item/${r.item.slug}`,
              name: r.item.name,
              category: categoryName(r.item.category),
              values: [
                priceRangeLabel(r.item),
                r.item.calories != null ? `${r.item.calories} cal` : "Not verified",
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

      <RelatedGuides current="/us/under-3-dollars" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
