import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { countWithVerifiedAllergens, glutenFreeDishes } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell gluten-free options in the US: the dishes whose verified allergen list contains no Gluten or Wheat. A guide, not a guarantee.";
  return pageMetadata({
    title: "Taco Bell Gluten-Free Options (US) — A Guide, Not a Guarantee",
    description,
    path: "/us/gluten-free",
    keywords: ["Taco Bell gluten free", "gluten free Taco Bell", "Taco Bell gluten free menu", "Taco Bell allergens gluten"],
  });
}

export default function GlutenFreePage() {
  const dishes = glutenFreeDishes();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const verifiedCount = countWithVerifiedAllergens();
  const unverifiedCount = UNIQUE_MENU_ITEMS.length - verifiedCount;
  const withGluten = verifiedCount - dishes.length;

  const faqs = [
    {
      question: "Is any Taco Bell food gluten-free?",
      answer:
        "Taco Bell does not claim “gluten-free” for any of its food, according to its allergen page. This page is a guide to the dishes whose verified allergen list contains no Gluten or Wheat — it is not a guarantee, and it does not change Taco Bell's position. If you need to avoid gluten, check Taco Bell's own allergen tool and confirm with the restaurant before ordering.",
    },
    {
      question: "Why are only a few dishes listed here?",
      answer: `Only ${verifiedCount} of the ${UNIQUE_MENU_ITEMS.length} dishes have a verified allergen list at all. Of those, ${withGluten} contain Gluten and/or Wheat, leaving ${dishes.length} with neither. The other ${unverifiedCount} dishes have no verified allergen data — combos and party packs are not in Taco Bell's nutrition table at all — so they are left out rather than guessed at. An empty allergen list on this site means “not verified”, never “contains no allergens”.`,
    },
    {
      question: "What counts as gluten on this page?",
      answer:
        "Gluten and Wheat — the two gluten-containing allergens in Taco Bell's 11-allergen tool (Eggs, Fish, Gluten, Milk, MSG, Peanuts, Sesame, Shellfish, Soy, Tree Nuts, Wheat). A dish is listed here only when its verified allergen list contains neither of the two. The table shows each dish's full verified allergen list, so you can see what else it contains.",
    },
    {
      question: "Can I rely on this page if I have coeliac disease?",
      answer:
        "No. This page only reads the allergen lists Taco Bell publishes — it cannot promise a dish is safe for you, and cross-contact can happen. If you have coeliac disease or a severe gluten sensitivity, use Taco Bell's own allergen tool and confirm with the restaurant before ordering.",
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
              { name: "Gluten-free options", path: "/us/gluten-free" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Gluten-free options" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell gluten-free options: a guide, not a guarantee</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell does not certify any item gluten-free, and cross-contact is possible — so this
        page promises nothing. What it does list is the {dishes.length} dishes whose verified
        allergen list, from Taco Bell&apos;s own nutrition table, contains neither Gluten nor
        Wheat.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How this page works: a dish is listed only when it has a verified allergen list ({" "}
        {verifiedCount} of the {UNIQUE_MENU_ITEMS.length} dishes do) and that list contains
        neither Gluten nor Wheat. {withGluten} dishes with verified allergen data do contain
        Gluten and/or Wheat, so they are not listed. The other {unverifiedCount} dishes have no
        verified allergen data at all — combos and party packs are not in Taco Bell&apos;s
        nutrition table — so they are left out rather than guessed at. Prices are reference
        ranges and vary by location; calories are shown where verified, and the table says
        &ldquo;Not verified&rdquo; where Taco Bell publishes no figure.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        For the full picture, see the{" "}
        <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
          allergen guide
        </Link>
        . Whatever this page says, use Taco Bell&apos;s own allergen tool before ordering.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        Independent reference guide — not affiliated with Taco Bell, and this site takes no orders.
      </p>

      <section aria-labelledby="dishes-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="dishes-heading" className="text-xl font-extrabold">
          Dishes with no Gluten or Wheat in their verified allergen list
        </h2>
        <div className="mt-4">
          <GuideTable
            headers={["Reference price", "Calories", "Verified allergens"]}
            rows={dishes.map((item) => ({
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: categoryName(item.category),
              values: [
                priceRangeLabel(item),
                caloriesLabel(item),
                item.allergens.join(", "),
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

      <RelatedGuides current="/us/gluten-free" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
