import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { lowestSodiumRanking, countWithVerifiedSodium, lowestSodiumFood } from "@/lib/guides";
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
    "Taco Bell dishes ranked by verified sodium, lowest first. Sodium is verified for 104 of 164 dishes; the rest are left unranked, never guessed.";
  return pageMetadata({
    title: "Taco Bell Lowest Sodium — Dishes Ranked by Sodium",
    description,
    path: "/us/lowest-sodium",
    keywords: ["Taco Bell lowest sodium", "Taco Bell sodium", "low sodium Taco Bell"],
  });
}

export default function LowestSodiumPage() {
  const ranking = lowestSodiumRanking();
  const verifiedCount = countWithVerifiedSodium();
  const lowestFood = lowestSodiumFood();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const top = ranking[0];
  const highest = ranking[ranking.length - 1];

  const faqs = [
    {
      question: "Which Taco Bell item has the lowest sodium?",
      answer: top
        ? `The ${top.item.name}, at ${top.sodium} mg of sodium for a reference price of ${priceRangeLabel(top.item)}. Sodium figures come from Taco Bell's own published nutrition table.`
        : "No dish has a verified sodium figure yet.",
    },
    {
      question: "What is the lowest-sodium Taco Bell food?",
      answer: lowestFood
        ? `The ${lowestFood.item.name}, at ${lowestFood.sodium} mg of sodium. The very lowest-sodium items on the menu are drinks; this is the lowest figure among the food dishes with verified sodium.`
        : "No food dish has a verified sodium figure yet.",
    },
    {
      question: "How many Taco Bell dishes have verified sodium?",
      answer: `${verifiedCount} of the ${UNIQUE_MENU_ITEMS.length} dishes have a verified sodium figure, from Taco Bell's own Nutritionix table. The other ${UNIQUE_MENU_ITEMS.length - verifiedCount} are not ranked here — no sodium figure is estimated for them. This page ranks sodium numbers only and makes no health claims about any dish.`,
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
              { name: "Lowest Sodium", path: "/us/lowest-sodium" },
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
              name: "Top 20: Lowest-sodium Taco Bell dishes",
              path: "/us/lowest-sodium",
              items: ranking.slice(0, 20).map((row) => ({
                name: row.item.name,
                path: `/us/item/${row.item.slug}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Lowest Sodium" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell lowest sodium: dishes ranked by sodium</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every dish with a verified sodium figure — {ranking.length} of the{" "}
        {UNIQUE_MENU_ITEMS.length} dishes — ranked lowest first.{" "}
        {top ? `The ${top.item.name} tops the list at ${top.sodium} mg.` : ""}
        {lowestFood ? (
          <>
            {" "}The lowest-sodium food is the {lowestFood.item.name} at {lowestFood.sodium} mg;
            the very lowest items are drinks.
          </>
        ) : null}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the ranking works: sodium figures come from Taco Bell&apos;s own published nutrition
        table, so only dishes with a verified sodium figure are ranked. The other{" "}
        {UNIQUE_MENU_ITEMS.length - verifiedCount} dishes are left out — no sodium figure is
        estimated for them. This page ranks sodium numbers only: it does not call any dish
        healthy, low-sodium as a health claim, or anything else the numbers do not say. Prices
        are reference ranges and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          Ranked by sodium, lowest first
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Sodium", "Reference price"]}
            rows={ranking.map((r) => ({
              href: `/us/item/${r.item.slug}`,
              name: r.item.name,
              category: categoryName(r.item.category),
              values: [`${r.sodium} mg`, priceRangeLabel(r.item)],
            }))}
          />
        </div>
        {highest ? (
          <p className="mt-4 text-sm text-[#6B6259]">
            Highest sodium on the menu, for comparison: the {highest.item.name} at{" "}
            {highest.sodium} mg.
          </p>
        ) : null}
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
        <Link href="/us/most-sodium" className="font-semibold text-[#5E2B97] hover:underline">
          most-sodium ranking
        </Link>
        . More rankings are on the{" "}
        <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
          guides page
        </Link>
        .
      </p>

      <RelatedGuides current="/us/lowest-sodium" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
