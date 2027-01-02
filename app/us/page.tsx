import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, MENU_ITEMS, UNIQUE_MENU_ITEMS, dedupeItems } from "@/lib/data/menu";
import { SITE_NAME } from "@/lib/site";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { countVegetarian, bestValueRanking } from "@/lib/guides";
import { formatDate, latestVerified } from "@/lib/format";
import { ReviewedBy } from "@/components/AuthorBox";
import AdSlot from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/site";
import ItemCard from "@/components/ItemCard";
import ItemImage from "@/components/ItemImage";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata({
  // Absolute title: the layout's "%s | Taco Bell Menu" template would
  // otherwise repeat the site name ("... | Taco Bell Menu | Taco Bell
  // Menu"). The title below already contains the site name once.
  absoluteTitle: "Taco Bell Menu 2026 (US): Prices, Calories & Nutrition",
  title: "Taco Bell Menu 2026 (US): Prices, Calories & Nutrition",
  description:
    "The full US Taco Bell menu: reference prices and calories for 164 dishes across 16 categories, plus allergen and vegetarian notes. Prices vary by location.",
  path: "/us",
  keywords: ["Taco Bell menu", "Taco Bell menu prices", "Taco Bell calories", "Taco Bell nutrition"],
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

export default function UsHomePage() {
  // Featured = the 4 best-value dishes: most calories per dollar, from
  // verified prices and calories (lib/guides.ts bestValueRanking — the
  // same ranking the /us/best-value guide page uses). New & limited-time
  // = the first 4 dishes flagged isNew or isLimitedTime, counted once
  // even when cross-listed. The two rules pick different dishes, so the
  // two sections no longer show the same cards (before, both showed the
  // same 4 new burritos). Vegetarian = the first 4 vegetarian dishes
  // that are NOT already in Featured, so it does not repeat a card
  // either. All three lists are computed from the data, not hand-picked.
  const featured = bestValueRanking().slice(0, 4).map((row) => row.item);
  const featuredSlugs = new Set(featured.map((i) => i.slug));
  const newAndLimited = dedupeItems(MENU_ITEMS.filter((i) => i.isNew || i.isLimitedTime)).slice(0, 4);
  const vegetarian = dedupeItems(MENU_ITEMS.filter((i) => i.vegetarian && !featuredSlugs.has(i.slug))).slice(0, 4);
  const underTwo = dedupeItems(
    MENU_ITEMS.filter((i) => i.category === "value-menu" || (i.priceMax ?? Infinity) < 2),
  ).slice(0, 4);
  const combos = MENU_ITEMS.filter((i) => i.category === "combos").slice(0, 4);
  // Lowest-calorie foods and drinks, computed from the unique dishes so a
  // dish listed in two categories is only counted once.
  const lowestCalFoods = dedupeItems(MENU_ITEMS.filter((i) => i.calories != null && i.category !== "drinks"))
    .sort((a, b) => (a.calories ?? 0) - (b.calories ?? 0))
    .slice(0, 4);
  const lowestCalDrinks = dedupeItems(MENU_ITEMS.filter((i) => i.calories != null && i.category === "drinks"))
    .sort((a, b) => (a.calories ?? 0) - (b.calories ?? 0))
    .slice(0, 4);
  const recentlyVerified = [...MENU_ITEMS]
    .sort((a, b) =>
      (b.verificationDate || b.lastUpdated).localeCompare(a.verificationDate || a.lastUpdated),
    )
    .slice(0, 4);
  const updated = latestVerified(MENU_ITEMS);
  // Whole-menu price range, computed from the unique dishes (not typed in
  // by hand): cheapest verified priceMin to highest verified priceMax.
  const pricedUnique = UNIQUE_MENU_ITEMS.filter((i) => i.priceMin != null && i.priceMax != null && i.onOfficialMenu !== false);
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
  // The five most-searched categories, from the keyword map (lib/seo.ts
  // KEYWORD_MAP): each of these owns its own search cluster, and Breakfast
  // and Value Menu own two clusters each. Value Menu links to /us/deals
  // because the keyword map gives "Taco Bell Value Menu" to the deals
  // page's value-menu section, not the value-menu category page.
  const quickCategories = [
    { name: "Tacos", href: "/us/menu/tacos" },
    { name: "Burritos", href: "/us/menu/burritos" },
    { name: "Breakfast", href: "/us/menu/breakfast" },
    { name: "Drinks", href: "/us/menu/drinks" },
    { name: "Value Menu", href: "/us/deals#value-menu" },
  ];

  // Homepage FAQ (2026-11-26): ten real visitor questions, each answered
  // only from figures computed from the site's own verified menu data above
  // or from an official Taco Bell source. The halal answer is deliberately
  // "Not verified": Taco Bell publishes no halal certification for its US
  // menu, and no official source could be found to verify one (checked
  // 26 November 2026). The same array feeds the visible FAQ and the
  // FAQPage JSON-LD below, so the two always match exactly.
  const vegetarianCount = countVegetarian();
  const lowestCalFood = lowestCalFoods[0];
  const faqs = [
    {
      question: "How much does a meal cost at Taco Bell?",
      answer:
        menuPriceMin != null && menuPriceMax != null
          ? `Prices are reference prices checked 1 January 2027 and vary by location. Across the current US menu, dishes run from $${menuPriceMin.toFixed(2)} (Nacho Cheese Sauce) to $${menuPriceMax.toFixed(2)} (the largest party pack). A single taco runs $1.39–$4.29, a burrito $1.59–$6.99, and a combo $5.00–$11.99.`
          : "Prices are reference ranges and vary by location. Always check the price in store or in the Taco Bell app before ordering.",
    },
    {
      question: "What is the cheapest item on the Taco Bell menu?",
      answer:
        cheapestItem
          ? `The ${cheapestItem.name}, at a reference price of $${(cheapestItem.priceMin as number).toFixed(2)} and ${cheapestItem.calories} calories, checked 1 January 2027. Next cheapest are the Cheesy Roll Up at $1.29 (170 calories) and the Spicy Potato Soft Taco at $1.39 (240 calories).`
          : "No item has a verified price yet.",
    },
    {
      question: "Does Taco Bell have vegetarian options?",
      answer: `Yes. ${vegetarianCount} dishes on the US menu carry the vegetarian flag in Taco Bell's own menu data, including tacos, burritos, bowls and sides, and Taco Bell's own vegetarian menu lists seven of them. The vegetarian dishes are certified by the American Vegetarian Association and are lacto-ovo, which means they may contain dairy and eggs but no meat. See our vegetarian guide for the full list.`,
    },
    {
      question: "Is Taco Bell halal?",
      answer:
        "Not verified — Taco Bell does not publish halal certification for its US menu, and we could not verify any halal claim from an official Taco Bell source (checked 26 November 2026). If you need halal food, ask at the restaurant before ordering.",
    },
    {
      question: "What time does Taco Bell stop serving breakfast?",
      answer:
        "Breakfast is served until 11:00 a.m. at participating locations, according to Taco Bell. Hours vary by restaurant, so confirm with your local Taco Bell if you are cutting it close. See our hours page and breakfast menu for details.",
    },
    {
      question: "Does Taco Bell deliver?",
      answer:
        "Yes, from participating US locations, through the Taco Bell app and through delivery partners DoorDash, Uber Eats, Postmates and Grubhub. There is no published national delivery fee or minimum — fees and minimums vary by location and by partner, and the exact fee is shown in the app before you pay.",
    },
    {
      question: "What is the lowest-calorie food at Taco Bell?",
      answer: lowestCalFood
        ? `The ${lowestCalFood.name}, at ${lowestCalFood.calories} calories for a side. Next lowest are Chili and Nacho Cheese Sauce at 60 calories each. Several zero-calorie drinks list 0 calories, including bottled water, Diet Pepsi and unsweetened iced tea.`
        : "No dish has a verified calorie figure yet.",
    },
    {
      question: "Does Taco Bell have a secret menu?",
      answer:
        "No — Taco Bell publishes no official secret menu. What people call the “secret menu” is really customization: ordering a real menu item with a listed change, such as Fresco style or swapping beef for black beans. Our secret-menu page lists only combinations built from real items and real customization options.",
    },
    {
      question: "Are the prices on this site exact?",
      answer:
        "No. Prices are reference price ranges and vary by location, and they change over time. Always check the price in store or in the Taco Bell app before ordering.",
    },
    {
      question: "Can I order food from this site?",
      answer:
        "No. This is an independent reference guide only. There is no ordering, payment or delivery here — order through Taco Bell directly. The site is not affiliated with, endorsed by or connected to Taco Bell Corp. or Yum! Brands.",
    },
  ];

  return (
    <div>
      {/* BreadcrumbList: the homepage is the top of the trail, so it has one step. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }])) }}
      />
      {/* FAQPage JSON-LD: matches the visible FAQ below exactly (same
          questions, same answers) — the `faqs` array feeds both. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      {/* Hero */}
      <section className="rounded-md bg-[#5E2B97] px-6 py-12 text-white sm:px-12">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          Taco Bell Menu
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[#F3EEFB]">
          The full US Taco Bell menu with reference prices, calories and nutrition, allergens and
          vegetarian options — checked against published sources and clearly labeled where a value
          is not yet verified. No ordering, no account needed.
        </p>
        {/* The header already has a search box on every page (including
            this one), so the hero had two search boxes saying the same
            thing. The hero one was removed (Phase 6, 2026-11-26); search
            still works from the header box at the top of this page. */}
        <p className="mt-4 text-sm text-[#E9B44C]">
          {UNIQUE_MENU_ITEMS.length} unique items · {CATEGORIES.length} categories · United States
        </p>
      </section>

      {/* Quick answers: the most common questions at a glance — price range
          and last verified date (new here; the item and category counts are
          already in the hero above) plus the five most-searched categories. */}
      <section aria-labelledby="quick-answers-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="quick-answers-heading" className="text-xl font-extrabold">Taco Bell menu at a glance</h2>
        <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <div>
            <dt className="font-semibold text-[#6B6259]">Reference price range</dt>
            <dd className="font-bold">
              {menuPriceMin != null && menuPriceMax != null
                ? `$${menuPriceMin.toFixed(2)} – $${menuPriceMax.toFixed(2)}`
                : "Not verified"}
            </dd>
          </div>
          {cheapestItem ? (
            <div>
              <dt className="font-semibold text-[#6B6259]">Cheapest item</dt>
              <dd className="font-bold">
                <Link href={`/us/item/${cheapestItem.slug}`} className="text-[#5E2B97] hover:underline">
                  {cheapestItem.name}
                </Link>{" "}
                (${(cheapestItem.priceMin as number).toFixed(2)})
              </dd>
            </div>
          ) : null}
          {priciestItem ? (
            <div>
              <dt className="font-semibold text-[#6B6259]">Most expensive item</dt>
              <dd className="font-bold">
                <Link href={`/us/item/${priciestItem.slug}`} className="text-[#5E2B97] hover:underline">
                  {priciestItem.name}
                </Link>{" "}
                (${(priciestItem.priceMax as number).toFixed(2)})
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="font-semibold text-[#6B6259]">Last verified</dt>
            <dd className="font-bold">{updated ? formatDate(updated) : "Not verified"}</dd>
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
          Prices are reference price ranges and vary by location.
        </p>
        <div className="mt-3">
          <ReviewedBy />
        </div>
      </section>

      {/* AdSense slot (homepage) — one slot only, after the quick-answer
          block and before the category tiles. Renders nothing visible
          until a publisher ID and slot ID are configured; see ADSENSE.md. */}
      <AdSlot slotId={ADSENSE_SLOTS.home} className="mt-8" />

      {/* Featured items: best value, not newest — see the rule above. */}
      {featured.length > 0 ? (
        <section className="mt-12">
          <SectionHead title="Featured items" subtitle="Best value: the most calories per dollar, from verified prices and calories." href="/us/best-value" linkLabel="See the full best-value ranking →" />
          {/* AI image label (2027-01-01 audit), as on the listing pages. */}
          <p className="mt-2 text-xs text-[#6B6259]">
            Dish images are original AI-generated illustrations — not official Taco Bell photos.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Category tiles */}
      <section className="mt-12">
        <SectionHead title="Browse by category" subtitle="All 16 categories of the US menu." href="/us/menu" />
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const count = MENU_ITEMS.filter((i) => i.category === c.slug).length;
            const representative = UNIQUE_MENU_ITEMS.find((i) => i.category === c.slug);
            return (
              <Link
                key={c.slug}
                href={`/us/menu/${c.slug}`}
                className="overflow-hidden rounded-md border border-[#E7DED2] bg-white hover:border-[#5E2B97] hover:bg-[#FDF8F0]"
              >
                {representative ? <ItemImage item={representative} /> : null}
                <span className="block p-4">
                  <span className="text-lg font-bold text-[#1F1B24]">{c.name}</span>
                  <span className="mt-1 block text-sm text-[#6B6259]">
                    {count} item{count === 1 ? "" : "s"}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-[#6B6259]">
          Category counts add up to {MENU_ITEMS.length} listings because{" "}
          {MENU_ITEMS.length - UNIQUE_MENU_ITEMS.length} dishes appear in more than one category — for
          example, vegetarian and value-menu listings. There are {UNIQUE_MENU_ITEMS.length} unique
          dishes on the menu.
        </p>
      </section>

      {/* Latest updates */}
      <section className="mt-12">
        <SectionHead title="Latest updates" subtitle={`Most recently verified items. Menu data last verified: ${updated ? formatDate(updated) : "Not verified"}.`} />
        <p className="mt-3 text-sm">
          <Link href="/us/changes" className="font-semibold text-[#5E2B97] hover:underline">
            See everything that changed on this site →
          </Link>
        </p>
        {recentlyVerified.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyVerified.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
            No items have a verification date recorded yet. Verification dates appear here as the menu is checked.
          </p>
        )}
      </section>

      {/* Value highlights */}
      <section className="mt-12">
        <SectionHead title="Value highlights" subtitle="Items with a reference price under $2. Prices vary by location." href="/us/deals" linkLabel="All deals & value →" />
        {underTwo.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {underTwo.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
            No under-$2 items verified yet. See the <Link href="/us/deals" className="font-semibold text-[#5E2B97] hover:underline">Deals &amp; Value page</Link> for the value menu and combos.
          </p>
        )}
      </section>

      {/* Popular combos */}
      <section className="mt-12">
        <SectionHead title="Popular combos" subtitle="Meal combos and boxes — the easiest way to compare a full meal." href="/us/deals" linkLabel="All deals & value →" />
        {combos.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {combos.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
            No combos verified yet. See the <Link href="/us/deals" className="font-semibold text-[#5E2B97] hover:underline">Deals &amp; Value page</Link> for combos, Cravings Boxes and Party Packs.
          </p>
        )}
      </section>

      {/* Nutrition section */}
      <section className="mt-12">
        <SectionHead title="Nutrition at a glance" subtitle="Lowest-calorie foods and drinks on the menu right now." href="/us/nutrition" linkLabel="Open Nutrition Center →" />
        {lowestCalFoods.length > 0 ? (
          <>
            <h3 className="mt-5 text-lg font-bold">Lowest-calorie foods</h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lowestCalFoods.map((item) => (
                <ItemCard key={item.slug} item={item} />
              ))}
            </div>
          </>
        ) : null}
        {lowestCalDrinks.length > 0 ? (
          <>
            <h3 className="mt-8 text-lg font-bold">Lowest-calorie drinks</h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lowestCalDrinks.map((item) => (
                <ItemCard key={item.slug} item={item} />
              ))}
            </div>
          </>
        ) : null}
        {lowestCalFoods.length === 0 && lowestCalDrinks.length === 0 ? (
          <p className="mt-5 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
            Calorie data is still being verified. The <Link href="/us/nutrition" className="font-semibold text-[#5E2B97] hover:underline">Nutrition Center</Link> lists every item with its full nutrition table.
          </p>
        ) : null}
      </section>

      {/* Vegetarian section */}
      <section className="mt-12">
        <SectionHead title="Vegetarian options" subtitle="Items marked vegetarian in our sources." href="/us/menu" linkLabel="Browse the full menu →" />
        {vegetarian.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {vegetarian.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
            No vegetarian items verified yet. Use the vegetarian-only filter on any menu page once items are verified.
          </p>
        )}
      </section>

      {/* New & limited-time */}
      {newAndLimited.length > 0 ? (
        <section className="mt-12">
          <SectionHead title="New & limited-time" subtitle="New items and limited-time offers, clearly marked." href="/us/deals" linkLabel="All deals & value →" />
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {newAndLimited.map((item) => (
              <ItemCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* Guides */}
      <section className="mt-12">
        <SectionHead title="Guides" subtitle="Ways to use this menu." />
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Link href="/us/nutrition" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">How to read the nutrition tables</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Sort the whole menu by calories, protein or sodium, and learn what “Not verified” means.</p>
          </Link>
          <Link href="/us/compare" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">How to compare items</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Add up to three items to compare and see price, calories, protein and sodium side by side.</p>
          </Link>
          <Link href="/us/deals" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Finding the best value</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Value menu, combos, Cravings Boxes and Party Packs — with limited-time offers clearly marked.</p>
          </Link>
          <Link href="/us/best-value" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Best value: most calories per dollar</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Every dish ranked by calories per dollar, from verified prices and calories.</p>
          </Link>
          <Link href="/us/lowest-calorie" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Lowest-calorie items</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Every dish ranked by verified calories, lowest first.</p>
          </Link>
          <Link href="/us/highest-protein" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Highest protein per dollar</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Every dish with verified protein ranked by grams of protein per dollar.</p>
          </Link>
          <Link href="/us/meal-builder" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Meal builder: build a meal for your budget</h3>
            <p className="mt-2 text-sm text-[#6B6259]">Type an amount in dollars and see main + side + drink combos that fit, with the arithmetic shown.</p>
          </Link>
        </div>
        <p className="mt-4 text-sm">
          <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
            View all guides →
          </Link>
        </p>
      </section>

      <RelatedGuides current="/us" heading="More menu guides" />

      {/* FAQ: questions as H3 headings with the answer directly underneath
          (not collapsed), so the answer is visible without a click. */}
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
          More answers:{" "}
          <Link href="/us/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">
            Vegan guide
          </Link>
          {" · "}
          <Link href="/us/secret-menu" className="font-semibold text-[#5E2B97] hover:underline">
            Secret menu
          </Link>
          {" · "}
          <Link href="/us/vegetarian-guide" className="font-semibold text-[#5E2B97] hover:underline">
            Vegetarian guide
          </Link>
          {" · "}
          <Link href="/us/hours" className="font-semibold text-[#5E2B97] hover:underline">
            Hours
          </Link>
          {" · "}
          <Link href="/us/delivery" className="font-semibold text-[#5E2B97] hover:underline">
            Delivery
          </Link>
          {" · "}
          <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
            Allergen information
          </Link>
          {" · "}
          <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
            How to customize
          </Link>
        </p>
        <p className="mt-6 text-sm text-[#6B6259]">
          Menu data last verified: {updated ? formatDate(updated) : "Not verified"}. {SITE_NAME} is an
          independent reference guide, not affiliated with Taco Bell.
        </p>
      </section>
    </div>
  );
}
