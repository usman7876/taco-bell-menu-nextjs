import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { highestCalorieRanking } from "@/lib/guides";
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
  const ranking = highestCalorieRanking();
  const top = ranking[0];
  const base = "The highest-calorie Taco Bell items, ranked from verified calories.";
  const withTop = top
    ? `${base} ${top.item.name} lists ${top.calories.toLocaleString()} calories; ${ranking.length} dishes ranked.`
    : base;
  const description = withTop.length <= 160 ? withTop : base;
  return pageMetadata({
    title: "Taco Bell Highest-Calorie Items — Ranked by Calories",
    description,
    path: "/us/highest-calorie",
    keywords: [
      "taco bell highest calorie item",
      "highest calorie taco bell",
      "taco bell most calories",
      "taco bell calories",
    ],
  });
}

export default function HighestCaloriePage() {
  const ranking = highestCalorieRanking();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const top = ranking[0];
  // Highest-calorie main dish (not a dessert, drink, combo or pack) —
  // the 12-pack dessert tops the list because it is twelve pieces.
  const topMain = ranking.find(
    (r) => !["desserts", "drinks", "combos", "party-packs"].includes(r.item.category),
  );
  const over600 = ranking.filter((r) => r.calories > 600).length;
  const unranked = UNIQUE_MENU_ITEMS.length - ranking.length;

  const faqs = [
    {
      question: "What is the highest-calorie item at Taco Bell?",
      answer: top
        ? `The ${top.item.name}, at ${top.calories.toLocaleString()} calories — but it is a 12-piece pack meant for sharing. The highest-calorie single main dish is ${topMain ? `the ${topMain.item.name} at ${topMain.calories} calories` : "not verified"}. Combos and boxes publish calorie ranges rather than one figure, so they are not in this ranking; the Build Your Own Luxe Cravings Box range reaches 2,050 calories depending on choices.`
        : "No dish has a verified calorie figure yet.",
    },
    {
      question: "How many Taco Bell items have more than 600 calories?",
      answer: `${over600} of the ${ranking.length} ranked dishes list more than 600 calories. Most are grilled-cheese burritos, breakfast Crunchwraps and loaded nachos. The full ranking below shows every dish with a verified single calorie figure, highest first.`,
    },
    {
      question: "Why are combos and party packs not in this ranking?",
      answer:
        "Taco Bell publishes their calories as a range, not one figure — for example, the Discovery Luxe Box lists 1,430–1,710 calories depending on the side and drink chosen, and party packs list calories per taco. A range cannot be ranked honestly against single figures, so combos, boxes and party packs are left out and the page says so. Their ranges are on their item pages.",
    },
    {
      question: "What is the highest-calorie burrito at Taco Bell?",
      answer:
        "The Flamin' Hot Grilled Cheese Burrito, at 720 calories, followed by the Grilled Cheese Burrito at 690 and the Black Bean Grilled Cheese Burrito at 680 — the three grilled-cheese burritos take the top three burrito places in the ranking. Prices are reference ranges and vary by location.",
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
              { name: "Highest Calorie", path: "/us/highest-calorie" },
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
              name: "Top 20: Highest-calorie Taco Bell items",
              path: "/us/highest-calorie",
              items: ranking.slice(0, 20).map((row) => ({
                name: row.item.name,
                path: `/us/item/${row.item.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Highest Calorie" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Highest-calorie Taco Bell items</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every Taco Bell dish with a verified calorie figure, ranked from most calories to fewest
        — {ranking.length} of the {UNIQUE_MENU_ITEMS.length} dishes.{" "}
        {top ? (
          <>
            The top of the list is the {top.item.name} at {top.calories.toLocaleString()}{" "}
            calories, a 12-piece pack meant for sharing.
          </>
        ) : null}{" "}
        {topMain ? (
          <>
            The highest-calorie single main is the {topMain.item.name} at {topMain.calories}{" "}
            calories.
          </>
        ) : null}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the ranking works: dishes are ordered by their verified calorie figure, highest
        first. Only dishes with a verified single calorie figure are ranked. Combos, boxes and
        party packs are not ranked: Taco Bell publishes their calories as a range (the Build
        Your Own Luxe Cravings Box reaches 2,050 calories depending on choices), and a range
        cannot be ranked honestly against single figures. The other {unranked} dishes either
        publish a range or have no verified figure, so no calorie count is estimated for them.
        Prices are reference ranges and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">Ranked by calories, highest first</h2>
        <div className="mt-4">
          <GuideTable
            headers={["Calories", "Reference price"]}
            rows={ranking.map((r) => ({
              href: `/us/item/${r.item.slug}`,
              name: r.item.name,
              category: categoryName(r.item.category),
              values: [`${r.calories.toLocaleString()} cal`, priceRangeLabel(r.item)],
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

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        This is an independent reference guide, not affiliated with Taco Bell and not medical
        advice. For the other end of the menu, see the{" "}
        <Link href="/us/lowest-calorie" className="font-semibold text-[#5E2B97] hover:underline">
          lowest-calorie ranking
        </Link>{" "}
        and the{" "}
        <Link href="/us/nutrition" className="font-semibold text-[#5E2B97] hover:underline">
          nutrition page
        </Link>
        . More rankings are on the{" "}
        <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
          guides page
        </Link>
        .
      </p>

      <RelatedGuides current="/us/highest-calorie" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
