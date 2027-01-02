import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate, latestVerified, priceRangeLabel, caloriesLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  // Factual correction only (title unchanged): the pack count is computed
  // from the menu data — 13 packs since the Veggie Meal for 2 appeared in
  // the 1 January 2027 check.
  const packCount = UNIQUE_MENU_ITEMS.filter((i) => i.category === "party-packs").length;
  const description = `Taco Bell catering explained honestly: no single national catering menu. The ${packCount} party packs and group meals with reference prices and per-taco costs.`;
  return pageMetadata({
    title: "Taco Bell Catering for Groups — No National Menu",
    description,
    path: "/us/catering",
    keywords: [
      "taco bell catering menu",
      "taco bell catering prices",
      "taco bell group catering",
      "taco bell catering for groups",
    ],
  });
}

/** Tacos in a pack, from its listed contents (e.g. "12 Crunchy Taco").
 *  Null when the contents are not all tacos (mixed packs, meals), so no
 *  misleading per-taco figure is worked out for them. */
function tacoCount(item: MenuItem): number | null {
  if (!item.contents) return null;
  let total = 0;
  for (const part of item.contents) {
    const match = part.match(/^(\d+)\s/);
    if (!match || !/taco/i.test(part) || /burrito/i.test(part)) return null;
    total += Number(match[1]);
  }
  return total > 0 ? total : null;
}

export default function CateringPage() {
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  const packs = UNIQUE_MENU_ITEMS.filter((i) => i.category === "party-packs").sort(
    (a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity) || a.name.localeCompare(b.name),
  );
  const twelvePacks = packs.filter((p) => tacoCount(p) === 12);
  const cheapestPack = packs[0];
  const drinksPack = packs.find((p) => p.slug === "drinks-party-pack");
  // Cheapest food packs: everything except the drinks-only pack, ties kept.
  const foodPacks = packs.filter((p) => p.slug !== "drinks-party-pack");
  const cheapestFoodPrice = Math.min(...foodPacks.map((p) => p.priceMin ?? Infinity));
  const cheapestFoodPacks = foodPacks.filter((p) => p.priceMin === cheapestFoodPrice);
  const priciestPack = [...packs].sort((a, b) => (b.priceMax ?? 0) - (a.priceMax ?? 0))[0];
  const tacoPack = packs.find((p) => p.slug === "taco-party-pack");

  const faqs = [
    {
      question: "Does Taco Bell do catering?",
      answer:
        `There is no single national Taco Bell catering menu or catering price list in the official listings this site checked (tacobell.com, 20 and 26 November 2026 and 1 January 2027). What the official menu does list is party packs and group meals — ${packs.length} of them, from the Meal for 2 to 12-taco party packs — sold at participating locations. Anything beyond that, such as a large office order, is arranged with the individual restaurant, and because restaurants are franchised, what one location will do and charge is not a national rule. This page does not invent catering prices.`,
    },
    {
      question: "How much is a Taco Party Pack?",
      answer: tacoPack
        ? `The Taco Party Pack — 12 Crunchy Tacos — has a reference price of ${priceRangeLabel(tacoPack)} (checked 1 January 2027), which works out to $${((tacoPack.priceMin ?? 0) / 12).toFixed(2)} per taco. Prices vary by location. Taco Bell says a 12-pack feeds roughly four to six people.`
        : "The Taco Party Pack price is not verified.",
    },
    {
      question: "What is the cheapest way to feed a group at Taco Bell?",
      answer: cheapestPack
        ? `By listed reference price, the ${cheapestPack.name} at ${priceRangeLabel(cheapestPack)} is the cheapest group item — but it is drinks only. The cheapest food packs are tied: ${cheapestFoodPacks
            .map((p) => `the ${p.name}`)
            .join(" and ")} at $${cheapestFoodPrice.toFixed(2)} each (reference prices checked 1 January 2027, varying by location). The Taco and Burrito Cravings Pack (4 Crunchy Tacos and 4 Beefy 5-Layer Burritos) is the smallest mixed pack, built for two to four people. For a bigger group, compare the per-taco cost in the table: the 12-packs work out cheapest per taco.`
        : "No party pack price is verified.",
    },
    {
      question: "How many people does a Taco Bell party pack feed?",
      answer:
        "Only some packs state servings in the data this site holds. Taco Bell says a 12-taco pack feeds roughly four to six people. The Meal for 2 and the Veggie Meal for 2 each serve 2, and the Meal for 4 serves 4, as their names say, and the Taco and Burrito Cravings Pack is built for two to four people. For the other packs, servings are not verified here — the honest way to plan is by tacos per person: a 12-pack is 2 tacos each for six people or 3 each for four.",
    },
    {
      question: "Can I order Taco Bell catering online?",
      answer:
        "Party packs and group meals are regular menu items at participating locations, and the Meal for 2 is listed as online and app only. For anything larger than the packs on this page, contact the restaurant you plan to order from and ask what they can prepare, how much notice they need, and what it will cost — there is no verified national catering ordering page or price list to quote here.",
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
              { name: "Catering & Party Packs", path: "/us/catering" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Catering & Party Packs" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell catering for groups</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Short answer: Taco Bell has <strong>no single national catering menu</strong> in the
        official listings this site checked. What it does sell, at participating locations, is{" "}
        {packs.length} party packs and group meals — from a Meal for 2 to 12-taco boxes. This
        page lists every one with its reference price, what is inside, and the per-taco cost
        worked out from the listed price, so you can plan a group order without invented
        catering prices.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"} · Prices are
        reference ranges and vary by location.
      </p>

      <section aria-labelledby="honest-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="honest-heading" className="text-xl font-extrabold">The honest catering picture</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Searches for &ldquo;Taco Bell catering menu&rdquo; and &ldquo;catering prices&rdquo;
          mostly land on pages that invent a catering menu. The official menu this site verified
          (tacobell.com, 20 and 26 November 2026, and again on 1 January 2027) lists party packs
          and group meals as regular
          menu items — there is no separate catering section, no catering price list, and no
          per-person catering rate to quote. Taco Bell restaurants are franchised, so a large
          order beyond these packs is a conversation with the individual restaurant: what they
          can prepare, how much notice they need, and what they charge will vary by location.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          So the useful, verifiable version of &ldquo;catering&rdquo; is the table below: every
          party pack and group meal, what is in it, its reference price range, and — for the{" "}
          {twelvePacks.length} twelve-taco packs — the cost per taco, worked out by dividing the
          listed price range by 12. That division is arithmetic on verified prices, labelled as
          such; the packs themselves are priced as a box, not per taco.
        </p>
      </section>

      <section aria-labelledby="packs-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="packs-heading" className="text-xl font-extrabold">
          All {packs.length} party packs and group meals, cheapest first
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Reference prices vary by location. Calories are as listed — party packs publish
          calories per taco or as a range, not one figure for the box. The most expensive pack
          is {priciestPack ? `the ${priciestPack.name} at ${priceRangeLabel(priciestPack)}` : "Not verified"}.
        </p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Party packs table — scroll sideways to see all columns">
          <table className="w-full min-w-[640px] border-collapse text-sm">
          <caption className="sr-only">Party packs and group meals compared</caption>
            <thead>
              <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
                <th scope="col" className="py-2.5 pr-3 font-semibold">Pack</th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">What&apos;s inside</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Reference price</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Per taco*</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Calories as listed</th>
              </tr>
            </thead>
            <tbody>
              {packs.map((pack) => {
                const count = tacoCount(pack);
                const perTaco =
                  count != null && pack.priceMin != null && pack.priceMax != null
                    ? pack.priceMin === pack.priceMax
                      ? `$${(pack.priceMin / count).toFixed(2)}`
                      : `$${(pack.priceMin / count).toFixed(2)}–$${(pack.priceMax / count).toFixed(2)}`
                    : "—";
                return (
                  <tr key={pack.slug} className="border-b border-[#E7DED2] last:border-0">
                    <td className="py-2.5 pr-3 font-semibold">
                      <Link href={`/us/item/${pack.slug}`} className="text-[#5E2B97] hover:underline">
                        {pack.name}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-3 text-[#6B6259]">
                      {pack.contents ? pack.contents.join(", ") : "Not verified"}
                      {pack.servingInfo ? <span className="block text-xs">{pack.servingInfo}</span> : null}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-semibold">{priceRangeLabel(pack)}</td>
                    <td className="py-2.5 pr-3 text-right font-semibold">{perTaco}</td>
                    <td className="py-2.5 pr-3 text-right font-semibold">{caloriesLabel(pack)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          * Per-taco cost is worked out here by dividing the pack&apos;s reference price range
          by the number of tacos in its listed contents. It is arithmetic for comparison, not a
          price Taco Bell publishes. Meal for 2, Veggie Meal for 2, Meal for 4, the Taco and
          Burrito Cravings Pack and the Drinks Party Pack are not all-taco packs, so no per-taco
          figure is shown for them. Full category:{" "}
          <Link href="/us/menu/party-packs" className="font-semibold text-[#5E2B97] hover:underline">
            party packs menu
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="plan-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="plan-heading" className="text-xl font-extrabold">Planning a group order</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Count tacos, not people.</strong> Servings are only stated for a few packs:
            Taco Bell says a 12-pack feeds roughly four to six people, the Meal for 2 and Veggie
            Meal for 2 each serve 2, the Meal for 4 serves 4, and the Taco and Burrito Cravings
            Pack is built for two to
            four. For everything else, plan by tacos per person — 2 each is a snack-sized
            portion, 3 each is a meal for most people. That last part is guidance, not a Taco
            Bell serving claim.
          </li>
          <li>
            <strong>Mix shells with a variety pack.</strong> The Variety Taco Party Pack and
            Supreme Variety Taco Party Pack split the 12 tacos across crunchy, soft and Doritos
            Locos shells, which covers the usual argument in one box.
          </li>
          <li>
            <strong>Add drinks separately.</strong> The Drinks Party Pack is 4 medium fountain
            drinks at a {drinksPack ? priceRangeLabel(drinksPack) : "Not verified"} reference
            price (checked 1 January 2027); its calories run 0–1,120 depending on the drinks
            chosen, so sugar-free choices keep a group order light. See the{" "}
            <Link href="/us/menu/drinks" className="font-semibold text-[#5E2B97] hover:underline">
              drinks menu
            </Link>
            .
          </li>
          <li>
            <strong>Grab free sauce packets.</strong> Mild, Hot, Fire and Diablo packets list
            $0.00 and 0 calories — the cheapest way to let everyone season their own. The full
            list, including paid dips like guacamole, is on the{" "}
            <Link href="/us/sauces" className="font-semibold text-[#5E2B97] hover:underline">
              sauces page
            </Link>
            .
          </li>
          <li>
            <strong>For anything bigger, ask the restaurant.</strong> Multiple packs are just
            menu items, but a very large order needs notice. Call the location, confirm the
            price there — reference prices here vary by location — and ask how far ahead they
            want the order. If the packs are coming to you instead, the{" "}
            <Link href="/us/delivery" className="font-semibold text-[#5E2B97] hover:underline">
              delivery guide
            </Link>{" "}
            explains app and partner delivery, and why fees vary by location.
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
        This is an independent reference guide, not affiliated with Taco Bell and not a catering
        service. No catering menu or catering prices are claimed here, because none could be
        verified from official listings. For smaller groups, the{" "}
        <Link href="/us/meal-deals-under-10-dollars" className="font-semibold text-[#5E2B97] hover:underline">
          meal deals under $10
        </Link>{" "}
        and{" "}
        <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
          guides page
        </Link>{" "}
        cover the cheaper end.
      </p>

      <RelatedGuides current="/us/catering" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
