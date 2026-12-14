import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { mealDealsUnderTen } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell meal deals under $10 in the US: combos, Luxe Boxes and party packs whose lowest listed price is under $10, with what each includes.";
  return pageMetadata({
    title: "Taco Bell Meal Deals Under $10 (US) — Combos, Boxes & Party Packs",
    description,
    path: "/us/meal-deals-under-10-dollars",
    keywords: ["Taco Bell meal deals under $10", "Taco Bell combos under $10", "Taco Bell Luxe Box price", "cheap Taco Bell meal deal"],
  });
}

export default function MealDealsUnderTenPage() {
  const deals = mealDealsUnderTen();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const totalCombos = UNIQUE_MENU_ITEMS.filter(
    (i) => i.category === "combos" || i.category === "party-packs",
  ).length;
  const cheapest = deals[0];
  const aboveTen = deals.filter((d) => d.item.priceMax != null && d.item.priceMax > 10);
  const exampleAboveTen = aboveTen[0];

  const faqs = [
    {
      question: "What is the cheapest Taco Bell meal deal?",
      answer: cheapest
        ? `The ${cheapest.item.name}, at a reference price of ${priceRangeLabel(cheapest.item)}${cheapest.item.contents && cheapest.item.contents.length > 0 ? ` — it includes ${cheapest.item.contents.join(", ")}` : ""}. Prices are reference prices and vary by location.`
        : "No combo or party pack has a verified price under $10 yet.",
    },
    {
      question: "How many Taco Bell meal deals cost under $10?",
      answer: `${deals.length} of the ${totalCombos} combos and party packs have a lowest listed price under $10. A deal counts when the lowest price in its reference range is below $10.00 — so a deal whose range goes above $10 can still appear here.`,
    },
    {
      question: "Do combos include a side and a drink?",
      answer:
        "Yes — a Taco Bell combo is a main with a side and a medium drink. The price on this page is for the whole combo, not the main on its own. Party packs are different: they hold several of one item for sharing, and the page shows what each pack contains.",
    },
    {
      question: "Why do some deals on this page show prices above $10?",
      answer: exampleAboveTen
        ? `Because the test uses the lowest listed price, not the highest. The ${exampleAboveTen.item.name} is listed at ${priceRangeLabel(exampleAboveTen.item)} — its lowest price is under $10, so it counts, even though the top of its range is above $10. Prices are reference ranges and vary by location.`
        : "The test uses the lowest listed price, so a deal whose range goes above $10 can still appear here. Prices are reference ranges and vary by location.",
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
              { name: "Meal deals under $10", path: "/us/meal-deals-under-10-dollars" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Meal deals under $10" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell meal deals under $10</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        {deals.length} combos, Luxe Boxes and party packs have a lowest listed price under $10,
        cheapest first below. {cheapest ? `The cheapest is the ${cheapest.item.name} at ${priceRangeLabel(cheapest.item)}.` : ""}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How this page works: a deal counts when the lowest price in its reference price range is
        below $10.00, so a deal whose range goes above $10 can still appear here. Combos are a
        main with a side and a medium drink; party packs hold several of one item for sharing.
        Calories are shown where verified — combos and party packs publish calories as a range,
        so the range is shown; where Taco Bell publishes no calorie figure the card says
        &ldquo;Not verified&rdquo; rather than guessing. Prices are reference ranges and vary by
        location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        Independent reference guide — not affiliated with Taco Bell, and this site takes no orders.
      </p>

      <section aria-labelledby="deals-heading" className="mt-8">
        <h2 id="deals-heading" className="text-2xl font-extrabold">Meal deals under $10, cheapest first</h2>
        <div className="mt-4 space-y-4">
          {deals.map((deal) => {
            const item = deal.item;
            const includes =
              item.contents && item.contents.length > 0
                ? item.contents.join(", ")
                : item.description;
            return (
              <div key={item.slug} className="rounded-md border border-[#E7DED2] bg-white p-5">
                <h3 className="text-lg font-bold">
                  <Link href={`/us/item/${item.slug}`} className="text-[#5E2B97] hover:underline">
                    {item.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-[#6B6259]">
                  {priceRangeLabel(item)} · {caloriesLabel(item)}
                  {item.priceMax != null && item.priceMax > 10
                    ? " · range goes above $10"
                    : ""}
                  {item.isLimitedTime ? " · Limited time" : ""}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#232323]">
                  <span className="font-semibold">Includes: </span>
                  {includes}
                </p>
              </div>
            );
          })}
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

      <RelatedGuides current="/us/meal-deals-under-10-dollars" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
