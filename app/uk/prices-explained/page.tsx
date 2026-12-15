import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_UK_MENU_ITEMS } from "@/lib/data/menu-uk";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDateGB, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import UkPriceNote from "@/components/UkPriceNote";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Why Taco Bell UK prices on this site are delivery reference prices from Just Eat Holborn, how they were collected, and how to check your local price.";
  return pageMetadata({
    title: "Taco Bell UK Prices Explained — Why They Are Reference Prices",
    description,
    path: "/uk/prices-explained",
    keywords: [
      "taco bell menu prices uk",
      "taco bell uk menu prices",
      "taco bell prices in £",
      "taco bell uk delivery menu prices",
    ],
    locale: "en_GB",
  });
}

export default function UkPricesExplainedPage() {
  const updated = latestVerified(UNIQUE_UK_MENU_ITEMS);
  const total = UNIQUE_UK_MENU_ITEMS.length;
  const priced = UNIQUE_UK_MENU_ITEMS.filter((i) => i.priceMin != null);
  const unpriced = UNIQUE_UK_MENU_ITEMS.filter((i) => i.priceMin == null);
  const singlePrice = priced.filter((i) => i.priceMin === i.priceMax).length;
  const rangePrice = priced.length - singlePrice;
  const priceMin = Math.min(...priced.map((i) => i.priceMin as number));
  const priceMax = Math.max(...priced.map((i) => i.priceMax as number));
  const calSingle = UNIQUE_UK_MENU_ITEMS.filter((i) => i.calories != null).length;
  const calRange = UNIQUE_UK_MENU_ITEMS.filter((i) => i.calories == null && i.calorieRange).length;
  const calNone = total - calSingle - calRange;

  const faqs = [
    {
      question: "Why are Taco Bell UK prices on this site called reference prices?",
      answer:
        "Because Taco Bell UK publishes no prices on its own website — no price appears on its menu or product pages. The £ figures here are delivery prices from one branch's Just Eat listing (Taco Bell Holborn, London, seen 30 November 2026). One branch's delivery prices are a reference point, not official or national prices, so every price on the UK section is labelled that way.",
    },
    {
      question: "Are the prices here higher than in store?",
      answer:
        "Yes, expect them to be. They are delivery prices, and delivery prices are higher than in-store prices for the same items. They also come from one London branch, and prices vary by location. Use them to compare items against each other and to estimate an order — then check the exact price in the Taco Bell app or in store before ordering.",
    },
    {
      question: "Why do some items show a price range instead of one price?",
      answer: `Where the delivery listing showed more than one price for an item — different sizes or options — this site keeps the lowest-to-highest range instead of picking one. ${rangePrice} of the ${priced.length} priced dishes show a range; the other ${singlePrice} showed a single price. Seasoned Fries are the clearest example: £2.79 to £4.29 across regular, large and XL.`,
    },
    {
      question: "Why do some UK items have no price?",
      answer: `${unpriced.length} of the ${total} UK dishes have no delivery reference price, because none was shown for them on the listing checked — including the ${unpriced.slice(0, 3).map((i) => i.name).join(", ")}. Those pages say so plainly instead of guessing a price. The one exception to the Just Eat rule is the Crunchwrap Supreme Bundle for 2: its official product page states £12.00 with the Taco Bell app, and that figure is used with its own note.`,
    },
    {
      question: "How do I check the real Taco Bell UK price near me?",
      answer:
        "Check the Taco Bell app with your local restaurant selected, check in store, or check your own branch on Just Eat if you are ordering delivery. Those are the prices you will actually pay. Prices on this site were seen on 30 November 2026 and will drift as menus change; the date is printed wherever the prices appear so you can judge how fresh they are.",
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
              { name: "UK Prices Explained", path: "/uk/prices-explained" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/uk" }, { label: "UK Prices Explained" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell UK prices, explained</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every £ price in the UK section of this site is a <strong>delivery reference price</strong>,
        not an official Taco Bell price — because Taco Bell UK does not publish prices on its own
        website. This page explains where the figures came from, what they can and cannot tell
        you, and how to check the price you will actually pay.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        UK menu data last verified: {updated ? formatDateGB(updated) : "Not verified"}
      </p>
      <UkPriceNote />

      <section aria-labelledby="where-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="where-heading" className="text-xl font-extrabold">Where the prices came from</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          The UK menu itself — item names, descriptions, categories and vegetarian flags — comes
          from Taco Bell UK&apos;s official website, checked 30 November 2026. Calories come
          from its official nutrition table, also checked that day. But no price appears anywhere
          on the official site, so prices were collected the only verifiable way available: from
          the Just Eat delivery menu for one branch, <strong>Taco Bell Holborn, 75 Southampton
          Row, London</strong>, seen 30 November 2026. That is why the label names the branch and
          the date wherever a price appears.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Of the {total} unique UK dishes on this site, {priced.length} have a delivery reference
          price, running from £{priceMin.toFixed(2)} to £{priceMax.toFixed(2)}. {singlePrice}{" "}
          showed a single price on the listing and {rangePrice} showed a range across sizes or
          options, kept here as a range rather than flattened into one number. The remaining{" "}
          {unpriced.length} dishes showed no price and are labelled as having no delivery
          reference price — this site does not guess prices. One figure is not from Just Eat: the
          Crunchwrap Supreme Bundle for 2 states £12.00 with the Taco Bell app on its official
          product page, and that price carries its own note.
        </p>
      </section>

      <section aria-labelledby="mean-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="mean-heading" className="text-xl font-extrabold">What reference prices can and cannot tell you</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>They compare items fairly.</strong> Because every price came from the same
            branch on the same day, the relative order — what is cheap, what is expensive, what
            a meal costs next to a single taco — is meaningful even where the exact figure
            differs at your branch.
          </li>
          <li>
            <strong>They run high.</strong> Delivery prices are higher than in-store prices, and
            a central London branch is not the cheapest place to buy anything. Treat the figures
            as an upper guide, not a quote.
          </li>
          <li>
            <strong>They age.</strong> Prices were seen on 30 November 2026. Menus and delivery
            prices change, so the older that date gets, the more the figures are a snapshot
            rather than a promise. The date is printed with the prices so you can judge.
          </li>
          <li>
            <strong>They are not a national price list.</strong> There is no verified national
            Taco Bell UK price list to publish. Any site showing exact UK prices without naming
            a branch and a date is either copying someone else&apos;s snapshot or inventing
            figures.
          </li>
        </ul>
      </section>

      <section aria-labelledby="calories-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="calories-heading" className="text-xl font-extrabold">Calories have the same honesty rules</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          UK calories come only from Taco Bell UK&apos;s official nutrition table. {calSingle} of
          the {total} dishes have a single official calorie figure, {calRange} publish a range
          (fillings, sides or sizes change the number), and {calNone} have no figure we could
          verify and show &ldquo;Not verified&rdquo;. Full nutrition and allergens were adopted
          from Taco Bell UK&apos;s official Nutritionix table and ingredient statements on
          15 December 2026; a handful of values that look like errors in the official table
          are withheld rather than published. The{" "}
          <Link href="/uk/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">
            UK vegan guide
          </Link>{" "}
          explains what that means for ordering.
        </p>
      </section>

      <section aria-labelledby="check-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="check-heading" className="text-xl font-extrabold">How to check your local price</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Taco Bell app:</strong> select your local restaurant and the menu shows that
            branch&apos;s prices, including any app-only offers.
          </li>
          <li>
            <strong>In store:</strong> the menu board at your branch is the price you will pay
            at the counter, and it will usually be lower than the delivery reference prices here.
          </li>
          <li>
            <strong>Just Eat:</strong> if you are ordering delivery, your own branch&apos;s Just
            Eat menu is the exact delivery price — compare it with the Holborn reference prices
            here to see how your branch differs.
          </li>
        </ol>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Start from the{" "}
          <Link href="/uk/menu" className="font-semibold text-[#5E2B97] hover:underline">
            full UK menu
          </Link>{" "}
          to compare items, then confirm the final price through one of the routes above before
          ordering.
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
        This is an independent reference guide, not affiliated with Taco Bell, and it does not
        take orders. UK prices are delivery reference prices from Just Eat, Taco Bell Holborn,
        London, seen 30 November 2026 — always check the Taco Bell app or in store before
        ordering.
      </p>

      <RelatedGuides current="/uk/prices-explained" hrefs={["/uk/vegan-guide", "/uk/prices-explained"]} heading="More UK guides" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
