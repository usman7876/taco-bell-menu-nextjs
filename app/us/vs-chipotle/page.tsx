import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import GuideTable from "@/components/GuideTable";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Taco Bell vs Chipotle on price, calories and value, from verified data. Chipotle publishes no national prices — here is what can actually be compared.";
  return pageMetadata({
    title: "Taco Bell vs Chipotle — Prices, Calories & Value Compared",
    description,
    path: "/us/vs-chipotle",
    keywords: [
      "taco bell vs chipotle",
      "taco bell vs chipotle prices",
      "taco bell vs chipotle calories",
      "taco bell similar restaurants",
      "taco bell alternatives",
    ],
  });
}

function tacoBellItem(name: string): MenuItem {
  const item = UNIQUE_MENU_ITEMS.find((i) => i.name === name);
  if (!item) throw new Error(`Taco Bell item not found in menu data: ${name}`);
  return item;
}

/**
 * Chipotle figures verified from Chipotle's own official sources, checked
 * 11 December 2026. Chipotle publishes NO national prices and NO single
 * calorie figure per entree — only preset-build calories from its High
 * Protein menu press release and two official price figures. Anything
 * else is "Not verified" by design, never guessed.
 */
const CHIPOTLE_SOURCE =
  "Chipotle newsroom, 18 December 2025 (High Protein Menu announcement) and Chipotle's published nutrition menu";

const CHIPOTLE_PRESETS: Array<{
  name: string;
  build: string;
  calories: number;
}> = [
  {
    name: "Double High Protein Burrito",
    build: "Double Adobo Chicken, tomato salsa, fajita veggies, Monterey Jack, romaine",
    calories: 840,
  },
  {
    name: "Double High Protein Bowl",
    build: "Double Adobo Chicken, light white rice, black beans, fajita veggies, tomato salsa, Monterey Jack, extra romaine",
    calories: 760,
  },
  {
    name: "High Protein–High Fiber Bowl",
    build: "Adobo Chicken, light brown rice, black beans, fajita veggies, roasted chili-corn and tomato salsa, romaine",
    calories: 540,
  },
  {
    name: "Adobo Chicken Taco (single)",
    build: "Soft flour tortilla, Adobo Chicken, fajita veggies, tomato salsa, Monterey Jack, romaine",
    calories: 190,
  },
  {
    name: "Smaller Sam's High Protein Tacos (3 crispy corn tacos)",
    build: "Preset build of three crispy corn tacos",
    calories: 580,
  },
];

export default function VsChipotlePage() {
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const crunchyTaco = tacoBellItem("Crunchy Taco");
  const beanBurrito = tacoBellItem("Bean Burrito");
  const cheesyBeanRice = tacoBellItem("Cheesy Bean and Rice Burrito");
  const beefy5Layer = tacoBellItem("Beefy 5-Layer Burrito");
  const cantinaBowl = tacoBellItem("Cantina Chicken Bowl");
  const veggieBowl = tacoBellItem("Veggie Bowl");
  const chipsGuac = tacoBellItem("Chips and Guacamole");

  const faqs = [
    {
      question: "Is Chipotle cheaper than Taco Bell?",
      answer:
        "On the prices that can actually be verified, Taco Bell's cheapest items cost less. Taco Bell publishes reference prices: the Cheesy Bean and Rice Burrito is $1.49 to $1.99 and the Crunchy Taco is $1.99 to $2.19. Chipotle publishes no national prices at all — the only official US prices are a single chicken taco from $3.50 at select restaurants and a High Protein Cup at a $3.82 national weighted average. A full Chipotle burrito or bowl price can only be seen by picking a restaurant, so no honest burrito-to-burrito price comparison exists.",
    },
    {
      question: "Is Chipotle healthier than Taco Bell?",
      answer:
        "There is no single number that answers that, because Chipotle does not publish a calorie figure for a finished burrito or bowl — you build it, and the total depends on what you pick. Taco Bell publishes a calorie figure for each dish: the Crunchy Taco lists 170 calories and the Cantina Chicken Bowl lists 630. Chipotle's published preset builds range from 190 calories for a single chicken taco to 840 for a double-protein burrito. Compare the tables on this page, not a single headline number.",
    },
    {
      question: "Why can't I find Chipotle prices online?",
      answer:
        "Because Chipotle does not publish them. Prices are set market by market and only appear once you pick a restaurant in online ordering or the app. Chipotle's own menu says to check local menu boards for pricing, and its press releases say pricing varies by item and location. Taco Bell is the opposite: it lists reference prices on its own menu pages, which is why this site can show them.",
    },
    {
      question: "Which has more vegetarian options, Taco Bell or Chipotle?",
      answer:
        "Taco Bell lists 64 vegetarian dishes on this site — 25 food dishes plus 39 drinks — and its vegetarian dishes are certified by the American Vegetarian Association. Chipotle's menu includes sofritas, a plant-based protein, and its burritos, bowls and tacos can all be built vegetarian, but Chipotle does not publish a counted vegetarian list, so no honest number-to-number comparison exists. See the vegetarian guide for Taco Bell's full list.",
    },
    {
      question: "What is the cheapest thing at Chipotle?",
      answer:
        "The only official US prices Chipotle publishes are a single Adobo Chicken Taco from $3.50 at select restaurants and a High Protein Cup at a $3.82 national weighted average. There is no published national price for a burrito, bowl or three tacos, so the cheapest full meal cannot be verified from official sources.",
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
              { name: "Taco Bell vs Chipotle", path: "/us/vs-chipotle" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Taco Bell vs Chipotle" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell vs Chipotle: prices, calories &amp; value</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Short answer: Taco Bell is cheaper per item on every price that can be verified, and it
        publishes a calorie figure for every dish. Chipotle is a build-your-own menu with no
        national prices and no single calorie figure per entree — so a neat item-for-item
        comparison does not exist, and any site that prints one is guessing. This page compares
        only what can actually be verified on both sides.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="different-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="different-heading" className="text-xl font-extrabold">Why this comparison looks different</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          The two menus work differently. Taco Bell sells fixed dishes with published reference
          prices and a published calorie figure per dish — that is why this site can list 152
          dishes with prices and calories. Chipotle sells a base (burrito, bowl or tacos) that
          you fill yourself, so there is no one recipe and no one calorie total. Chipotle
          publishes calorie ranges per format and calories per ingredient at a standard portion,
          and it publishes prices only after you pick a restaurant. Its own menu says to check
          local menu boards for pricing.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          That is also why this page has no Chipotle price column for burritos and bowls: no
          official US price exists to print. Where a Chipotle figure appears below, it comes
          from Chipotle&apos;s own High Protein Menu announcement of 18 December 2025 — the
          only official source with exact preset-build calories and the only official US price
          figures. Everything else on the Chipotle side is marked &ldquo;Not verified&rdquo;.
        </p>
      </section>

      <section aria-labelledby="price-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="price-heading" className="text-xl font-extrabold">Price: what can be verified</h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Taco Bell prices are reference ranges from tacobell.com and vary by location. Chipotle
          prices are set by market and shown only after you pick a restaurant.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Taco Bell (verified)", "Chipotle (verified)"]}
            rows={[
              {
                href: `/us/item/${crunchyTaco.slug}`,
                name: "Crunchy Taco vs single chicken taco",
                category: "Tacos",
                values: [
                  `${priceRangeLabel(crunchyTaco)}, ${caloriesLabel(crunchyTaco)}`,
                  "From $3.50 at select restaurants, 190 cal",
                ],
              },
              {
                href: `/us/item/${beanBurrito.slug}`,
                name: "Bean Burrito vs chicken burrito",
                category: "Burritos",
                values: [
                  `${priceRangeLabel(beanBurrito)}, ${caloriesLabel(beanBurrito)}`,
                  "Price not verified — location-based only",
                ],
              },
              {
                href: `/us/item/${cheesyBeanRice.slug}`,
                name: "Cheesy Bean and Rice Burrito vs High Protein Cup (side)",
                category: "Burritos",
                values: [
                  `${priceRangeLabel(cheesyBeanRice)}, ${caloriesLabel(cheesyBeanRice)}`,
                  "$3.82 national weighted average, 180 cal",
                ],
              },
              {
                href: `/us/item/${chipsGuac.slug}`,
                name: "Chips and Guacamole",
                category: "Nachos",
                values: [
                  `${priceRangeLabel(chipsGuac)}, ${caloriesLabel(chipsGuac)}`,
                  "Price and calories not verified for the US",
                ],
              },
            ]}
          />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          The cheapest verified Taco Bell mains are the Cheesy Bean and Rice Burrito at $1.49 to
          $1.99 and the Crunchy Taco at $1.99 to $2.19. The cheapest official Chipotle price of
          any kind is a single taco from $3.50. See the{" "}
          <Link href="/us/best-value" className="font-semibold text-[#5E2B97] hover:underline">
            best-value guide
          </Link>{" "}
          for Taco Bell&apos;s cheapest dishes, and the{" "}
          <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
            full menu
          </Link>{" "}
          for every price.
        </p>
      </section>

      <section aria-labelledby="calories-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="calories-heading" className="text-xl font-extrabold">
          Calories: preset builds vs standard dishes
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Chipotle&apos;s figures are its own published preset builds from the High Protein Menu
          (18 December 2025). Taco Bell&apos;s figures are its standard dishes, from the
          site&apos;s verified data. These are not identical builds — they are the closest
          honest comparison the published figures allow.
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Chipotle preset build", "Taco Bell dish"]}
            rows={[
              {
                href: `/us/item/${beefy5Layer.slug}`,
                name: "Double High Protein Burrito — 840 cal",
                category: "Burritos",
                values: [
                  "Double Adobo Chicken, tomato salsa, fajita veggies, Monterey Jack, romaine",
                  `${beefy5Layer.name}: ${caloriesLabel(beefy5Layer)}, ${priceRangeLabel(beefy5Layer)}`,
                ],
              },
              {
                href: `/us/item/${cantinaBowl.slug}`,
                name: "Double High Protein Bowl — 760 cal",
                category: "Bowls",
                values: [
                  "Double Adobo Chicken, light white rice, black beans, fajita veggies, tomato salsa, Monterey Jack, extra romaine",
                  `${cantinaBowl.name}: ${caloriesLabel(cantinaBowl)}, ${priceRangeLabel(cantinaBowl)}`,
                ],
              },
              {
                href: `/us/item/${veggieBowl.slug}`,
                name: "High Protein–High Fiber Bowl — 540 cal",
                category: "Bowls",
                values: [
                  "Adobo Chicken, light brown rice, black beans, fajita veggies, roasted chili-corn and tomato salsa, romaine",
                  `${veggieBowl.name}: ${caloriesLabel(veggieBowl)}, ${priceRangeLabel(veggieBowl)}`,
                ],
              },
              {
                href: `/us/item/${crunchyTaco.slug}`,
                name: "Adobo Chicken Taco (single) — 190 cal",
                category: "Tacos",
                values: [
                  "Soft flour tortilla, Adobo Chicken, fajita veggies, tomato salsa, Monterey Jack, romaine",
                  `${crunchyTaco.name}: ${caloriesLabel(crunchyTaco)}, ${priceRangeLabel(crunchyTaco)}`,
                ],
              },
              {
                href: "/us/menu/tacos",
                name: "Smaller Sam's High Protein Tacos (3) — 580 cal",
                category: "Tacos",
                values: [
                  "Three crispy corn tacos, preset build",
                  "No matching 3-taco Taco Bell dish — the Crunchy Taco lists 170 cal each",
                ],
              },
            ]}
          />
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">Sources: {CHIPOTLE_SOURCE}. Checked 11 December 2026.</p>
      </section>

      <section aria-labelledby="veg-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="veg-heading" className="text-xl font-extrabold">Vegetarian options</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Taco Bell lists 64 vegetarian dishes on this site — 25 food dishes plus 39 drinks —
          and its vegetarian dishes are certified by the American Vegetarian Association. See
          the{" "}
          <Link href="/us/vegetarian-guide" className="font-semibold text-[#5E2B97] hover:underline">
            vegetarian guide
          </Link>{" "}
          for the full list. Chipotle&apos;s menu includes sofritas, a plant-based protein, and
          its burritos, bowls and tacos can all be built vegetarian, but Chipotle does not
          publish a counted vegetarian list, so no honest number-to-number comparison exists.
          For the full nutrition picture on the Taco Bell side, see the{" "}
          <Link href="/us/nutrition" className="font-semibold text-[#5E2B97] hover:underline">
            nutrition page
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="verdict-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="verdict-heading" className="text-xl font-extrabold">The value verdict</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          On verified prices alone, Taco Bell is the cheaper stop: its cheapest mains cost
          $1.49 to $2.19, against Chipotle&apos;s cheapest published price of $3.50 for a
          single taco. Chipotle&apos;s burritos and bowls are bigger, built-to-order meals —
          but their prices are not published, so the price gap on a full meal cannot be
          verified. On calories, the two menus overlap: Taco Bell&apos;s mains run from 170
          calories for a Crunchy Taco to 630 for a Cantina Chicken Bowl, while Chipotle&apos;s
          published preset builds run from 190 to 840 calories. Which one is better value
          depends on how hungry you are and what you build — the tables above give you the
          verified numbers to decide.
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
        This is an independent reference guide, not affiliated with Taco Bell or Chipotle.
        Taco Bell figures are reference prices and published calories from tacobell.com and
        Taco Bell&apos;s Nutritionix table. Chipotle figures are from Chipotle&apos;s own
        newsroom and published nutrition menu, checked 11 December 2026; anything Chipotle
        does not publish is marked &ldquo;Not verified&rdquo;, never guessed.
      </p>

      <RelatedGuides current="/us/vs-chipotle" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
