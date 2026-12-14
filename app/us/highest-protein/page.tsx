import type { Metadata } from "next";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { highestProteinRanking, countWithVerifiedProtein } from "@/lib/guides";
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
  const ranking = highestProteinRanking();
  const top = ranking[0];
  const base = "Taco Bell items ranked by protein per dollar, from verified protein and prices.";
  const withTop = top
    ? `${base} ${top.item.name} leads at ${top.proteinPerDollar.toFixed(1)}g protein per dollar.`
    : base;
  const description = withTop.length <= 160 ? withTop : base;
  return pageMetadata({
    title: "Taco Bell Highest Protein per Dollar — Ranked",
    description,
    path: "/us/highest-protein",
    keywords: ["Taco Bell high protein", "Taco Bell protein per dollar", "Taco Bell protein"],
  });
}

export default function HighestProteinPage() {
  const ranking = highestProteinRanking();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const proteinCount = countWithVerifiedProtein();
  const top = ranking[0];
  const mostProtein = [...ranking].sort((a, b) => b.protein - a.protein)[0];

  const faqs = [
    {
      question: "Which Taco Bell item gives the most protein per dollar?",
      answer: top
        ? `The ${top.item.name}, at ${top.proteinPerDollar.toFixed(1)}g of protein per dollar (${top.protein}g of protein for a reference price of ${priceRangeLabel(top.item)}). Prices vary by location, so the exact figure depends on the restaurant.`
        : "No dish has both a verified protein figure and a verified price yet.",
    },
    {
      question: "How is protein per dollar worked out?",
      answer: `Take the dish's verified protein in grams and divide by the middle of its reference price range — the average of the lowest and highest listed prices. Protein is verified for ${proteinCount} of the ${UNIQUE_MENU_ITEMS.length} dishes (the ones filled from Taco Bell's Nutritionix table), so only those dishes can be ranked. Dishes without a verified protein figure are not ranked, never estimated.`,
    },
    {
      question: "Which item has the most protein in total?",
      answer: mostProtein
        ? `The ${mostProtein.item.name}, with ${mostProtein.protein}g of protein per serving. That is the most protein in a single dish, before price is taken into account.`
        : "No dish has a verified protein figure yet.",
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
              { name: "Highest Protein", path: "/us/highest-protein" },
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
              name: "Top 20: Highest protein per dollar at Taco Bell",
              path: "/us/highest-protein",
              items: ranking.slice(0, 20).map((row) => ({
                name: row.item.name,
                path: `/us/item/${row.item.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Highest Protein" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Highest protein per dollar at Taco Bell</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        If you want the most protein for your money at Taco Bell, protein per dollar is the way to
        compare. This page ranks every dish we can verify both a protein figure and a price for —{" "}
        {ranking.length} of the {UNIQUE_MENU_ITEMS.length} dishes — from the most protein per dollar
        to the fewest.
        {top ? (
          <>
            {" "}The {top.item.name} tops the list at {top.proteinPerDollar.toFixed(1)}g of protein
            per dollar.
          </>
        ) : null}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the ranking works: protein per dollar is the dish&apos;s verified protein in grams
        divided by the middle of its reference price range — the average of the lowest and highest
        listed prices. Protein is verified for {proteinCount} of the {UNIQUE_MENU_ITEMS.length}{" "}
        dishes (the ones filled from Taco Bell&apos;s Nutritionix table); dishes without a verified
        protein figure are not ranked, never estimated. Combos, boxes and party packs are not
        ranked: Taco Bell publishes their calories as a range, and their protein is not published
        per item. Prices are reference ranges and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          Ranked by protein per dollar
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Protein", "Reference price", "Protein per $1"]}
            rows={ranking.map((r) => ({
              href: `/us/item/${r.item.slug}`,
              name: r.item.name,
              category: categoryName(r.item.category),
              values: [
                `${r.protein}g`,
                priceRangeLabel(r.item),
                `${r.proteinPerDollar.toFixed(1)}g/$`,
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

      <RelatedGuides current="/us/highest-protein" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
