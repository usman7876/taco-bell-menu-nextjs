import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell has no vegan-certified menu. Which vegetarian dishes can be customized without dairy, what Fresco style removes, and what to ask at the counter.";
  return pageMetadata({
    title: "Taco Bell Vegan Guide — Vegan Menu & How to Order",
    description,
    path: "/us/vegan-guide",
    keywords: [
      "taco bell vegan menu",
      "taco bell vegan options",
      "taco bell vegan items",
      "taco bell vegan burrito",
      "taco bell vegan taco",
      "taco bell menu vegan",
    ],
  });
}

/**
 * Dairy or egg words in an item's listed ingredients. Used only to sort
 * dishes into the two tables below — "no dairy or egg in the listed
 * ingredients" is not a vegan claim, and the page says so everywhere.
 */
function hasDairyOrEgg(ingredients: string[]): boolean {
  return ingredients.some((ing) => /cheese|sour cream|egg|frosting|milk|butter|cream/i.test(ing));
}

/** Cheese and sauce ingredients in a dish — what Fresco style replaces. */
function cheeseAndSauces(ingredients: string[]): string[] {
  return ingredients.filter((ing) => /cheese|sour cream|sauce/i.test(ing));
}

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export default function VeganGuidePage() {
  // Vegetarian food dishes (drinks and party packs left out) that list
  // "Fresco style" as a customisation. Fresco style replaces cheese and
  // sauces with freshly prepared pico de gallo.
  const frescoDishes = UNIQUE_MENU_ITEMS.filter(
    (i) =>
      i.vegetarian &&
      i.category !== "drinks" &&
      i.category !== "party-packs" &&
      i.customization.includes("Fresco style"),
  ).sort((a, b) => a.name.localeCompare(b.name));
  // Vegetarian food dishes with no dairy or egg in their listed
  // ingredients. Still not labeled vegan: nothing here is certified
  // vegan, and Taco Bell warns about shared oil and cross-contact.
  const noDairyDishes = UNIQUE_MENU_ITEMS.filter(
    (i) =>
      i.vegetarian &&
      i.category !== "drinks" &&
      i.category !== "party-packs" &&
      i.ingredients.length > 0 &&
      !hasDairyOrEgg(i.ingredients),
  ).sort((a, b) => a.name.localeCompare(b.name));

  const faqs = [
    {
      question: "Does Taco Bell have a vegan menu?",
      answer:
        "No. Taco Bell publishes no vegan-certified menu, and no dish on the current US menu is certified vegan. Its vegetarian dishes are certified by the American Vegetarian Association and are lacto-ovo, which means they may contain dairy and eggs but no meat. This guide only shows how vegetarian dishes can be customized — it does not label any dish vegan.",
    },
    {
      question: "Is anything at Taco Bell vegan?",
      answer:
        "Nothing is certified vegan. The closest options are the vegetarian dishes in the table below with no dairy or egg in their listed ingredients — Black Beans, Black Beans and Rice, Hash Brown, Chips and Guacamole and Cinnamon Twists — but even those are not certified vegan, and Taco Bell warns that the same frying oil may be used for items that could contain meat and that cross-contact may occur. Confirm ingredients with the restaurant before ordering.",
    },
    {
      question: "What does Fresco style do?",
      answer:
        "Fresco style replaces cheese and sauces with freshly prepared pico de gallo. It is offered on many tacos, burritos and specialties through Taco Bell's customizer. Ordering a vegetarian dish Fresco style removes the cheese and sauces from the standard build, but the result is still not certified vegan — the tortilla, beans and other ingredients are not verified vegan, so confirm at the restaurant.",
    },
    {
      question: "Can I order a vegan burrito or taco at Taco Bell?",
      answer:
        "You can order a vegetarian burrito or taco and customize it: ask for Fresco style where the dish lists it, and swap beef for black beans where that option is listed. For example, the Spicy Potato Soft Taco, Bean Burrito and Cheesy Bean and Rice Burrito all list Fresco style. Prices and calories on this site apply to the standard build only — customization changes both, and the customized dish is not certified vegan.",
    },
    {
      question: "Are Taco Bell's refried beans vegan?",
      answer:
        "Taco Bell says its vegetarian menu includes items with vegan refried beans or black beans. But the dishes built with them — such as the Bean Burrito or Cheesy Bean and Rice Burrito — also contain cheese or sauces in the standard build, so ask for Fresco style if you want the cheese and sauces replaced, and confirm with the restaurant.",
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
              { name: "Vegan Guide", path: "/us/vegan-guide" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Vegan Guide" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell vegan guide</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell publishes <strong>no vegan-certified menu</strong>, and no dish on the current
        US menu is certified vegan. This guide does not label any dish vegan. It shows, from the
        site&apos;s own verified menu data, which vegetarian dishes can be customized — for
        example by ordering Fresco style — and which dishes have no dairy or egg in their listed
        ingredients. Treat everything here as customization guidance, and confirm ingredients with
        the restaurant before ordering.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">Last updated: {formatDate("2026-11-26")}</p>

      <section aria-labelledby="why-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="why-heading" className="text-xl font-extrabold">Why nothing here is called vegan</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Taco Bell&apos;s vegetarian dishes are certified by the American Vegetarian Association
          (AVA) and are <strong>lacto-ovo</strong> — a word that means they may contain dairy
          (milk, cheese) and eggs, but no meat. Taco Bell also says its vegetarian menu includes
          items with vegan refried beans or black beans, but the dishes built with them still
          contain cheese or sauces unless you customize them. And Taco Bell warns that the same
          frying oil may be used to prepare items that could contain meat, that vegetarian and
          meat ingredients are handled in common, and that cross-contact may occur. So a dish can
          be customized to remove dairy and still not be vegan — only Taco Bell could certify
          that, and it does not.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          One piece of history: in 2023 Taco Bell launched its first AVA-certified vegan
          limited-time item, Nacho Fries with Vegan Nacho Sauce. That was a limited-time offer,
          not a permanent menu item, and it is not on the current menu on this site.
        </p>
        <p className="mt-3 text-xs text-[#6B6259]">
          Sources: tacobell.com/food/vegetarian and tacobell.com/purpose/food-timeline, checked
          26 November 2026.
        </p>
      </section>

      <section aria-labelledby="fresco-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="fresco-heading" className="text-xl font-extrabold">
          Vegetarian dishes you can order Fresco style
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          <strong>Fresco style</strong> replaces cheese and sauces with freshly prepared pico de
          gallo. These {frescoDishes.length} vegetarian dishes list Fresco style as a
          customization in the site&apos;s menu data. The table shows the cheese and sauces in
          the standard build that Fresco style replaces — prices and calories are for the
          standard build only, and customization changes both.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Reference price", "Calories", "Cheese & sauces replaced"]}
            showCategory
            rows={frescoDishes.map((item) => ({
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: categoryName(item.category),
              values: [
                priceRangeLabel(item),
                caloriesLabel(item),
                cheeseAndSauces(item.ingredients).join(", ") || "—",
              ],
            }))}
          />
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          Ordering one of these Fresco style does not make it vegan — the tortilla, beans and
          other ingredients are not verified vegan. Confirm with the restaurant.
        </p>
      </section>

      <section aria-labelledby="nodairy-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="nodairy-heading" className="text-xl font-extrabold">
          Vegetarian dishes with no dairy or egg in the listed ingredients
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          These {noDairyDishes.length} vegetarian dishes list no cheese, sour cream, egg or other
          dairy in their ingredients on this site. That is a fact about the listed ingredients
          only — <strong>not a vegan claim</strong>. Taco Bell warns about shared frying oil and
          cross-contact, and none of these dishes is certified vegan.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Reference price", "Calories", "Allergens listed"]}
            showCategory
            rows={noDairyDishes.map((item) => ({
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: categoryName(item.category),
              values: [
                priceRangeLabel(item),
                caloriesLabel(item),
                item.allergens.length > 0 ? item.allergens.join(", ") : "Not verified",
              ],
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="how-heading" className="text-xl font-extrabold">How to order</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            Start from a vegetarian dish — see the{" "}
            <Link href="/us/menu/vegetarian-options" className="font-semibold text-[#5E2B97] hover:underline">
              vegetarian menu
            </Link>{" "}
            or the{" "}
            <Link href="/us/vegetarian-guide" className="font-semibold text-[#5E2B97] hover:underline">
              vegetarian guide
            </Link>
            .
          </li>
          <li>
            Ask for <strong>Fresco style</strong> where the dish lists it — it replaces cheese
            and sauces with pico de gallo.
          </li>
          <li>
            On beef dishes, ask to <strong>swap beef for black beans</strong> where that option
            is listed — it makes the dish vegetarian, but the cheese and sauces stay unless you
            also order Fresco style.
          </li>
          <li>
            On Nacho Fries, ask to <strong>swap nacho cheese sauce for guacamole</strong> — that
            option is listed for regular Nacho Fries only, not Large Nacho Fries.
          </li>
          <li>
            Confirm ingredients with the restaurant, and expect the price and calories to change
            from the standard build shown on this site. See{" "}
            <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
              how to customize
            </Link>{" "}
            for the full list of options, and the{" "}
            <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
              allergen guide
            </Link>{" "}
            before ordering if you have an allergy.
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
        This is an independent reference guide, not affiliated with Taco Bell. Taco Bell does not
        certify any current menu item as vegan — confirm ingredients with the restaurant before
        ordering.
      </p>

      <RelatedGuides current="/us/vegan-guide" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
