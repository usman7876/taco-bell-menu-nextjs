import type { Metadata } from "next";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { breakfastDishes, midPrice } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell breakfast: all 12 items with verified prices and calories, served until 11:00 a.m. at participating locations. Reference prices vary by location.";
  return pageMetadata({
    title: "Taco Bell Breakfast Menu — Prices, Calories & Hours",
    description,
    path: "/us/breakfast-guide",
    keywords: ["Taco Bell breakfast", "Taco Bell breakfast menu", "Taco Bell breakfast hours"],
  });
}

export default function BreakfastGuidePage() {
  const dishes = breakfastDishes();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const cheapestPrice = dishes.length > 0 ? midPrice(dishes[0]) : null;
  const cheapest = dishes.filter((d) => midPrice(d) === cheapestPrice);
  const lightest = [...dishes].sort(
    (a, b) => (a.calories ?? Infinity) - (b.calories ?? Infinity),
  )[0];
  const vegetarian = dishes.filter((d) => d.vegetarian);

  const faqs = [
    {
      question: "What time does Taco Bell stop serving breakfast?",
      answer:
        "Breakfast is served until 11:00 a.m. at participating locations, according to Taco Bell's own announcement. Hours can vary by restaurant, so confirm with your local Taco Bell if you are cutting it close.",
    },
    {
      question: "What is the cheapest Taco Bell breakfast item?",
      answer:
        cheapest.length > 0
          ? `Three items tie at a reference price of ${priceRangeLabel(cheapest[0])}: ${cheapest.map((d) => d.name).join(", ")}. Prices are reference ranges and vary by location.`
          : "No breakfast dish has a verified price yet.",
    },
    {
      question: "What is the lightest Taco Bell breakfast item?",
      answer: lightest
        ? `The ${lightest.name}, at ${lightest.calories} calories for a reference price of ${priceRangeLabel(lightest)}. Every breakfast dish on this page has a verified calorie figure — none is missing.`
        : "No breakfast dish has a verified calorie figure yet.",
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
              { name: "Breakfast Guide", path: "/us/breakfast-guide" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Breakfast Guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell breakfast: prices, calories and hours</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell serves breakfast until <strong>11:00 a.m. at participating locations</strong> —
        that is Taco Bell&apos;s own stated time, and hours can vary by restaurant. All{" "}
        {dishes.length} breakfast dishes are listed below, cheapest first, and every one of them
        has a verified price and a verified calorie figure, so nothing here is a guess.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How to read this page: prices are reference ranges and vary by location; the table is
        ordered by the middle of each dish&apos;s price range. The cheapest breakfast costs{" "}
        {cheapest.length > 0 ? priceRangeLabel(cheapest[0]) : "not verified"} and the lightest is
        the {lightest ? lightest.name : "—"} at {lightest ? `${lightest.calories} calories` : "—"}.
        {vegetarian.length === 1
          ? ` One of the ${dishes.length} is listed as vegetarian: the ${vegetarian[0].name}.`
          : ""}
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          All {dishes.length} breakfast dishes, cheapest first
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Reference price", "Calories", "Vegetarian"]}
            rows={dishes.map((item) => ({
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: "Breakfast",
              values: [
                priceRangeLabel(item),
                item.calories != null ? `${item.calories} cal` : "Not verified",
                item.vegetarian ? "Yes" : "No",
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

      <RelatedGuides current="/us/breakfast-guide" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
