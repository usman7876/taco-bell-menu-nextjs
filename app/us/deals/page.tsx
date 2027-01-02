import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, MENU_ITEMS, dedupeItems, getItemBySlug } from "@/lib/data/menu";
import { midPrice, underFiveMeals, underFiveRanking } from "@/lib/guides";
import { formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import ItemCard from "@/components/ItemCard";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata({
  title: "Taco Bell Deals 2026 — Value Menu, Luxe Boxes & Combos",
  description:
    "Taco Bell deals for 2026: Luxe Value Menu items at $2.99 or less, Luxe Boxes from $5.00, combos and party packs — with reference prices that vary by location.",
  path: "/us/deals",
  keywords: ["Taco Bell deals", "Taco Bell value menu", "Taco Bell dollar menu", "Taco Bell combos"],
});

function matches(item: (typeof MENU_ITEMS)[number], words: string[]): boolean {
  const category = CATEGORIES.find((c) => c.slug === item.category);
  const hay = `${item.category} ${category?.name ?? ""} ${item.name}`.toLowerCase();
  return words.some((w) => hay.includes(w));
}

function DealSection({ id, title, subtitle, items }: { id: string; title: string; subtitle: string; items: (typeof MENU_ITEMS)[number][] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-2xl font-extrabold">{title}</h2>
      <p className="mt-1 text-sm text-[#6B6259]">{subtitle}</p>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <ItemCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function DealsPage() {
  const updated = latestVerified(MENU_ITEMS);
  // Money-saving tips: every figure below is computed from the site's own
  // verified data at build time — no savings amount is typed in by hand,
  // and no promo code is listed anywhere (we cannot verify promo codes).
  const cheapest = underFiveRanking().slice(0, 5);
  const cheapestMeal = underFiveMeals().find((m) => m.label === "Cheapest full meal");
  const sides = dedupeItems(
    MENU_ITEMS.filter((i) => i.category === "sides" && i.onOfficialMenu !== false),
  );
  const sideMids = sides.map((s) => midPrice(s)).filter((p): p is number => p != null);
  const cheapestSide = sideMids.length > 0 ? Math.min(...sideMids) : null;
  const priciestSide = sideMids.length > 0 ? Math.max(...sideMids) : null;
  const luxeCravingsBox = getItemBySlug("luxe-cravings-box");
  const FAQS = [
    {
      question: "What is the cheapest way to eat at Taco Bell?",
      answer:
        cheapestSide != null && priciestSide != null
          ? `Start with the Luxe Value Menu, add a side (sides on the current menu run $${cheapestSide.toFixed(2)}–$${priciestSide.toFixed(2)} on midpoint reference prices), and build a full meal for under $5: the cheapest taco, side and drink combination is worked out with its arithmetic in the money-saving tips above.`
          : "Start with the Luxe Value Menu and build a full meal for under $5: the cheapest taco, side and drink combination is worked out with its arithmetic in the money-saving tips above.",
    },
    {
      question: "Does this page list promo codes?",
      answer:
        "No. This page lists no promo codes, because they cannot be verified — offers change, so check the Taco Bell app on the day you order.",
    },
    {
      question: "How does Taco Bell Rewards work?",
      answer:
        "Taco Bell Rewards members earn 10 points for every $1 spent, get a free reward every 250 points, and reach Fire! Tier at 2,000 points, where every $1 earns 11 points. No specific deal or discount amount is promised here — offers change, so check the app on the day. Source: Taco Bell's own Rewards page (tacobell.com/rewards), checked 26 November 2026.",
    },
    {
      question: "Are the deal prices on this page exact?",
      answer:
        "No. Prices are reference price ranges and vary by location. Limited-time offers are clearly marked and may end without notice.",
    },
  ];
  // What a combo adds over its main on its own: the extra covers a side
  // and a medium drink. This is arithmetic from verified prices, not a
  // claim that the combo saves money — the side and drink have no separate
  // published price inside a combo.
  const crunchwrapCombo = getItemBySlug("crunchwrap-supreme-combo");
  const crunchwrap = getItemBySlug("crunchwrap-supreme");
  const comboExtraLow =
    crunchwrapCombo && crunchwrap && crunchwrap.priceMax != null && crunchwrapCombo.priceMin != null
      ? crunchwrapCombo.priceMin - crunchwrap.priceMax
      : null;
  const comboExtraHigh =
    crunchwrapCombo && crunchwrap && crunchwrap.priceMin != null && crunchwrapCombo.priceMax != null
      ? crunchwrapCombo.priceMax - crunchwrap.priceMin
      : null;
  // Party pack vs buying the same tacos singly, on midpoint reference
  // prices. The ranges overlap, so the saving is not guaranteed.
  const tacoPack = getItemBySlug("taco-party-pack");
  const crunchyTaco = getItemBySlug("crunchy-taco");
  const packMid = tacoPack ? midPrice(tacoPack) : null;
  const singlesMid = crunchyTaco ? (midPrice(crunchyTaco) ?? 0) * 12 : null;
  const singlesLow = crunchyTaco?.priceMin != null ? crunchyTaco.priceMin * 12 : null;
  const singlesHigh = crunchyTaco?.priceMax != null ? crunchyTaco.priceMax * 12 : null;
  const packSaving =
    packMid != null && singlesMid != null ? singlesMid - packMid : null;
  // Each section is de-duplicated so a dish cross-listed in value-menu /
  // vegetarian-options appears once (its home-category entry). The "under
  // $2" test is max-based: the whole reference price range must be under $2.
  // Current menu only (1 January 2027 check): items flagged
  // onOfficialMenu === false are kept on their item pages for reference
  // but are not deals anyone can order, so every section excludes them.
  const onMenu = MENU_ITEMS.filter((i) => i.onOfficialMenu !== false);
  const value = dedupeItems(
    onMenu.filter((i) => matches(i, ["value"]) || (i.priceMax ?? Infinity) < 2),
  );
  const combos = dedupeItems(onMenu.filter((i) => matches(i, ["combo"])));
  const boxes = dedupeItems(onMenu.filter((i) => matches(i, ["box", "craving", "luxe"])));
  const party = dedupeItems(onMenu.filter((i) => matches(i, ["party", "pack"])));
  const limited = dedupeItems(
    onMenu.filter((i) => i.isLimitedTime === true || matches(i, ["limited"])),
  );

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/us" }, { name: "Deals & Value", path: "/us/deals" }])) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Deals & Value" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Deals, Value Menu &amp; Combos</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        The cheapest ways to eat at Taco Bell in the US — value items, combos, Cravings Boxes and
        Party Packs. Prices are reference price ranges and vary by location; limited-time offers are
        clearly marked and may end without notice.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="money-saving-tips-heading" className="mt-10 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="money-saving-tips-heading" className="text-2xl font-extrabold">Money-saving tips</h2>
        <p className="mt-1 text-sm text-[#6B6259]">
          Every tip below shows its workings from verified prices — or names its official source.
          Prices are reference ranges and vary by location, so no saving here is guaranteed. This
          page lists no promo codes: we cannot verify them, so we do not publish them.
        </p>
        <ol className="mt-4 list-decimal space-y-5 pl-5 text-sm leading-relaxed text-[#232323]">
          <li>
            <p className="font-bold">Start with the cheapest dishes.</p>
            <p className="mt-1">
              The cheapest dishes by midpoint reference price are{" "}
              {cheapest.map((r, i) => (
                <span key={r.item.slug}>
                  {i > 0 ? ", " : ""}
                  <Link href={`/us/item/${r.item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                    {r.item.name}
                  </Link>{" "}
                  (${r.price.toFixed(2)})
                </span>
              ))}
              .
            </p>
            <p className="mt-1 text-xs text-[#6B6259]">
              Source: computed from this site&apos;s verified prices — see the{" "}
              <Link href="/us/under-5-dollars" className="font-semibold text-[#5E2B97] hover:underline">
                Under $5 guide
              </Link>
              .
            </p>
          </li>
          {cheapestMeal ? (
            <li>
              <p className="font-bold">Build a full meal for under $5.</p>
              <p className="mt-1">
                The cheapest full meal we can work out is a{" "}
                <Link href={`/us/item/${cheapestMeal.taco.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  {cheapestMeal.taco.name}
                </Link>{" "}
                (${(midPrice(cheapestMeal.taco) ?? 0).toFixed(2)}) +{" "}
                <Link href={`/us/item/${cheapestMeal.side.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  {cheapestMeal.side.name}
                </Link>{" "}
                (${(midPrice(cheapestMeal.side) ?? 0).toFixed(2)}) +{" "}
                <Link href={`/us/item/${cheapestMeal.drink.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  {cheapestMeal.drink.name}
                </Link>{" "}
                (${(midPrice(cheapestMeal.drink) ?? 0).toFixed(2)}) = $
                {cheapestMeal.total.toFixed(2)} — a taco, a side and a drink, all on midpoint
                reference prices.
              </p>
              <p className="mt-1 text-xs text-[#6B6259]">
                Source: computed from this site&apos;s verified prices and calories — see the{" "}
                <Link href="/us/under-5-dollars" className="font-semibold text-[#5E2B97] hover:underline">
                  Under $5 guide
                </Link>
                , which shows all four example meals with their arithmetic.
              </p>
            </li>
          ) : null}
          {crunchwrapCombo && crunchwrap && comboExtraLow != null && comboExtraHigh != null ? (
            <li>
              <p className="font-bold">Check what a combo adds before you order it.</p>
              <p className="mt-1">
                A{" "}
                <Link href={`/us/item/${crunchwrapCombo.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  Crunchwrap Supreme Combo
                </Link>{" "}
                costs {priceRangeLabel(crunchwrapCombo)}, while the{" "}
                <Link href={`/us/item/${crunchwrap.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  Crunchwrap Supreme
                </Link>{" "}
                on its own costs {priceRangeLabel(crunchwrap)} — so the combo adds $
                {comboExtraLow.toFixed(2)} to ${comboExtraHigh.toFixed(2)}, and that extra covers
                a side and a medium drink. That is not a saving claim: the side and drink have no
                separate published price inside a combo, so no saving can be worked out.
              </p>
              <p className="mt-1 text-xs text-[#6B6259]">
                Source: computed from this site&apos;s verified prices (combo price minus main
                price, both ends of the ranges).
              </p>
            </li>
          ) : null}
          {tacoPack && crunchyTaco && packMid != null && singlesMid != null && packSaving != null && singlesLow != null && singlesHigh != null ? (
            <li>
              <p className="font-bold">Share a party pack when you are feeding a group.</p>
              <p className="mt-1">
                A{" "}
                <Link href={`/us/item/${tacoPack.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  Taco Party Pack
                </Link>{" "}
                holds 12 Crunchy Tacos for a midpoint reference price of ${packMid.toFixed(2)} —
                ${(packMid / 12).toFixed(2)} per taco. Twelve{" "}
                <Link href={`/us/item/${crunchyTaco.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                  Crunchy Tacos
                </Link>{" "}
                bought singly cost ${singlesMid.toFixed(2)} on midpoint prices, so the pack is $
                {packSaving.toFixed(2)} less on that comparison. The price ranges overlap (
                {priceRangeLabel(tacoPack)} for the pack, ${singlesLow.toFixed(2)}–$
                {singlesHigh.toFixed(2)} for 12 singles), so a saving is not guaranteed at every
                restaurant.
              </p>
              <p className="mt-1 text-xs text-[#6B6259]">
                Source: computed from this site&apos;s verified prices and the pack&apos;s listed
                contents (12 Crunchy Tacos). All current packs are on the{" "}
                <Link href="/us/menu/party-packs" className="font-semibold text-[#5E2B97] hover:underline">
                  party packs menu
                </Link>
                .
              </p>
            </li>
          ) : null}
          {cheapestSide != null && priciestSide != null ? (
            <li>
              <p className="font-bold">Add a side instead of a second main.</p>
              <p className="mt-1">
                Sides on the current menu run from ${cheapestSide.toFixed(2)} to $
                {priciestSide.toFixed(2)} on midpoint reference prices, so a side rounds out an
                order for less than most mains. The lightest side, Black Beans, lists 50 calories.
              </p>
              <p className="mt-1 text-xs text-[#6B6259]">
                Source: computed from this site&apos;s verified prices; Black Beans calories are
                from Taco Bell&apos;s published nutrition information.
              </p>
            </li>
          ) : null}
          <li>
            <p className="font-bold">Check Taco Bell Rewards in the app before you order.</p>
            <p className="mt-1">
              Taco Bell Rewards members earn 10 points for every $1 spent, get a free reward every
              250 points, and reach Fire! Tier at 2,000 points, where every $1 earns 11 points.
              Members also get special offers, early access to new food and Tuesday offers. No
              specific deal or discount amount is promised here — offers change, so check the app
              on the day. The full breakdown is in our{" "}
              <Link href="/us/rewards" className="font-semibold text-[#5E2B97] hover:underline">
                Rewards guide
              </Link>
              ; note that buying a{" "}
              <Link href="/us/gift-cards" className="font-semibold text-[#5E2B97] hover:underline">
                gift card
              </Link>{" "}
              does not itself earn points.
            </p>
            <p className="mt-1 text-xs text-[#6B6259]">
              Source: Taco Bell&apos;s own Rewards page (tacobell.com/rewards), checked 26
              November 2026.{" "}
              <a href="https://www.tacobell.com/rewards" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5E2B97] hover:underline">
                View source ↗
              </a>
            </p>
          </li>
        </ol>
      </section>

      {value.length === 0 && combos.length === 0 && boxes.length === 0 && party.length === 0 && limited.length === 0 ? (
        <p className="mt-8 rounded-md border border-[#E7DED2] bg-white p-6 text-sm text-[#6B6259]">
          No deals or value items verified yet. Deal sections appear here as items are verified.
        </p>
      ) : null}

      {/* No answer-first table on this page (deliberate, Group 4,
          26 Nov 2026): each section's cards already show the reference
          price range, calories and vegetarian status, so a table would
          repeat them; and one combined table would mix the five deal
          types (value, combos, boxes, party packs, limited-time) with no
          column saying which type each row is, while five per-section
          tables would just duplicate the sections. The table stays on
          /us/menu and the 16 category pages, where it adds a compact
          scan across many items. */}
      {/* AI image label (2027-01-01 audit), as on the listing pages. */}
      <p className="mt-6 text-xs text-[#6B6259]">
        Dish images are original AI-generated illustrations — not official Taco Bell photos.
      </p>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#6B6259]">
        The current box to know is the{" "}
        <Link href="/us/item/luxe-cravings-box" className="font-semibold text-[#5E2B97] hover:underline">
          Luxe Cravings Box
        </Link>
        {luxeCravingsBox ? ` at ${priceRangeLabel(luxeCravingsBox)} reference price` : ""}, first
        seen in the 1 January 2027 menu check — the{" "}
        <Link href="/us/new-items" className="font-semibold text-[#5E2B97] hover:underline">
          new items tracker
        </Link>{" "}
        lists what else appeared and what left. Ordering in instead of picking up? Fees and
        minimums vary by location and partner, as the{" "}
        <Link href="/us/delivery" className="font-semibold text-[#5E2B97] hover:underline">
          delivery guide
        </Link>{" "}
        explains.
      </p>
      <DealSection id="value-menu" title="Value Menu" subtitle="The lowest reference prices on the menu." items={value} />
      <DealSection id="combos" title="Combos" subtitle="Meal combos with a main, side and drink." items={combos} />
      <DealSection id="boxes" title="Cravings & Luxe Boxes" subtitle="Cravings Boxes and Luxe Boxes — several items in one box." items={boxes} />
      <DealSection id="party-packs" title="Party Packs" subtitle="Larger packs for sharing." items={party} />
      <DealSection
        id="limited-time"
        title="Limited-time offers"
        subtitle="Clearly marked limited-time items — availability may end without notice."
        items={limited}
      />

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading" className="text-2xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {FAQS.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedGuides current="/us/deals" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
