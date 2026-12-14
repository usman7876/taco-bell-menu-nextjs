import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { lowestCalorieRanking } from "@/lib/guides";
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
  const ranking = lowestCalorieRanking();
  const top = ranking[0];
  const base = "The lowest-calorie Taco Bell items, ranked from verified calories.";
  const withTop = top
    ? `${base} ${top.item.name} lists ${top.calories} calories; ${ranking.length} dishes ranked.`
    : base;
  const description = withTop.length <= 160 ? withTop : base;
  return pageMetadata({
    title: "Taco Bell Lowest-Calorie Items — Ranked by Calories",
    description,
    path: "/us/lowest-calorie",
    keywords: ["Taco Bell lowest calorie", "Taco Bell low calorie items", "Taco Bell calories"],
  });
}

export default function LowestCaloriePage() {
  const ranking = lowestCalorieRanking();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const top = ranking[0];
  const under200 = ranking.filter((r) => r.calories < 200).length;
  // Lowest-calorie food (not a drink) — drinks top the list because
  // sugar-free drinks list 0 calories, so this is the lightest thing to eat.
  const lowestFood = ranking.find((r) => r.item.category !== "drinks" && r.calories > 0);

  const faqs = [
    {
      question: "Which Taco Bell item has the fewest calories?",
      answer: top
        ? `The ${top.item.name}, which lists ${top.calories} calories. The first places are all sugar-free drinks and bottled water, which list 0 calories.`
        : "No dish has a verified calorie figure yet.",
    },
    {
      question: "How many Taco Bell items have fewer than 200 calories?",
      answer: `${under200} of the ${ranking.length} ranked dishes list fewer than 200 calories. The lowest-calorie food on the menu is ${lowestFood ? `the ${lowestFood.item.name}, at ${lowestFood.calories} calories` : "not verified"}.`,
    },
    {
      question: "Why do some items show a calorie range instead of one number?",
      answer:
        "Combos, boxes and party packs are priced and portioned for sharing, and Taco Bell publishes their calories as a range — for example, 820–1,100 calories depending on what is chosen — rather than one figure. Those items are not in this ranking, which needs a single verified calorie figure per dish.",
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
              { name: "Lowest Calorie", path: "/us/lowest-calorie" },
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
              name: "Top 20: Lowest-calorie Taco Bell items",
              path: "/us/lowest-calorie",
              items: ranking.slice(0, 20).map((row) => ({
                name: row.item.name,
                path: `/us/item/${row.item.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Lowest Calorie" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Lowest-calorie Taco Bell items</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every Taco Bell dish with a verified calorie figure, ranked from fewest calories to most —
        {ranking.length} of the {UNIQUE_MENU_ITEMS.length} dishes. The top of the list is sugar-free
        drinks and bottled water, which list 0 calories.
        {lowestFood ? (
          <>
            {" "}The lowest-calorie food on the menu is the {lowestFood.item.name}, at{" "}
            {lowestFood.calories} calories.
          </>
        ) : null}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the ranking works: dishes are ordered by their verified calorie figure, lowest first.
        Only dishes with a verified single calorie figure are ranked. Combos, boxes and party packs
        are not ranked: Taco Bell publishes their calories as a range, not a single figure. Prices
        are reference ranges and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">Ranked by calories, lowest first</h2>
        <div className="mt-4">
          <GuideTable
            headers={["Calories", "Reference price"]}
            rows={ranking.map((r) => ({
              href: `/us/item/${r.item.slug}`,
              name: r.item.name,
              category: categoryName(r.item.category),
              values: [`${r.calories} cal`, priceRangeLabel(r.item)],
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
        For the other end of the menu, see the{" "}
        <Link href="/us/highest-calorie" className="font-semibold text-[#5E2B97] hover:underline">
          highest-calorie ranking
        </Link>
        . More rankings are on the{" "}
        <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
          guides page
        </Link>
        .
      </p>

      <RelatedGuides current="/us/lowest-calorie" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
