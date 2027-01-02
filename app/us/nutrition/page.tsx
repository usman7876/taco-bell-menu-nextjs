import type { Metadata } from "next";
import Link from "next/link";
import { MENU_ITEMS, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import NutritionExplorer from "@/components/NutritionExplorer";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata({
  title: "Taco Bell Nutrition & Calories (US)",
  description:
    "Taco Bell calories for the US menu: listed calorie figures for 162 of 164 dishes, plus allergen and vegetarian notes. Unverified values are marked Not verified.",
  path: "/us/nutrition",
  keywords: ["Taco Bell nutrition", "Taco Bell calories"],
});

export default function NutritionPage() {
  const updated = latestVerified(MENU_ITEMS);
  const withNutrition = UNIQUE_MENU_ITEMS.filter(
    (i) => i.calories != null || Object.values(i.nutrition).some((v) => v != null),
  ).length;

  const faqs = [
    {
      question: "How many Taco Bell dishes have nutrition information on this site?",
      answer: `Nutrition is listed for ${withNutrition} of the ${UNIQUE_MENU_ITEMS.length} unique dishes on the US menu. The rest are shown as “Not verified” — never guessed.`,
    },
    {
      question: "Where do the nutrition figures come from?",
      answer:
        "Calories come from Taco Bell's own published menu, and full nutrition and allergens come from Taco Bell's own nutrition table (Nutritionix), verified 26 November 2026.",
    },
    {
      question: "What does “Not verified” mean?",
      answer:
        "It means this site could not confirm the figure from a published source, so no number is shown. Combos and party packs, for example, have no full nutrition in Taco Bell's table, so their protein, fat and other macros stay “Not verified”.",
    },
    {
      question: "Do customizations change the nutrition?",
      answer:
        "Yes. The figures on this site are for the standard build only — adding or removing ingredients changes the calories and macros, and Taco Bell publishes no figures for customized builds.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Nutrition Center", path: "/us/nutrition" }])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Nutrition Center" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Nutrition Center</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Nutrition for {withNutrition} of {UNIQUE_MENU_ITEMS.length} unique items on the US menu. Values come from
        published sources; anything we could not confirm is shown as “Not verified”, never guessed.
        Full nutrition tables are on every item page.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>
      <p className="mt-2 max-w-3xl text-sm text-[#6B6259]">
        Looking for allergens rather than calories? The{" "}
        <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
          allergen information page
        </Link>{" "}
        lists milk, gluten, wheat, egg and soy dish by dish.
      </p>

      <div className="mt-8">
        <NutritionExplorer items={UNIQUE_MENU_ITEMS} />
      </div>

      <section aria-labelledby="notes-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="notes-heading" className="text-xl font-extrabold">How to use this table</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#6B6259]">
          <li>Click any column heading to sort — lowest calories, highest protein, or lowest sodium.</li>
          <li>Use the vegetarian-only checkbox to narrow the table to vegetarian items.</li>
          <li>Click an item name to see its full nutrition table, ingredients and allergens.</li>
          <li>Nutrition values are per serving as published; customizations change the values.</li>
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

      <RelatedGuides current="/us/nutrition" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
