import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell has no keto menu and certifies nothing as keto. The lowest-carb dishes by verified carbs, zero-carb drinks, and how to order.";
  return pageMetadata({
    title: "Taco Bell Keto — Low-Carb Options & How to Order",
    description,
    path: "/us/keto",
    keywords: [
      "taco bell keto menu",
      "taco bell keto",
      "taco bell keto options",
      "taco bell low carb",
      "taco bell keto tacos",
    ],
  });
}

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export default function KetoPage() {
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  // Dishes with a verified carbohydrate figure, excluding drinks and
  // desserts, at 30 g of total carbs or fewer — sorted lowest first.
  // Carbs, fiber, calories and prices are all from the site's verified
  // menu data (Taco Bell's Nutritionix table); nothing is estimated.
  const lowCarbMains = UNIQUE_MENU_ITEMS.filter(
    (i) =>
      i.nutrition.carbohydrates != null &&
      i.nutrition.carbohydrates <= 30 &&
      i.category !== "drinks" &&
      i.category !== "desserts",
  ).sort(
    (a, b) =>
      (a.nutrition.carbohydrates ?? Infinity) - (b.nutrition.carbohydrates ?? Infinity) ||
      a.name.localeCompare(b.name),
  );
  // Drinks with 0 g of verified carbs.
  const zeroCarbDrinks = UNIQUE_MENU_ITEMS.filter(
    (i) => i.category === "drinks" && i.nutrition.carbohydrates === 0,
  ).sort((a, b) => a.name.localeCompare(b.name));
  const withCarbs = UNIQUE_MENU_ITEMS.filter((i) => i.nutrition.carbohydrates != null).length;

  const faqs = [
    {
      question: "Is Taco Bell keto-friendly?",
      answer:
        "Taco Bell has no keto menu and certifies no dish as keto. The honest answer is that almost every main dish comes in a flour tortilla or with rice, so carbs add up fast. This page only lists the dishes with the fewest verified carbs — the lowest is Black Beans at 7 g of total carbs — and it is a lowest-carb guide, not a keto plan.",
    },
    {
      question: "What is the lowest-carb item at Taco Bell?",
      answer:
        "Black Beans, a side dish, lists 7 g of total carbs (3 g net carbs) and 50 calories. Among mains, the Crunchy Taco and the Nacho Cheese Doritos Locos Tacos tie at 13 g of total carbs. Zero-carb drinks are Diet Pepsi, Pepsi Zero Sugar, Lipton Unsweetened Iced Tea, Premium Hot Coffee, Regular Iced Coffee and MTN DEW Baja Blast Zero Sugar.",
    },
    {
      question: "Can I order a keto bowl at Taco Bell?",
      answer:
        "There is no verified low-carb bowl. Bowls have no tortilla, but the Veggie Bowl still lists 60 g of carbs because of the rice, and the Cantina Chicken Bowl and the Power Menu Bowl (Chicken) have no verified carbohydrate figure on this site, so they cannot be ranked. Do not assume a bowl is low-carb without a verified number.",
    },
    {
      question: "What can I drink on keto at Taco Bell?",
      answer:
        "Six drinks list 0 g of carbs: Diet Pepsi, Pepsi Zero Sugar, Lipton Unsweetened Iced Tea, Premium Hot Coffee, Regular Iced Coffee and MTN DEW Baja Blast Zero Sugar (15 calories). Most other drinks list 20 g or more of carbs, so check the drinks page before ordering.",
    },
    {
      question: "Does Fresco style make a Taco Bell dish keto?",
      answer:
        "No. Fresco style replaces cheese and sauces with pico de gallo — it does not remove the tortilla or the rice, which is where most of the carbs are. It can lower calories slightly, but it does not make a dish low-carb. Customization also changes the nutrition figures shown here, which are for the standard build only.",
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
              { name: "Keto", path: "/us/keto" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Keto" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell keto: the lowest-carb options</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell has <strong>no keto menu</strong> and certifies no dish as keto. This page does
        not call anything keto. It ranks the dishes with the fewest verified carbohydrates, so
        you can see what is actually low-carb and what is not. Keto eating usually means
        keeping carbs very low for the whole day — most plans aim for about 20–50 g of carbs a
        day — so even one 28 g taco is more than half a day&apos;s allowance on a strict plan.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="how-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="how-heading" className="text-xl font-extrabold">How this page works</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Every figure below comes from the site&apos;s verified menu data: total carbohydrates,
          fiber, calories and prices as published by Taco Bell (nutrition from Taco Bell&apos;s
          Nutritionix table). {withCarbs} of the {UNIQUE_MENU_ITEMS.length} dishes have a
          verified carbohydrate figure. The table shows the {lowCarbMains.length} dishes outside
          drinks and desserts at 30 g of total carbs or fewer, lowest first.{" "}
          <strong>Net carbs</strong> is total carbohydrates minus dietary fiber, both verified —
          that is the number keto eaters usually watch. Prices are reference ranges and vary by
          location. Figures are for the standard build only; customizing a dish changes them.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          {UNIQUE_MENU_ITEMS.length - withCarbs} dishes have no verified carbohydrate figure and
          are left out of this page, including combos and party packs, whose nutrition Taco Bell
          does not publish per item. A dish left out here is not low-carb or high-carb — its
          carbs are simply not verified.
        </p>
      </section>

      <section aria-labelledby="mains-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="mains-heading" className="text-xl font-extrabold">
          Lowest-carb dishes (30 g of carbs or fewer)
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Total carbs and net carbs are both verified figures. Only one dish on the whole menu —
          Black Beans — lists under 10 g of total carbs. The Naked Chicken Chalupa is the most
          keto-friendly main by the numbers: a fried chicken shell instead of a tortilla, 28 g of
          carbs and 19 g of protein, though at 430 calories it is not a light dish.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Total carbs", "Net carbs", "Calories", "Reference price", "Protein"]}
            showCategory
            rows={lowCarbMains.map((item) => {
              const carbs = item.nutrition.carbohydrates ?? 0;
              const fiber = item.nutrition.dietaryFiber;
              return {
                href: `/us/item/${item.slug}`,
                name: item.name,
                category: categoryName(item.category),
                values: [
                  `${carbs} g`,
                  fiber != null ? `${carbs - fiber} g` : "Not verified",
                  caloriesLabel(item),
                  priceRangeLabel(item),
                  item.nutrition.protein != null ? `${item.nutrition.protein} g` : "Not verified",
                ],
              };
            })}
          />
        </div>
      </section>

      <section aria-labelledby="drinks-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="drinks-heading" className="text-xl font-extrabold">Zero-carb drinks</h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          These {zeroCarbDrinks.length} drinks list 0 g of carbohydrates. Everything else on the{" "}
          <Link href="/us/menu/drinks" className="font-semibold text-[#5E2B97] hover:underline">
            drinks menu
          </Link>{" "}
          lists carbs — most list 20 g or more per medium serving.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Calories", "Reference price"]}
            showCategory={false}
            rows={zeroCarbDrinks.map((item) => ({
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: "Drinks",
              values: [caloriesLabel(item), priceRangeLabel(item)],
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="keep-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="keep-heading" className="text-xl font-extrabold">How to keep carbs down</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Pick a crunchy shell over a soft one.</strong> The same taco lists fewer
            carbs crunchy than soft in the verified data: the Crunchy Taco lists 13 g and the
            Soft Taco lists 18 g.
          </li>
          <li>
            <strong>Do not count on bowls.</strong> A bowl has no tortilla, but the Veggie Bowl
            still lists 60 g of carbs because of the rice, and the chicken bowls have no
            verified carbohydrate figure at all. There is no verified low-carb bowl on this
            site.
          </li>
          <li>
            <strong>Use sides instead of a second main.</strong> Black Beans (7 g of carbs, 50
            calories) and Pintos N Cheese (19 g, 170 calories) add food for far fewer carbs
            than a burrito, which lists 54 g or more.
          </li>
          <li>
            <strong>Do not expect Fresco style to fix carbs.</strong> It swaps cheese and
            sauces for pico de gallo. It does not remove the tortilla or the rice, so it does
            not make a dish low-carb. See{" "}
            <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
              how to customize
            </Link>{" "}
            for what each option actually changes.
          </li>
          <li>
            <strong>Drink zero-carb.</strong> A regular Baja Blast adds 280 calories and 74 g
            of carbs to a meal; the zero-sugar version lists 0 g of carbs and 15
            calories. Check the{" "}
            <Link href="/us/nutrition" className="font-semibold text-[#5E2B97] hover:underline">
              nutrition page
            </Link>{" "}
            for the full picture before ordering.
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
        This is an independent reference guide, not affiliated with Taco Bell and not medical
        advice. Taco Bell certifies no dish as keto. Figures are for standard builds; customizing
        changes them.
      </p>

      <RelatedGuides current="/us/keto" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
