import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebApplicationJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import AllergenFinder from "@/components/AllergenFinder";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Pick an allergen — Milk, Gluten, Wheat, Eggs, Soy or MSG — and see which Taco Bell dishes have a verified allergen list without it. Never shown as safe.";
  return pageMetadata({
    title: "Taco Bell Allergen Finder — Dishes by Verified Allergen List",
    description,
    path: "/us/allergen-finder",
    keywords: [
      "taco bell allergen finder",
      "taco bell allergen menu",
      "taco bell allergens",
      "taco bell allergy friendly",
      "taco bell egg free",
      "taco bell soy free",
    ],
  });
}

// The finder works only from verified allergen lists (Taco Bell's own
// nutrition table, checked 26 Nov 2026). A dish with no verified list is
// shown as "not verified — cannot confirm", never as free of an allergen.
export default function AllergenFinderPage() {
  const verifiedCount = UNIQUE_MENU_ITEMS.filter((i) => i.allergens.length > 0).length;
  const unverifiedCount = UNIQUE_MENU_ITEMS.length - verifiedCount;
  const allergenCounts = Array.from(
    new Set(UNIQUE_MENU_ITEMS.flatMap((i) => i.allergens)),
  )
    .map((a) => ({
      allergen: a,
      count: UNIQUE_MENU_ITEMS.filter((i) => i.allergens.includes(a)).length,
    }))
    .sort((a, b) => b.count - a.count);

  const faqs = [
    {
      question: "How does the Taco Bell allergen finder work?",
      answer: `Pick an allergen and the tool sorts all ${UNIQUE_MENU_ITEMS.length} dishes into three groups: dishes whose verified allergen list does not include it, dishes whose verified list does, and dishes with no verified allergen data at all. Only ${verifiedCount} of ${UNIQUE_MENU_ITEMS.length} dishes have a verified allergen list, from Taco Bell's own nutrition table as checked on 26 November 2026, so the third group is large — ${unverifiedCount} dishes.`,
    },
    {
      question: "If a dish is in the first list, is it safe for my allergy?",
      answer:
        "It means the dish's verified allergen list, from Taco Bell's own nutrition table, does not include that allergen. That is the strongest signal available here, but it is not a guarantee: recipes change, and Taco Bell kitchens handle many ingredients in shared spaces, so cross-contact is possible. If an allergen is a health risk for you, confirm with the restaurant before ordering.",
    },
    {
      question: "Why do so many dishes say not verified?",
      answer: `Taco Bell's nutrition table does not list combos or party packs at all, and some newer items have not been added to it. ${unverifiedCount} of the ${UNIQUE_MENU_ITEMS.length} dishes on this site therefore have no verified allergen data. They are shown separately rather than guessed at — a dish in the not-verified group may or may not contain the allergen.`,
    },
    {
      question: "Which allergen is hardest to avoid at Taco Bell?",
      answer: `Milk. It appears in ${allergenCounts.find((a) => a.allergen === "Milk")?.count ?? "most"} of the ${verifiedCount} verified allergen lists, because cheese, sour cream and creamy sauces are in most dishes. The dairy-free guide covers what that means for ordering. Gluten and Wheat are next, from tortillas and breaded items; the gluten-free guide lists the dishes whose verified list contains neither.`,
    },
    {
      question: "Does customizing a dish change its allergens?",
      answer:
        "It can remove ingredients — Fresco style removes cheese and sauces, for example — but the allergen list for a customized build is not verified on this site, and the finder only knows the standard build. The customize guide explains what each option removes; confirm the result with the restaurant.",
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
              { name: "Allergen finder", path: "/us/allergen-finder" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      {/* WebApplication: this page is a real interactive tool. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify(
            buildWebApplicationJsonLd({
              name: "Taco Bell Allergen Finder",
              path: "/us/allergen-finder",
              description:
                "Pick an allergen and see which Taco Bell dishes have a verified allergen list without it. Dishes without verified data are never shown as safe.",
            }),
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Allergen finder" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell allergen finder</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Pick an allergen and see which dishes have a <strong>verified allergen list</strong>{" "}
        without it. {verifiedCount} of {UNIQUE_MENU_ITEMS.length} dishes have a verified list,
        from Taco Bell&apos;s own nutrition table; the other {unverifiedCount} are shown as{" "}
        <strong>not verified — cannot confirm</strong>, never as safe. Milk is the hardest to
        avoid, in {allergenCounts.find((a) => a.allergen === "Milk")?.count} of the{" "}
        {verifiedCount} verified lists.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Allergen data last verified: November 26, 2026 · Source: Taco Bell&apos;s own nutrition
        table (Nutritionix)
      </p>

      <div className="mt-8">
        <AllergenFinder />
      </div>

      <section aria-labelledby="how-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="how-heading" className="text-xl font-extrabold">How to read these results</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          The allergens in the verified data are{" "}
          {allergenCounts.map((a) => `${a.allergen} (${a.count} dishes)`).join(", ")}. A dish
          in the first group has a verified list that does not name the allergen you picked.
          That is useful for narrowing a menu down, and it is where this tool stops: it cannot
          promise a dish is free of an allergen, because ingredients and preparation vary by
          restaurant and over time.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          For the full per-dish table and Taco Bell&apos;s own allergen statements, see the{" "}
          <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
            allergen guide
          </Link>
          . Ordering around specific allergens is covered by the{" "}
          <Link href="/us/dairy-free" className="font-semibold text-[#5E2B97] hover:underline">
            dairy-free guide
          </Link>{" "}
          and the{" "}
          <Link href="/us/gluten-free" className="font-semibold text-[#5E2B97] hover:underline">
            gluten-free guide
          </Link>
          , and what customization removes is in the{" "}
          <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
            customize guide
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
        This is an independent reference guide, not affiliated with Taco Bell, and it is not
        medical advice. Allergen lists are the standard builds as published in Taco Bell&apos;s
        nutrition table on 26 November 2026. Always confirm ingredients with the restaurant
        before ordering if you have a food allergy.
      </p>

      <RelatedGuides current="/us/allergen-finder" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
