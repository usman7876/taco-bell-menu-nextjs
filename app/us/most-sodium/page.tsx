import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { mostSodiumRanking, countWithVerifiedSodium } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export async function generateMetadata(): Promise<Metadata> {
  const ranking = mostSodiumRanking();
  const top = ranking[0];
  const base = "Taco Bell dishes ranked by verified sodium, highest first.";
  const withTop = top
    ? `${base} ${top.item.name} lists ${top.sodium.toLocaleString()} mg; sodium verified for ${ranking.length} of ${UNIQUE_MENU_ITEMS.length} dishes.`
    : base;
  const description = withTop.length <= 160 ? withTop : base;
  return pageMetadata({
    title: "Taco Bell Most Sodium — Dishes Ranked by Sodium",
    description,
    path: "/us/most-sodium",
    keywords: [
      "taco bell most sodium",
      "highest sodium taco bell item",
      "taco bell sodium",
      "taco bell salt content",
    ],
  });
}

export default function MostSodiumPage() {
  const ranking = mostSodiumRanking();
  const verifiedCount = countWithVerifiedSodium();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const top = ranking[0];
  const over1000 = ranking.filter((r) => r.sodium > 1000).length;
  const topBreakfast = ranking.find((r) => r.item.category === "breakfast");

  const faqs = [
    {
      question: "Which Taco Bell item has the most sodium?",
      answer: top
        ? `The ${top.item.name}, at ${top.sodium.toLocaleString()} mg of sodium, from Taco Bell's own published nutrition table. The Grilled Cheese Burrito is second at 1,480 mg and Steak & Jalapeño Nacho Fries third at 1,440 mg. Sodium is verified for ${verifiedCount} of the ${UNIQUE_MENU_ITEMS.length} dishes, so this is the highest figure among dishes with verified sodium — the rest are not estimated.`
        : "No dish has a verified sodium figure yet.",
    },
    {
      question: "How many Taco Bell dishes have verified sodium?",
      answer: `${verifiedCount} of the ${UNIQUE_MENU_ITEMS.length} dishes have a verified sodium figure, from Taco Bell's own Nutritionix table. The other ${UNIQUE_MENU_ITEMS.length - verifiedCount} — including combos, boxes and party packs, whose nutrition is not published per item — are not ranked here. No sodium figure is estimated for them, and a dish missing from this list is not low-sodium; its sodium is simply not verified.`,
    },
    {
      question: "Is Taco Bell high in sodium?",
      answer: `By the numbers on this page: ${over1000} of the ${ranking.length} dishes with verified sodium list more than 1,000 mg, and the top of the list passes 1,500 mg. This page ranks sodium numbers only and makes no health claims about any dish. If you are watching sodium, the companion ranking lists the same verified figures from the lowest end.`,
    },
    {
      question: "What is the highest-sodium Taco Bell breakfast item?",
      answer: topBreakfast
        ? `The ${topBreakfast.item.name}, at ${topBreakfast.sodium.toLocaleString()} mg of sodium. Breakfast Crunchwraps and Grande Toasted Breakfast Burritos fill most of the breakfast places near the top of the ranking. Prices are reference ranges and vary by location.`
        : "No breakfast dish has a verified sodium figure yet.",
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
              { name: "Most Sodium", path: "/us/most-sodium" },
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
              name: "Top 20: Most-sodium Taco Bell dishes",
              path: "/us/most-sodium",
              items: ranking.slice(0, 20).map((row) => ({
                name: row.item.name,
                path: `/us/item/${row.item.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Most Sodium" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell most sodium: dishes ranked by sodium</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every dish with a verified sodium figure — {ranking.length} of the{" "}
        {UNIQUE_MENU_ITEMS.length} dishes — ranked highest first.{" "}
        {top ? (
          <>
            The {top.item.name} tops the list at {top.sodium.toLocaleString()} mg, and {over1000}{" "}
            dishes list more than 1,000 mg.
          </>
        ) : null}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the ranking works: sodium figures come from Taco Bell&apos;s own Nutritionix
        nutrition table. Only the {verifiedCount} dishes with a verified sodium figure are
        ranked; the other {UNIQUE_MENU_ITEMS.length - verifiedCount} — including combos, boxes
        and party packs, whose nutrition is not published per item — are left out, and no figure
        is estimated for them. A dish missing here is not low-sodium; its sodium is not
        verified. This page ranks sodium numbers only and makes no health claims. Prices are
        reference ranges and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">Ranked by sodium, highest first</h2>
        <div className="mt-4">
          <GuideTable
            headers={["Sodium", "Calories", "Reference price"]}
            rows={ranking.map((r) => ({
              href: `/us/item/${r.item.slug}`,
              name: r.item.name,
              category: categoryName(r.item.category),
              values: [
                `${r.sodium.toLocaleString()} mg`,
                caloriesLabel(r.item),
                priceRangeLabel(r.item),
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

      <p className="mt-12 max-w-3xl rounded-md border border-[#E7DED2] bg-white p-5 text-sm text-[#6B6259]">
        This is an independent reference guide, not affiliated with Taco Bell and not medical
        advice. For the other end of the menu, see the{" "}
        <Link href="/us/lowest-sodium" className="font-semibold text-[#5E2B97] hover:underline">
          lowest-sodium ranking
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

      <RelatedGuides current="/us/most-sodium" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
