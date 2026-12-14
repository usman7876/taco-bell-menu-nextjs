import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { countWithVerifiedAllergens, dairyFreeDishes } from "@/lib/guides";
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
    "Taco Bell dairy-free options in the US: dishes whose verified allergen list contains no Milk, and why the list is so short. A guide, not a guarantee.";
  return pageMetadata({
    title: "Taco Bell Dairy-Free Options (US) — A Guide, Not a Guarantee",
    description,
    path: "/us/dairy-free",
    keywords: [
      "Taco Bell dairy free",
      "dairy free Taco Bell",
      "Taco Bell dairy free options",
      "Taco Bell no dairy",
    ],
  });
}

export default function DairyFreePage() {
  const dishes = dairyFreeDishes();
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const verifiedCount = countWithVerifiedAllergens();
  const unverifiedCount = UNIQUE_MENU_ITEMS.length - verifiedCount;
  const withMilk = verifiedCount - dishes.length;
  const names = dishes.map((d) => d.name).join(", ");

  const faqs = [
    {
      question: "Does Taco Bell have dairy-free options?",
      answer: `Very few that can be verified. Of the ${verifiedCount} dishes with a verified allergen list from Taco Bell's own nutrition table, ${withMilk} contain Milk. Only ${dishes.length === 1 ? "one dish" : `${dishes.length} dishes`} — ${names} — ${dishes.length === 1 ? "has" : "have"} a verified allergen list with no Milk in it. That is the honest state of the data, and this page does not pad the list with guesses.`,
    },
    {
      question: "Why is the dairy-free list so short?",
      answer: `Two reasons. First, cheese, sour cream and creamy sauces are in most Taco Bell dishes, so Milk appears in ${withMilk} of the ${verifiedCount} verified allergen lists. Second, ${unverifiedCount} of the ${UNIQUE_MENU_ITEMS.length} dishes have no verified allergen data at all — combos and party packs are not in Taco Bell's nutrition table — so they are left out rather than guessed at. A dish missing from this page is not confirmed to contain dairy; its allergens are simply not verified.`,
    },
    {
      question: "Can I order a dish without cheese to make it dairy-free?",
      answer:
        "You can ask for no cheese, no sour cream and no creamy sauces, and Fresco style replaces cheese and sauces with pico de gallo. But a customized dish is not the standard build this page checks, its allergen status is not verified here, and cross-contact can still happen. If you have a milk allergy, use Taco Bell's own allergen tool and confirm with the restaurant before ordering.",
    },
    {
      question: "Can I rely on this page if I have a milk allergy?",
      answer:
        "No. This page only reads the allergen lists Taco Bell publishes — it cannot promise a dish is safe for you, recipes change, and cross-contact can happen in a kitchen that handles cheese all day. Use Taco Bell's own allergen tool and confirm with the restaurant before ordering.",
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
              { name: "Dairy-free options", path: "/us/dairy-free" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Dairy-free options" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        Taco Bell dairy-free options: a guide, not a guarantee
      </h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        The honest answer first: on verified data, Taco Bell is a hard place to eat dairy-free.{" "}
        {withMilk} of the {verifiedCount} dishes with a verified allergen list contain Milk.
        This page lists the {dishes.length === 1 ? "one dish" : `${dishes.length} dishes`} whose
        verified allergen list, from Taco Bell&apos;s own nutrition table, contains no Milk —
        and explains what the short list does and does not mean.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        How this page works: a dish is listed only when it has a verified allergen list ({" "}
        {verifiedCount} of the {UNIQUE_MENU_ITEMS.length} dishes do) and that list does not
        contain Milk. The other {unverifiedCount} dishes have no verified allergen data at all —
        combos and party packs are not in Taco Bell&apos;s nutrition table — so they are left
        out rather than guessed at. <strong>Absence from this list does not mean a dish contains
        dairy</strong>; it means its allergens are not verified. Prices are reference ranges and
        vary by location.
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        For the full picture, see the{" "}
        <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
          allergen guide
        </Link>
        . Whatever this page says, use Taco Bell&apos;s own allergen tool before ordering —
        cross-contact is possible.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        Independent reference guide — not affiliated with Taco Bell, and this site takes no orders.
      </p>

      <section aria-labelledby="dishes-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="dishes-heading" className="text-xl font-extrabold">
          Dishes with no Milk in their verified allergen list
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
        <p className="mt-3 text-sm text-[#6B6259]">
          The table shows each dish&apos;s full verified allergen list, so you can see what else
          it contains. A short list is the data being honest, not a page that needs padding:
          cheese and creamy sauces put Milk in almost every verified dish.
        </p>
      </section>

      <section aria-labelledby="order-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="order-heading" className="text-xl font-extrabold">
          Ordering with less dairy — and its limits
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Ask for no cheese, no sour cream, no creamy sauces.</strong> That removes the
            obvious dairy from a standard build, but the customized dish is not the build this
            page checks and its allergen status is not verified here. See{" "}
            <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
              how to customize
            </Link>
            .
          </li>
          <li>
            <strong>Fresco style</strong> replaces cheese and sauces with pico de gallo. It is the
            closest standard option to dairy-free ordering, but it is still a customization, not
            a certified dairy-free dish.
          </li>
          <li>
            <strong>Vegetarian does not mean dairy-free.</strong> Most vegetarian dishes on this
            site contain cheese — check the{" "}
            <Link href="/us/vegetarian-guide" className="font-semibold text-[#5E2B97] hover:underline">
              vegetarian guide
            </Link>{" "}
            against the allergen lists, not the vegetarian flag.
          </li>
          <li>
            <strong>Confirm with the restaurant.</strong> Cross-contact can happen, recipes
            change, and this page cannot promise any dish is safe for a milk allergy.
          </li>
        </ul>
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

      <RelatedGuides current="/us/dairy-free" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
