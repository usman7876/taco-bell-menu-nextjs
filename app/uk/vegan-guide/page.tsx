import type { Metadata } from "next";
import Link from "next/link";
import { UK_CATEGORIES, UNIQUE_UK_MENU_ITEMS } from "@/lib/data/menu-uk";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDateGB, latestVerified, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import UkPriceNote from "@/components/UkPriceNote";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell UK vegan options explained honestly: no dish is certified vegan in our data. Vegetarian dishes, black-bean fillings, prices and calories.";
  return pageMetadata({
    title: "Taco Bell UK Vegan Guide — Vegan Options & How to Order",
    description,
    path: "/uk/vegan-guide",
    keywords: [
      "taco bell uk vegan options",
      "taco bell uk vegan",
      "taco bell vegan uk",
      "taco bell uk vegetarian options",
    ],
    locale: "en_GB",
  });
}

/**
 * Dairy or egg words in an item's listed ingredients. Used only to sort
 * dishes into the table below — "no dairy or egg in the listed
 * ingredients" is not a vegan claim, and the page says so everywhere.
 * Allergen declarations were adopted 15 Dec 2026; this sorting still
 * uses listed ingredients and is labelled as not a vegan claim.
 */
function hasDairyOrEgg(ingredients: string[]): boolean {
  return ingredients.some((ing) =>
    /cheese|sour cream|egg|milk|butter|cream|ranch|caramel|chocolate/i.test(ing),
  );
}

function categoryName(slug: string): string {
  return UK_CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export default function UkVeganGuidePage() {
  const updated = latestVerified(UNIQUE_UK_MENU_ITEMS);
  const vegetarian = UNIQUE_UK_MENU_ITEMS.filter((i) => i.vegetarian);
  // Vegetarian food (drinks left out) with no dairy or egg in the listed
  // ingredients. Still not labelled vegan: nothing here is certified
  // vegan; allergen declarations checked 15 Dec 2026, cross-contact remains.
  const noDairyListed = vegetarian
    .filter(
      (i) =>
        i.category !== "drinks" &&
        i.ingredients.length > 0 &&
        !hasDairyOrEgg(i.ingredients),
    )
    .sort((a, b) => a.name.localeCompare(b.name));
  // Dishes where the menu data lists a black-bean filling choice.
  const blackBeanChoice = UNIQUE_UK_MENU_ITEMS.filter((i) =>
    i.customization.some((c) => /black beans/i.test(c)),
  ).sort((a, b) => a.name.localeCompare(b.name));
  // Vegetarian mains: burritos, specialities, meals and the official
  // Vegetarian category's box — all contain cheese or sour cream as
  // listed, which is the point the page makes.
  const vegMains = vegetarian
    .filter((i) => ["burritos", "specialities", "meals", "vegetarian-cravings"].includes(i.category))
    .sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity));

  const faqs = [
    {
      question: "Does Taco Bell UK have vegan options?",
      answer: `Nothing on the UK menu is certified vegan in the data this site holds, so no dish is labelled vegan on this page. Allergen declarations from Taco Bell UK's official ingredient statements were checked on 15 December 2026 and are shown on each item page, but cross-contact in the kitchen is possible. What does exist: ${vegetarian.length} dishes listed as vegetarian, an official Vegetarian category with six dishes, and ${blackBeanChoice.length} dishes where you can choose a black-bean filling instead of beef or chicken. Treat this page as ordering guidance and confirm ingredients in store or in the app.`,
    },
    {
      question: "What can vegans eat at Taco Bell UK?",
      answer:
        "The closest options in the listed ingredients are sides and fries: Black Beans (83 kcal), Seasoned Rice (160 kcal), Guacamole (34 kcal), Jalapeños (2 kcal) and Seasoned Fries list no cheese, sour cream, egg or other dairy in their ingredients on this site. That is a fact about the listed ingredients only — seasoning blends and frying oil are not verified here, and none of these is certified vegan. Confirm before ordering.",
    },
    {
      question: "Can I order a vegan burrito or taco at Taco Bell UK?",
      answer:
        "You can build towards one: the Crunchy Taco, Soft Taco, Crunchwrap Supreme, Chalupa Supreme and Cheesy Gordita Crunch all list a choice of filling including black beans. Cheese, sour cream and sauces would still need to come off, and whether the restaurant can do that for a given dish is not verified in this site's data — ask when ordering. The vegetarian burritos as listed (7 Layer Burrito, Double Cheesy Black Bean Cravings Burrito) both contain cheese, and the 7 Layer also contains sour cream.",
    },
    {
      question: "Are Taco Bell UK fries vegan?",
      answer:
        "Seasoned Fries declare barley, wheat and sulphites in Taco Bell UK's official ingredient statements (checked 15 December 2026), with no milk or egg declared — but they are not certified vegan, frying oil and cross-contact are not guaranteed, so the honest answer is still: not verified as vegan. Cheesy Topped Fries are not vegan as listed; they come with nacho cheese sauce and sour cream.",
    },
    {
      question: "How much do the vegetarian options cost at Taco Bell UK?",
      answer:
        "Prices here are delivery reference prices from Just Eat, Taco Bell Holborn, London, seen 30 November 2026 — not official or national prices, and higher than in-store. Vegetarian mains run from the £1.99 Cheesy Roll-Up to the £12.49 Veggie Deluxe Box at those reference prices. Always check the price in the Taco Bell app or in store before ordering.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/uk" },
              { name: "Vegan Guide", path: "/uk/vegan-guide" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "Vegan Guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell UK vegan guide</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Honest answer first: <strong>no dish on the Taco Bell UK menu is certified vegan</strong>{" "}
        in the data this site holds, so this guide does not label any dish vegan. Allergen
        declarations were checked against Taco Bell UK&apos;s official ingredient statements on
        15 December 2026 and appear on each item page, but kitchen cross-contact is possible. What it does show, from the site&apos;s own UK menu
        data, is the {vegetarian.length} dishes listed as vegetarian, the dishes where you can
        choose a black-bean filling, and which vegetarian dishes list no dairy or egg in their
        ingredients. Confirm ingredients in store or in the app before ordering.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        UK menu data last verified: {updated ? formatDateGB(updated) : "Not verified"}
      </p>
      <UkPriceNote />

      <section aria-labelledby="why-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="why-heading" className="text-xl font-extrabold">Why nothing here is called vegan</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          The UK data on this site comes from Taco Bell UK&apos;s official menu pages (items,
          descriptions, vegetarian flags), its official nutrition table and ingredient
          statements (calories, full nutrition and allergens, checked 15 December 2026) and
          Just Eat delivery prices for one London branch. Even with declared allergens, without
          a vegan certification from Taco Bell — and with kitchen cross-contact possible —
          calling a dish vegan would be a guess. Vegetarian on this page means exactly what the official menu flag means:
          no meat. Cheese, sour cream and creamy sauces are still in most vegetarian mains as
          listed.
        </p>
      </section>

      <section aria-labelledby="nodairy-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="nodairy-heading" className="text-xl font-extrabold">
          Vegetarian dishes with no dairy or egg in the listed ingredients
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          These {noDairyListed.length} vegetarian dishes list no cheese, sour cream, egg, ranch
          or other dairy in their ingredients on this site. That is a fact about the listed
          ingredients only — <strong>not a vegan claim</strong>. Seasoning blends, dips and
          frying oil are not verified here. Prices are delivery reference prices (Just Eat, Taco
          Bell Holborn, London); calories are official where published and &ldquo;Not
          verified&rdquo; where they are not.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Delivery reference price", "Calories"]}
            showCategory
            rows={noDairyListed.map((item) => ({
              href: `/uk/item/${item.slug}`,
              name: item.name,
              category: categoryName(item.category),
              values: [priceRangeLabel(item), caloriesLabel(item)],
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="mains-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="mains-heading" className="text-xl font-extrabold">Vegetarian mains — and what is in them</h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Every vegetarian main on the UK menu contains cheese or sour cream as listed, which is
          why none of them is vegan as served. The official{" "}
          <Link href="/uk/menu/vegetarian-cravings" className="font-semibold text-[#5E2B97] hover:underline">
            Vegetarian category
          </Link>{" "}
          lists six dishes; these are the mains among the {vegetarian.length} vegetarian-flagged
          dishes, cheapest first by delivery reference price.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Delivery reference price", "Calories", "Dairy in listed ingredients"]}
            showCategory
            rows={vegMains.map((item) => ({
              href: `/uk/item/${item.slug}`,
              name: item.name,
              category: categoryName(item.category),
              values: [
                priceRangeLabel(item),
                caloriesLabel(item),
                item.ingredients
                  .filter((ing) => /cheese|sour cream|cream/i.test(ing))
                  .join(", ") || "—",
              ],
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="how-heading" className="text-xl font-extrabold">How to order</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Choose the black-bean filling where it is listed.</strong> These{" "}
            {blackBeanChoice.length} dishes list &ldquo;seasoned beef, grilled chicken or black
            beans&rdquo; as the filling choice:{" "}
            {blackBeanChoice.map((item, i) => (
              <span key={item.slug}>
                {i > 0 ? ", " : ""}
                <Link href={`/uk/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  {item.name}
                </Link>
              </span>
            ))}
            . That makes the filling meat-free; cheese, sour cream and sauces are a separate
            question.
          </li>
          <li>
            <strong>Ask for cheese, sour cream and creamy sauces to be left off.</strong> Whether
            a given dish can be changed that way is not verified in this site&apos;s data, so
            ask when ordering rather than assuming.
          </li>
          <li>
            <strong>Build a meal from sides if in doubt.</strong> Black Beans, Seasoned Rice,
            Guacamole and Jalapeños list no dairy or egg in their ingredients and cost £1.49–
            £2.29 each at delivery reference prices.
          </li>
          <li>
            <strong>Confirm in store or in the app.</strong> Allergens, seasoning blends and
            frying oil are not verified here. Prices are delivery reference prices from Just
            Eat, Taco Bell Holborn — see{" "}
            <Link href="/uk/prices-explained" className="font-semibold text-[#5E2B97] hover:underline">
              why UK prices here are reference prices
            </Link>
            .
          </li>
        </ol>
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
        This is an independent reference guide, not affiliated with Taco Bell. No UK dish is
        certified vegan in the data this site holds; allergen declarations were checked 15 December 2026 but cross-contact is possible —
        confirm ingredients before ordering. Back to the{" "}
        <Link href="/uk/menu" className="font-semibold text-[#5E2B97] hover:underline">
          full UK menu
        </Link>
        .
      </p>

      <RelatedGuides current="/uk/vegan-guide" hrefs={["/uk/vegan-guide", "/uk/prices-explained"]} heading="More UK guides" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
