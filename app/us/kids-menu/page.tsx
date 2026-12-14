import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { kidsDishes } from "@/lib/guides";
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
    "Taco Bell has no official kids menu in the US. These small, cheap, mild dishes work well for kids — under $3 and 400 calories or fewer.";
  return pageMetadata({
    title: "Taco Bell Kids Menu (US) — Small, Cheap, Mild Picks",
    description,
    path: "/us/kids-menu",
    keywords: ["Taco Bell kids menu", "Taco Bell for kids", "Taco Bell kids meal", "kid friendly Taco Bell"],
  });
}

export default function KidsMenuPage() {
  const dishes = kidsDishes();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const cheapest = dishes[0];
  const vegetarianCount = dishes.filter((d) => d.vegetarian).length;
  const cheapestDrink = UNIQUE_MENU_ITEMS.filter(
    (i) => i.category === "drinks" && i.priceMin != null,
  ).sort((a, b) => (a.priceMin as number) - (b.priceMin as number) || a.name.localeCompare(b.name))[0];

  const faqs = [
    {
      question: "Does Taco Bell have a kids menu?",
      answer:
        "No — Taco Bell US has no official kids menu, and nothing on this page is an official kids menu. The dishes below are picks from the regular menu: small, cheap and mild items that work well for kids, chosen by the rules stated on this page.",
    },
    {
      question: "How were these dishes picked?",
      answer:
        "Four rules, all from verified data: the lowest listed price is under $3, the dish lists 400 calories or fewer, its name has no spicy, Flamin' Hot, Diablo or Volcano in it, and it is on the current official menu. Drinks are not ranked here. Prices are reference ranges and vary by location.",
    },
    {
      question: "What is the cheapest dish for kids?",
      answer: cheapest
        ? `The ${cheapest.name}, at a reference price of ${priceRangeLabel(cheapest)} and ${cheapest.calories} calories. Prices are reference prices and vary by location.`
        : "No dish matches the picks on this page yet.",
    },
    {
      question: "How many of these dishes are vegetarian?",
      answer: `${vegetarianCount} of the ${dishes.length} dishes on this page are listed as vegetarian.`,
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
              { name: "Kids menu", path: "/us/kids-menu" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Kids menu" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell kids menu: small, cheap, mild picks</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell US has no official kids menu — so this page is not one. It is a picked list of{" "}
        {dishes.length} small, cheap and mild dishes from the regular menu that work well for
        kids, cheapest first below.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How the picks were chosen, from verified data only: the lowest listed price is under $3,
        the dish lists 400 calories or fewer, its name has no spicy, Flamin&apos; Hot, Diablo or
        Volcano in it, and it is on the current official menu. Drinks are not ranked here — the
        plainest drink under $3 is{" "}
        {cheapestDrink ? (
          <>
            <Link href={`/us/item/${cheapestDrink.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
              {cheapestDrink.name}
            </Link>
            , at {priceRangeLabel(cheapestDrink)} and {cheapestDrink.calories} calories
          </>
        ) : (
          "not verified"
        )}
        . Prices are reference ranges and vary by location.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        Independent reference guide — not affiliated with Taco Bell, and this site takes no orders.
      </p>

      <section aria-labelledby="dishes-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="dishes-heading" className="text-xl font-extrabold">
          {dishes.length} dishes that work well for kids, cheapest first
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Reference price", "Calories", "Vegetarian"]}
            rows={dishes.map((item) => ({
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: categoryName(item.category),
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

      <RelatedGuides current="/us/kids-menu" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
