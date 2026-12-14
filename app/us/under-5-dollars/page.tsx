import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { underFiveRanking, underFiveMeals, midPrice } from "@/lib/guides";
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
    "Taco Bell items under $5 with verified prices, cheapest first, plus full three-item meals under $5 with the arithmetic shown.";
  return pageMetadata({
    title: "Taco Bell Under $5 — Cheapest Items & Full Meals",
    description,
    path: "/us/under-5-dollars",
    keywords: ["Taco Bell under $5", "cheapest Taco Bell items", "Taco Bell value menu prices"],
  });
}

export default function UnderFivePage() {
  const ranking = underFiveRanking();
  const meals = underFiveMeals();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const cheapest = ranking[0];

  const faqs = [
    {
      question: "What is the cheapest item on the Taco Bell menu?",
      answer: cheapest
        ? `The ${cheapest.item.name}, at a reference price of ${priceRangeLabel(cheapest.item)} and ${cheapest.item.calories != null ? `${cheapest.item.calories} calories` : "calories not verified"}. Prices are reference prices and vary by location.`
        : "No dish has a verified price under $5 yet.",
    },
    {
      question: "How many Taco Bell items cost under $5?",
      answer: `${ranking.length} of the ${UNIQUE_MENU_ITEMS.length} dishes have a midpoint reference price under $5 — the middle of their listed price range. A dish counts if that midpoint is below $5.00, so a dish whose range straddles $5 can still appear here.`,
    },
    {
      question: "Can you get a full meal at Taco Bell for under $5?",
      answer:
        meals.length > 0
          ? `Yes — for example, ${meals[0].taco.name} + ${meals[0].side.name} + ${meals[0].drink.name} adds up to $${meals[0].total.toFixed(2)} in midpoint reference prices, for ${meals[0].calories} calories. Every total on this page is a sum of reference prices, so what you actually pay varies by location, and tax is not included.`
          : "No three-item meal built from verified prices and calories adds up to under $5 yet.",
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
              { name: "Under $5", path: "/us/under-5-dollars" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Under $5" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell under $5: cheapest items and full meals</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        {ranking.length} dishes on the US Taco Bell menu have a midpoint reference price under $5,
        cheapest first below. {cheapest ? `The cheapest is the ${cheapest.item.name} at ${priceRangeLabel(cheapest.item)}.` : ""}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How this page works: a dish counts as under $5 when the middle of its reference price
        range — the average of the lowest and highest listed prices — is below $5.00. Prices are
        reference ranges and vary by location, so a dish whose range straddles $5 can still appear
        here. Dishes without a verified price are not listed. Calories are shown where verified;
        where Taco Bell publishes no calorie figure the table says &ldquo;Not verified&rdquo;
        rather than guessing.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          Dishes under $5, cheapest first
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

      <section aria-labelledby="meals-heading" className="mt-12">
        <h2 id="meals-heading" className="text-2xl font-extrabold">Full meals under $5</h2>
        <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
          Each meal below is one taco, one side and one drink, all with verified prices and
          verified calories. The total is the sum of the three midpoint reference prices — the
          arithmetic is shown, and every total is a reference-price sum: what you actually pay
          varies by location, and tax is not included. Drink calories are the figure listed on
          the drink&apos;s item page.
        </p>
        <div className="mt-4 space-y-4">
          {meals.map((meal) => (
            <div key={`${meal.taco.slug}-${meal.side.slug}-${meal.drink.slug}`} className="rounded-md border border-[#E7DED2] bg-white p-5">
              <h3 className="text-lg font-bold">{meal.label}</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>
                  <Link href={`/us/item/${meal.taco.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                    {meal.taco.name}
                  </Link>{" "}
                  — ${midPrice(meal.taco)?.toFixed(2)}, {meal.taco.calories} cal
                </li>
                <li>
                  <Link href={`/us/item/${meal.side.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                    {meal.side.name}
                  </Link>{" "}
                  — ${midPrice(meal.side)?.toFixed(2)}, {meal.side.calories} cal
                </li>
                <li>
                  <Link href={`/us/item/${meal.drink.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                    {meal.drink.name}
                  </Link>{" "}
                  — ${midPrice(meal.drink)?.toFixed(2)}, {meal.drink.calories} cal
                </li>
              </ul>
              <p className="mt-3 text-sm font-bold">
                Total: ${midPrice(meal.taco)?.toFixed(2)} + ${midPrice(meal.side)?.toFixed(2)} + $
                {midPrice(meal.drink)?.toFixed(2)} = ${meal.total.toFixed(2)} · {meal.calories} cal
              </p>
            </div>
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

      <RelatedGuides current="/us/under-5-dollars" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
