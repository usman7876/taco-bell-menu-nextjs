import Link from "next/link";
import type { Metadata } from "next";
import { UK_CATEGORIES, UK_MENU_ITEMS, UNIQUE_UK_MENU_ITEMS, dedupeUKItems } from "@/lib/data/menu-uk";
import { SITE_NAME } from "@/lib/site";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDateGB, latestVerified } from "@/lib/format";
import { ReviewedBy } from "@/components/AuthorBox";
import UkItemCard from "@/components/UkItemCard";
import UkPriceNote from "@/components/UkPriceNote";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata({
  // Absolute title: the layout's "%s | Taco Bell Menu" template would
  // otherwise repeat the site name. The title below already contains it.
  absoluteTitle: "Taco Bell Menu (UK): Prices, Calories & Nutrition",
  title: "Taco Bell Menu (UK): Prices, Calories & Nutrition",
  description:
    "The full UK Taco Bell menu: delivery reference prices and calories for 93 dishes across 13 categories. Prices from Just Eat, Taco Bell Holborn.",
  path: "/uk",
  keywords: ["Taco Bell menu UK", "Taco Bell UK prices", "Taco Bell UK calories", "Taco Bell UK menu"],
  locale: "en_GB",
});

function SectionHead({ title, subtitle, href, linkLabel }: { title: string; subtitle: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-extrabold">{title}</h2>
        <p className="mt-1 text-sm text-[#6B6259]">{subtitle}</p>
      </div>
      {href ? (
        <Link href={href} className="shrink-0 text-sm font-bold text-[#5E2B97] hover:underline">
          {linkLabel ?? "See all →"}
        </Link>
      ) : null}
    </div>
  );
}

export default function UkHomePage() {
  const updated = latestVerified(UK_MENU_ITEMS);
  const pricedUnique = UNIQUE_UK_MENU_ITEMS.filter((i) => i.priceMin != null && i.priceMax != null);
  const menuPriceMin =
    pricedUnique.length > 0 ? Math.min(...pricedUnique.map((i) => i.priceMin as number)) : null;
  const menuPriceMax =
    pricedUnique.length > 0 ? Math.max(...pricedUnique.map((i) => i.priceMax as number)) : null;
  const cheapestItem =
    pricedUnique.length > 0
      ? pricedUnique.reduce((a, b) => ((b.priceMin ?? Infinity) < (a.priceMin ?? Infinity) ? b : a))
      : null;
  const priciestItem =
    pricedUnique.length > 0
      ? pricedUnique.reduce((a, b) => ((b.priceMax ?? -Infinity) > (a.priceMax ?? -Infinity) ? b : a))
      : null;
  const vegetarianCount = UNIQUE_UK_MENU_ITEMS.filter((i) => i.vegetarian).length;
  // Cheapest first (by lowest price), then vegetarian dishes not already
  // shown, then new dishes, then lowest-calorie foods and drinks. All
  // computed from the data, not hand-picked.
  const cheapest = [...pricedUnique]
    .sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity))
    .slice(0, 4);
  const cheapestSlugs = new Set(cheapest.map((i) => i.slug));
  const vegetarian = dedupeUKItems(UNIQUE_UK_MENU_ITEMS.filter((i) => i.vegetarian && !cheapestSlugs.has(i.slug))).slice(0, 4);
  const newItems = dedupeUKItems(UK_MENU_ITEMS.filter((i) => i.isNew)).slice(0, 4);
  const lowestCalFoods = dedupeUKItems(UK_MENU_ITEMS.filter((i) => i.calories != null && i.category !== "drinks"))
    .sort((a, b) => (a.calories ?? 0) - (b.calories ?? 0))
    .slice(0, 4);
  const lowestCalDrinks = dedupeUKItems(UK_MENU_ITEMS.filter((i) => i.calories != null && i.category === "drinks"))
    .sort((a, b) => (a.calories ?? 0) - (b.calories ?? 0))
    .slice(0, 4);
  const lowestCalFood = lowestCalFoods[0];
  // Price ranges for the FAQ, computed from the data (not typed in).
  const rangeFor = (category: string): string | null => {
    const priced = UNIQUE_UK_MENU_ITEMS.filter((i) => i.category === category && i.priceMin != null);
    if (priced.length === 0) return null;
    const lo = Math.min(...priced.map((i) => i.priceMin as number));
    const hi = Math.max(...priced.map((i) => i.priceMax as number));
    return `£${lo.toFixed(2)}–£${hi.toFixed(2)}`;
  };
  const tacoRange = rangeFor("tacos");
  const burritoRange = rangeFor("burritos");
  const mealRange = rangeFor("meals");
  const cheapestTwo = [...pricedUnique]
    .sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity))
    .slice(0, 2);
  const quickCategories = [
    { name: "Tacos", href: "/uk/menu/tacos" },
    { name: "Burritos", href: "/uk/menu/burritos" },
    { name: "Crispy Chicken", href: "/uk/menu/crispy-chicken" },
    { name: "Drinks", href: "/uk/menu/drinks" },
    { name: "Cravings Value", href: "/uk/menu/value-menu" },
  ];

  // Homepage FAQ: every answer comes from the site's own verified UK
  // data above or from an official Taco Bell UK source. The same array
  // feeds the visible FAQ and the FAQPage JSON-LD below.
  const faqs = [
    {
      question: "How much does a meal cost at Taco Bell UK?",
      answer:
        menuPriceMin != null && menuPriceMax != null
          ? `Prices here are delivery reference prices from Just Eat, Taco Bell Holborn, London, seen 30 November 2026 — not official or national prices. Across the whole UK menu, dishes run from £${menuPriceMin.toFixed(2)} to £${menuPriceMax.toFixed(2)}.${tacoRange ? ` A single taco runs ${tacoRange},` : ""}${burritoRange ? ` a burrito ${burritoRange},` : ""}${mealRange ? ` and a meal ${mealRange}.` : ""} Always check the price in the Taco Bell app or in store before ordering.`
          : "Prices here are delivery reference prices from Just Eat, Taco Bell Holborn, London, seen 30 November 2026. Always check the price in the Taco Bell app or in store before ordering.",
    },
    {
      question: "What is the cheapest item on the Taco Bell UK menu?",
      answer:
        cheapestItem
          ? `The ${cheapestItem.name}, at a delivery reference price of £${(cheapestItem.priceMin as number).toFixed(2)}${cheapestTwo[1] ? `, followed by the ${cheapestTwo[1].name} at £${(cheapestTwo[1].priceMin as number).toFixed(2)}` : ""}. Prices are delivery reference prices, not official prices.`
          : "No item has a verified price yet.",
    },
    {
      question: "Does Taco Bell UK have vegetarian options?",
      answer: `Yes. ${vegetarianCount} dishes on the UK menu are listed as vegetarian, including the 7 Layer Burrito, the Cheese Quesadilla and the Double Cheesy Black Bean Cravings Burrito. The official Vegetarian category lists six dishes. See the vegetarian menu for the full list.`,
    },
    {
      question: "What is the lowest-calorie food at Taco Bell UK?",
      answer: lowestCalFood
        ? `The ${lowestCalFood.name}, at ${lowestCalFood.calories} kcal. Several zero-sugar drinks list 0 kcal, including Diet Pepsi and 7UP Free. Meal calories are not listed as a single figure: the official UK nutrition table lists meals by filling and size.`
        : "No dish has a verified calorie figure yet.",
    },
    {
      question: "Are the prices on this site exact?",
      answer:
        "No. Taco Bell UK publishes no prices on its own site, so the prices here are delivery reference prices from Just Eat, Taco Bell Holborn, London, seen 30 November 2026. Delivery prices are higher than in-store, and prices vary by location. Always check the price in the Taco Bell app or in store before ordering.",
    },
    {
      question: "Can I order food from this site?",
      answer:
        "No. This is an independent reference guide only. There is no ordering, payment or delivery here — order through Taco Bell directly. The site is not affiliated with, endorsed by or connected to Taco Bell Corp. or Yum! Brands.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/uk" }])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      {/* Hero */}
      <section className="rounded-md bg-[#5E2B97] px-6 py-12 text-white sm:px-12">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          Taco Bell Menu (UK)
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[#F3EEFB]">
          The full UK Taco Bell menu with delivery reference prices, calories and vegetarian
          options — checked against Taco Bell UK&apos;s own published sources and clearly labeled
          where a value is not yet verified. No ordering, no account needed.
        </p>
        <p className="mt-4 text-sm text-[#E9B44C]">
          {UNIQUE_UK_MENU_ITEMS.length} unique items · {UK_CATEGORIES.length} categories · United Kingdom
        </p>
      </section>

      <UkPriceNote />

      <p className="mt-4 text-sm text-[#6B6259]">
        UK guides:{" "}
        <Link href="/uk/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">
          vegan options, explained honestly
        </Link>{" "}
        ·{" "}
        <Link href="/uk/prices-explained" className="font-semibold text-[#5E2B97] hover:underline">
          why UK prices here are reference prices
        </Link>
      </p>

      {/* Quick answers */}
      <section aria-labelledby="quick-answers-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="quick-answers-heading" className="text-xl font-extrabold">Taco Bell UK menu at a glance</h2>
        <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <div>
            <dt className="font-semibold text-[#6B6259]">Delivery reference price range</dt>
            <dd className="font-bold">
              {menuPriceMin != null && menuPriceMax != null
                ? `£${menuPriceMin.toFixed(2)} – £${menuPriceMax.toFixed(2)}`
                : "Not verified"}
            </dd>
          </div>
          {cheapestItem ? (
            <div>
              <dt className="font-semibold text-[#6B6259]">Cheapest item</dt>
              <dd className="font-bold">
                <Link href={`/uk/item/${cheapestItem.slug}`} className="text-[#5E2B97] hover:underline">
                  {cheapestItem.name}
                </Link>{" "}
                (£{(cheapestItem.priceMin as number).toFixed(2)})
              </dd>
            </div>
          ) : null}
          {priciestItem ? (
            <div>
              <dt className="font-semibold text-[#6B6259]">Most expensive item</dt>
              <dd className="font-bold">
                <Link href={`/uk/item/${priciestItem.slug}`} className="text-[#5E2B97] hover:underline">
                  {priciestItem.name}
                </Link>{" "}
                (£{(priciestItem.priceMax as number).toFixed(2)})
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="font-semibold text-[#6B6259]">Last verified</dt>
            <dd className="font-bold">{updated ? formatDateGB(updated) : "Not verified"}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm font-bold">Most-searched categories:</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {quickCategories.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="inline-block min-h-11 rounded-md border border-[#E7DED2] px-3 py-2 text-sm font-semibold text-[#5E2B97] hover:border-[#5E2B97] hover:bg-[#FDF8F0]"
              >
                {c.name} →
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-[#6B6259]">
          Prices are delivery reference prices from Just Eat, Taco Bell Holborn, London, seen 30 November 2026.
        </p>
        <div className="mt-3">
          <ReviewedBy />
        </div>
      </section>

      {/* Cheapest items */}
      {cheapest.length > 0 ? (
        <section className="mt-12">
          <SectionHead title="Cheapest items" subtitle="Lowest delivery reference prices on the UK menu." href="/uk/menu/value-menu" linkLabel="All Cravings Value items →" />
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cheapest.map((item) => (
              <UkItemCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Category tiles */}
      <section className="mt-12">
        <SectionHead title="Browse by category" subtitle={`All ${UK_CATEGORIES.length} categories of the UK menu.`} href="/uk/menu" />
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {UK_CATEGORIES.map((c) => {
            const count = UK_MENU_ITEMS.filter((i) => i.category === c.slug).length;
            return (
              <Link
                key={c.slug}
                href={`/uk/menu/${c.slug}`}
                className="rounded-md border border-[#E7DED2] bg-white p-4 hover:border-[#5E2B97] hover:bg-[#FDF8F0]"
              >
                <span className="text-lg font-bold text-[#1F1B24]">{c.name}</span>
                <span className="mt-1 block text-sm text-[#6B6259]">
                  {count} item{count === 1 ? "" : "s"}
                </span>
                <span className="mt-2 block text-sm font-semibold text-[#5E2B97]">Browse →</span>
              </Link>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-[#6B6259]">
          Category counts add up to {UK_MENU_ITEMS.length} listings because{" "}
          {UK_MENU_ITEMS.length - UNIQUE_UK_MENU_ITEMS.length} dishes appear in more than one category — for
          example, fan favourites and vegetarian listings. There are {UNIQUE_UK_MENU_ITEMS.length} unique
          dishes on the menu.
        </p>
      </section>

      {/* Vegetarian section */}
      <section className="mt-12">
        <SectionHead title="Vegetarian options" subtitle="Items listed as vegetarian on the UK menu." href="/uk/menu/vegetarian-cravings" linkLabel="All vegetarian dishes →" />
        {vegetarian.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {vegetarian.map((item) => (
              <UkItemCard key={item.slug} item={item} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
            No vegetarian items verified yet.
          </p>
        )}
      </section>

      {/* New items */}
      {newItems.length > 0 ? (
        <section className="mt-12">
          <SectionHead title="New items" subtitle="Dishes marked new on the official UK menu." href="/uk/menu" linkLabel="Browse the full menu →" />
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {newItems.map((item) => (
              <UkItemCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Nutrition section */}
      <section className="mt-12">
        <SectionHead title="Nutrition at a glance" subtitle="Lowest-calorie foods and drinks on the UK menu right now." href="/uk/menu" linkLabel="Browse the full menu →" />
        {lowestCalFoods.length > 0 ? (
          <>
            <h3 className="mt-5 text-lg font-bold">Lowest-calorie foods</h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lowestCalFoods.map((item) => (
                <UkItemCard key={item.slug} item={item} />
              ))}
            </div>
          </>
        ) : null}
        {lowestCalDrinks.length > 0 ? (
          <>
            <h3 className="mt-8 text-lg font-bold">Lowest-calorie drinks</h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lowestCalDrinks.map((item) => (
                <UkItemCard key={item.slug} item={item} />
              ))}
            </div>
          </>
        ) : null}
        {lowestCalFoods.length === 0 && lowestCalDrinks.length === 0 ? (
          <p className="mt-5 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
            Calorie data is still being verified.
          </p>
        ) : null}
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 id="faq-heading" className="text-2xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-5 space-y-6">
          {faqs.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#6B6259]">
          Menu data last verified: {updated ? formatDateGB(updated) : "Not verified"}. {SITE_NAME} is an
          independent reference guide, not affiliated with Taco Bell.
        </p>
      </section>
      <RelatedGuides current="/uk" hrefs={["/uk/vegan-guide", "/uk/prices-explained"]} heading="UK guides" />

    </div>
  );
}
