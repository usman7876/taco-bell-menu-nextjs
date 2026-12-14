import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { vegetarianGroups, countVegetarian, midPrice } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Every vegetarian dish on the US Taco Bell menu, with verified prices and calories, grouped by category. Vegetarian status comes from Taco Bell's own menu data.";
  return pageMetadata({
    title: "Taco Bell Vegetarian Guide — Every Vegetarian Dish & Price",
    description,
    path: "/us/vegetarian-guide",
    keywords: ["Taco Bell vegetarian", "Taco Bell vegetarian menu", "Taco Bell vegetarian options"],
  });
}

export default function VegetarianGuidePage() {
  const groups = vegetarianGroups();
  const total = countVegetarian();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const withCalories = groups.reduce(
    (n, g) => n + g.items.filter((i) => i.calories != null).length,
    0,
  );
  const withoutCalories = groups
    .flatMap((g) => g.items)
    .filter((i) => i.calories == null);
  const cheapest = groups
    .flatMap((g) => g.items)
    .filter((i) => i.calories != null)
    .sort((a, b) => (midPrice(a) ?? Infinity) - (midPrice(b) ?? Infinity))[0];

  const faqs = [
    {
      question: "How many vegetarian dishes does Taco Bell have?",
      answer: `${total} dishes on the US menu carry the vegetarian flag in Taco Bell's own menu data — ${withCalories} of them with a verified calorie figure. Taco Bell's own vegetarian menu lists seven of them; this guide lists all ${total}, grouped by category, including the drinks, which all carry the flag.`,
    },
    {
      question: "What is the cheapest vegetarian item at Taco Bell?",
      answer: cheapest
        ? `The ${cheapest.name}, at a reference price of ${priceRangeLabel(cheapest)} and ${cheapest.calories} calories. Prices are reference ranges and vary by location.`
        : "No vegetarian dish has both a verified price and a verified calorie figure yet.",
    },
    {
      question: "Are any Taco Bell vegetarian dishes vegan?",
      answer:
        "This guide does not label any dish vegan. No vegan information is verified for these dishes, so a dish is only described as vegetarian where Taco Bell's own menu data flags it that way. If you eat vegan, confirm ingredients with the restaurant before ordering.",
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
              { name: "Vegetarian Guide", path: "/us/vegetarian-guide" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Vegetarian Guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Vegetarian dishes at Taco Bell</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every dish on the US Taco Bell menu that carries the vegetarian flag in Taco Bell&apos;s
        own menu data — {total} dishes in all, grouped by category below. Taco Bell&apos;s own
        vegetarian menu lists seven of them (see{" "}
        <Link href="/us/menu/vegetarian-options" className="font-semibold text-[#5E2B97] hover:underline">
          Vegetarian Options
        </Link>
        ); this guide lists the full set, including sides, desserts and drinks.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        What &ldquo;vegetarian&rdquo; means here: the dish is flagged vegetarian in the menu data
        published by Taco Bell. Nothing here is labeled vegan — no vegan information is verified.
        {withCalories} of the {total} dishes have a verified calorie figure; the other{" "}
        {withoutCalories.length} are still listed, with calories shown as &ldquo;Not verified&rdquo;.
        Prices are reference ranges and vary by location. Availability varies by restaurant.
        Eating vegan? See the{" "}
        <Link href="/us/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">
          vegan guide
        </Link>
        , which explains how vegetarian dishes can be customized — Taco Bell certifies no dish
        as vegan.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      {groups.map((group) => (
        <section
          key={group.categorySlug}
          aria-labelledby={`group-${group.categorySlug}`}
          className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"
        >
          <h2 id={`group-${group.categorySlug}`} className="text-xl font-extrabold">
            {group.categoryName}
            <span className="ml-2 text-sm font-semibold text-[#6B6259]">
              ({group.items.length} {group.items.length === 1 ? "dish" : "dishes"})
            </span>
          </h2>
          {group.categorySlug === "drinks" ? (
            <p className="mt-2 text-sm text-[#6B6259]">
              Drinks are listed in their own group: every drink on the menu carries the vegetarian
              flag, so they are counted here for completeness rather than as food choices.
            </p>
          ) : null}
          <div className="mt-4">
            <GuideTable
              headers={["Reference price", "Calories"]}
              showCategory={false}
              rows={group.items.map((item) => ({
                href: `/us/item/${item.slug}`,
                name: item.name,
                category: group.categoryName,
                values: [
                  priceRangeLabel(item),
                  item.calories != null ? `${item.calories} cal` : "Not verified",
                ],
              }))}
            />
          </div>
        </section>
      ))}

      {withoutCalories.length > 0 ? (
        <section aria-labelledby="no-calories-heading" className="mt-8">
          <h2 id="no-calories-heading" className="text-xl font-extrabold">
            Vegetarian dishes without a verified calorie figure
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
            These {withoutCalories.length} vegetarian dishes are listed above, but Taco Bell does
            not publish a calorie figure for them, so no number is shown rather than a guess:{" "}
            {withoutCalories.map((i) => i.name).join(", ")}.
          </p>
        </section>
      ) : null}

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

      <RelatedGuides current="/us/vegetarian-guide" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
