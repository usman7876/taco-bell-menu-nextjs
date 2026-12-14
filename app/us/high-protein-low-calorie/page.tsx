import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { highProteinLowCalorieRanking } from "@/lib/guides";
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
  const description =
    "High-protein, low-calorie Taco Bell dishes ranked by protein per 100 calories, from verified protein and calorie figures. The math is shown.";
  return pageMetadata({
    title: "High-Protein, Low-Calorie Taco Bell — Ranked by Protein Density",
    description,
    path: "/us/high-protein-low-calorie",
    keywords: [
      "high protein low calorie Taco Bell",
      "Taco Bell high protein low calorie",
      "Taco Bell protein per calorie",
      "healthiest Taco Bell order protein",
    ],
  });
}

export default function HighProteinLowCaloriePage() {
  const ranking = highProteinLowCalorieRanking();
  const top = ranking.slice(0, 20);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const unranked = UNIQUE_MENU_ITEMS.length - ranking.length;
  const best = ranking[0];
  const bestMain = ranking.find(
    (r) => r.item.category !== "sides" && r.item.category !== "drinks" && r.item.category !== "desserts",
  );

  const faqs = [
    {
      question: "What is the highest-protein, lowest-calorie item at Taco Bell?",
      answer: best
        ? `By protein density — grams of protein per 100 calories — the ${best.item.name} ranks first: ${best.protein} g of protein for ${best.calories} calories, which is ${best.proteinPer100Cal.toFixed(1)} g of protein per 100 calories. ${bestMain && bestMain.item.slug !== best.item.slug ? `Among mains, the ${bestMain.item.name} leads at ${bestMain.proteinPer100Cal.toFixed(1)} g per 100 calories (${bestMain.protein} g protein, ${bestMain.calories} calories).` : ""} Both figures are verified; the ranking only includes dishes with verified protein and a verified single calorie figure.`
        : "No dish currently has both verified protein and a verified calorie figure, so this page does not name one.",
    },
    {
      question: "How is this ranking worked out?",
      answer: `Protein density: verified protein grams divided by verified calories, multiplied by 100. A dish with 20 g of protein and 320 calories scores 6.3 g of protein per 100 calories. ${ranking.length} of the ${UNIQUE_MENU_ITEMS.length} dishes have both figures verified and are ranked; the other ${unranked} are left out rather than estimated — combos and party packs publish calorie ranges, not single figures, so they cannot be ranked this way.`,
    },
    {
      question: "Is high protein density the same as healthy?",
      answer:
        "No. This page is arithmetic, not health advice: it says nothing about sodium, saturated fat or anything else. Several high-ranking dishes are also high in sodium. Check the full nutrition on each dish's page, and treat this ranking as one number among several.",
    },
    {
      question: "Where can I see protein per dollar instead?",
      answer:
        "The highest-protein guide ranks dishes by grams of protein per dollar of reference price. This page ranks by protein per calorie. The meal builder can then combine a high-ranking main with a side and a drink inside a budget.",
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
              { name: "High-protein, low-calorie", path: "/us/high-protein-low-calorie" },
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
              name: "Top 20: High-protein, low-calorie Taco Bell dishes",
              path: "/us/high-protein-low-calorie",
              items: ranking.slice(0, 20).map((row) => ({
                name: row.item.name,
                path: `/us/item/${row.item.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/us" }, { label: "High-protein, low-calorie" }]}
      />
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        High-protein, low-calorie Taco Bell dishes
      </h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        {best ? (
          <>
            The most protein for the fewest calories at Taco Bell is the{" "}
            <strong>{best.item.name}</strong>: {best.protein} g of protein for {best.calories}{" "}
            calories — {best.proteinPer100Cal.toFixed(1)} g of protein per 100 calories. This
            page ranks the top {top.length} dishes by that measure, protein density, using only
            verified figures.
          </>
        ) : (
          "Dishes ranked by protein per 100 calories, from verified figures only."
        )}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How this page works: protein density is verified protein grams divided by verified
        calories, multiplied by 100 — so 20 g of protein at 320 calories scores 6.3.{" "}
        {ranking.length} of the {UNIQUE_MENU_ITEMS.length} dishes have both figures verified and
        can be ranked. The other {unranked} are left out rather than estimated: combos and party
        packs publish calorie ranges instead of single figures, and some dishes have no verified
        protein figure. Prices are reference ranges and vary by location. This is arithmetic, not
        health advice — sodium and fat are on each dish&apos;s page.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          Top {top.length} by protein per 100 calories
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Protein / 100 cal", "Protein", "Calories", "Reference price"]}
            showCategory
            rows={top.map((row) => ({
              href: `/us/item/${row.item.slug}`,
              name: row.item.name,
              category: categoryName(row.item.category),
              values: [
                `${row.proteinPer100Cal.toFixed(1)} g`,
                `${row.protein} g`,
                `${row.calories} cal`,
                priceRangeLabel(row.item),
              ],
            }))}
          />
        </div>
        <p className="mt-3 text-sm text-[#6B6259]">
          Small sides can rank high on density while adding little total protein — a 50-calorie
          side with 3 g of protein scores 6.0. Read the protein column next to the density
          column, and use the{" "}
          <Link href="/us/highest-protein" className="font-semibold text-[#5E2B97] hover:underline">
            highest-protein guide
          </Link>{" "}
          for protein per dollar, or the{" "}
          <Link href="/us/meal-builder" className="font-semibold text-[#5E2B97] hover:underline">
            meal builder
          </Link>{" "}
          to turn a high-ranking main into a full meal inside a budget. Full nutrition for every
          dish is on the{" "}
          <Link href="/us/nutrition" className="font-semibold text-[#5E2B97] hover:underline">
            nutrition page
          </Link>
          .
        </p>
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
        Independent reference guide — not affiliated with Taco Bell, not medical advice, and this
        site takes no orders. Figures are for standard builds; customizing changes them.
      </p>

      <RelatedGuides current="/us/high-protein-low-calorie" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
