import type { Metadata } from "next";
import Link from "next/link";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { SAUCES, SAUCES_VERIFIED_DATE, type Sauce } from "@/lib/data/sauces";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata(): Promise<Metadata> {
  const description =
    "Every Taco Bell sauce and dip: 5 free packets at 0 calories, paid add-ons from $0.29, calories for each, and which dishes already come with them.";
  return pageMetadata({
    title: "Taco Bell Sauce List — 18 Sauces, Calories & Prices",
    description,
    path: "/us/sauces",
    keywords: [
      "taco bell sauces menu",
      "taco bell sauces list",
      "taco bell sauces calories",
      "taco bell sauce packets",
      "which taco bell sauces are vegan",
      "taco bell best sauce",
    ],
  });
}

function kindLabel(sauce: Sauce): string {
  if (sauce.kind === "free-packet") return "Free packet";
  if (sauce.kind === "side-cup") return "Side cup";
  return "Paid add-on";
}

function priceLabel(sauce: Sauce): string {
  return sauce.price === 0 ? "Free ($0.00 listed)" : `$${sauce.price.toFixed(2)}`;
}

/** Dishes whose listed ingredients already include this sauce. */
function dishesWith(sauce: Sauce) {
  if (sauce.matchTerms.length === 0) return [];
  return UNIQUE_MENU_ITEMS.filter((item) =>
    sauce.matchTerms.some((term) =>
      item.ingredients.join(" ").toLowerCase().includes(term),
    ),
  ).sort((a, b) => a.name.localeCompare(b.name));
}

export default function SaucesPage() {
  const freePackets = SAUCES.filter((s) => s.kind === "free-packet");
  const paid = SAUCES.filter((s) => s.kind !== "free-packet");
  // Ranked by verified calories, lightest first; the one sauce without a
  // verified calorie figure (Creamy Sriracha) goes last, labelled.
  const ranked = [...SAUCES].sort(
    (a, b) =>
      (a.calories ?? Infinity) - (b.calories ?? Infinity) ||
      a.price - b.price ||
      a.name.localeCompare(b.name),
  );
  const heaviest = ranked.filter((s) => s.calories != null).at(-1);
  const lightestPaid = paid
    .filter((s) => s.calories != null)
    .sort((a, b) => (a.calories ?? Infinity) - (b.calories ?? Infinity))[0];
  const cheapestPaid = [...paid].sort((a, b) => a.price - b.price)[0];
  const priciest = [...SAUCES].sort((a, b) => b.price - a.price)[0];

  const faqs = [
    {
      question: "How many sauces does Taco Bell have?",
      answer: `This list has ${SAUCES.length} sauces, dips and packets from Taco Bell's official US menu listings: ${freePackets.length} free packets (Mild, Hot, Fire, Diablo and Breakfast Salsa), ${paid.length - 1} paid add-on sauces and dips, and the Nacho Cheese Sauce side cup. Sauces are add-ons, not dishes, which is why they were not in the main menu data before this page.`,
    },
    {
      question: "Are Taco Bell sauce packets free?",
      answer:
        "The five packets — Mild, Hot, Fire, Diablo and Breakfast Salsa — were listed at $0.00 on tacobell.com when checked on 20 and 26 November 2026, and each lists 0 calories. Paid add-on sauces cost extra: from $0.29 for the Avocado Verde Salsa Sauce Packet to $1.39 for Guacamole, as reference prices that vary by location.",
    },
    {
      question: "What is the hottest Taco Bell sauce?",
      answer:
        "By packet name, Diablo is the hottest of the free packets, followed by Fire, Hot and Mild. Taco Bell publishes no heat rating or Scoville figure in the data this site holds, so that order comes from the packet names as listed, not from a measured scale. All four list 0 calories; Fire has the most sodium of the packets, at 55 mg.",
    },
    {
      question: "Which Taco Bell sauce has the most calories?",
      answer: heaviest
        ? `The ${heaviest.name}, at ${heaviest.calories} calories for a $${heaviest.price.toFixed(2)} add-on — more calories than a whole Crunchy Taco (170). Chipotle Sauce and Spicy Ranch are next at 200 calories each, then Creamy Jalapeño Sauce at 180. The free packets all list 0 calories.`
        : "No sauce has a verified calorie figure yet.",
    },
    {
      question: "Which Taco Bell sauces are vegan?",
      answer:
        "None is certified vegan in the data this site holds. The free packets carry the American Vegetarian Association vegetarian flag and list 0 calories, but their full ingredients are not verified here, so that is not a vegan claim. Creamy, ranch and cheese sauces should be assumed to contain dairy. The guacamole, red sauce and salsa-style options are the ones to ask about — confirm ingredients with the restaurant before ordering.",
    },
    {
      question: "What is the best Taco Bell sauce?",
      answer:
        "There is no popularity data on this site, so no sauce is ranked as most popular. By use: Fire or Diablo packets add heat for 0 calories; Red Sauce and Mexican Pizza Sauce add flavor for 15 calories; Guacamole (70 calories) is the swap the menu itself offers for nacho cheese sauce on Nacho Fries; and Avocado Ranch (220 calories) is the one to count carefully, because it carries more calories than many tacos.",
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
              { name: "Sauces", path: "/us/sauces" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Sauces" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell sauces: the full list</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Every sauce, dip and packet on the Taco Bell US menu — {SAUCES.length} in total. The{" "}
        {freePackets.length} free packets (Mild, Hot, Fire, Diablo and Breakfast Salsa) all list{" "}
        <strong>0 calories</strong>. Paid add-ons run from{" "}
        {cheapestPaid ? `$${cheapestPaid.price.toFixed(2)} (${cheapestPaid.name})` : "Not verified"}{" "}
        to {priciest ? `$${priciest.price.toFixed(2)} (${priciest.name})` : "Not verified"}, and
        the heaviest, {heaviest ? `${heaviest.name} at ${heaviest.calories} calories` : "Not verified"},
        carries more calories than a Crunchy Taco.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Sauce data last verified: {formatDate(SAUCES_VERIFIED_DATE)} · Source: Taco Bell&apos;s
        official menu listings (tacobell.com)
      </p>

      <section aria-labelledby="how-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="how-heading" className="text-xl font-extrabold">How this page works</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Sauces are add-ons, not dishes, so they were deliberately left out of the main menu
          data. This page is built from Taco Bell&apos;s official menu listings as checked on 20
          and 26 November 2026 — the same checks behind the rest of the site. Prices are the
          single reference price shown in those listings and{" "}
          <strong>vary by location</strong>; restaurants are franchised and set their own prices.
          Calories are per packet or add-on portion as listed. One figure is deliberately not
          repeated: Creamy Sriracha Sauce showed 0 calories in the official listing, which is
          not plausible for a creamy sauce and is not corroborated anywhere, so it is shown as{" "}
          <strong>Not verified</strong> below. Sodium is verified only for the free packets,
          from Taco Bell&apos;s Nutritionix table.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          &ldquo;Dishes that already come with it&rdquo; is worked out from the listed
          ingredients of the {UNIQUE_MENU_ITEMS.length} dishes in the site&apos;s menu data —
          if a dish lists the sauce as an ingredient, it is counted. Adding a sauce to a dish
          changes that dish&apos;s price and calories from the standard build shown on its page;
          see{" "}
          <Link href="/us/customise" className="font-semibold text-[#5E2B97] hover:underline">
            how to customize
          </Link>{" "}
          for how add-ons work.
        </p>
      </section>

      <section aria-labelledby="ranking-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="ranking-heading" className="text-xl font-extrabold">
          All {SAUCES.length} sauces ranked by calories, lightest first
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          The five free packets tie at 0 calories. The lightest paid add-on is{" "}
          {lightestPaid ? `${lightestPaid.name} at ${lightestPaid.calories} calories` : "Not verified"};
          the heaviest is {heaviest ? `${heaviest.name} at ${heaviest.calories} calories` : "Not verified"}.
          Reference prices vary by location.
        </p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Sauces ranked by calories — scroll sideways to see all columns">
          <table className="w-full min-w-[560px] border-collapse text-sm">
          <caption className="sr-only">Sauces ranked by calories</caption>
            <thead>
              <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
                <th scope="col" className="py-2.5 pr-3 font-semibold">#</th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">Sauce</th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">Type</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Calories</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Reference price</th>
                <th scope="col" className="py-2.5 pr-3 text-right font-semibold">Sodium</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((sauce, i) => (
                <tr key={sauce.name} className="border-b border-[#E7DED2] last:border-0">
                  <td className="py-2.5 pr-3 font-bold">{i + 1}</td>
                  <td className="py-2.5 pr-3 font-semibold">
                    {sauce.name === "Nacho Cheese Sauce" ? (
                      <Link href="/us/item/nacho-cheese-sauce" className="text-[#5E2B97] hover:underline">
                        {sauce.name}
                      </Link>
                    ) : (
                      sauce.name
                    )}
                  </td>
                  <td className="py-2.5 pr-3 text-[#6B6259]">{kindLabel(sauce)}</td>
                  <td className="py-2.5 pr-3 text-right font-semibold">
                    {sauce.calories != null ? `${sauce.calories} cal` : "Not verified"}
                  </td>
                  <td className="py-2.5 pr-3 text-right font-semibold">{priceLabel(sauce)}</td>
                  <td className="py-2.5 pr-3 text-right font-semibold">
                    {sauce.sodiumMg != null ? `${sauce.sodiumMg} mg` : "Not verified"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="packets-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="packets-heading" className="text-xl font-extrabold">The free packets: Mild to Diablo</h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          Four heat packets plus Breakfast Salsa, all listed at $0.00 and 0 calories. Taco Bell
          publishes no heat rating in the data this site holds, so the ladder below is the order
          of the packet names as listed — Mild, Hot, Fire, Diablo — not a measured heat scale.
          Sodium is the one figure that does separate them: Mild is lowest at 30 mg, Fire
          highest at 55 mg, and Diablo (35 mg) sits below Hot (45 mg) despite the hotter name.
        </p>
        <ul className="mt-4 space-y-3">
          {freePackets.map((sauce) => (
            <li key={sauce.name} className="text-sm leading-relaxed text-[#232323]">
              <strong>{sauce.name}</strong> — 0 cal, free
              {sauce.sodiumMg != null ? `, ${sauce.sodiumMg} mg sodium` : ""}. {sauce.note}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="notes-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="notes-heading" className="text-xl font-extrabold">Paid add-ons, sauce by sauce</h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          What each paid sauce is, what it costs as a reference price, and which dishes already
          come with it in their listed ingredients. Creamy sauces are where the calories hide:
          the four creamiest options list 180–220 calories each, while the salsa-style and red
          sauces list 15–50.
        </p>
        <div className="mt-4 space-y-5">
          {paid.map((sauce) => {
            const dishes = dishesWith(sauce);
            return (
              <div key={sauce.name}>
                <h3 className="text-lg font-bold">
                  {sauce.name}{" "}
                  <span className="text-sm font-semibold text-[#6B6259]">
                    — {sauce.calories != null ? `${sauce.calories} cal` : "calories not verified"},{" "}
                    {priceLabel(sauce)} reference price
                  </span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#232323]">{sauce.note}</p>
                {dishes.length > 0 ? (
                  <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">
                    Already comes with {dishes.length} dish{dishes.length === 1 ? "" : "es"} in
                    the listed ingredients, including{" "}
                    {dishes.slice(0, 4).map((dish, i) => (
                      <span key={dish.slug}>
                        {i > 0 ? ", " : ""}
                        <Link href={`/us/item/${dish.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                          {dish.name}
                        </Link>
                      </span>
                    ))}
                    {dishes.length > 4 ? ` and ${dishes.length - 4} more` : ""}.
                  </p>
                ) : (
                  <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">
                    No dish lists it by this name in its ingredients — it is an add-on only.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="vegan-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="vegan-heading" className="text-xl font-extrabold">Which sauces are vegan?</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Honest answer: <strong>none is certified vegan</strong> in the data this site holds.
          Most sauces here carry the American Vegetarian Association vegetarian flag in the
          official listing — that means no meat, not no dairy. Creamy, ranch and cheese sauces
          should be assumed to contain dairy, and the free packets&apos; full ingredients are
          not verified here. If you eat vegan, the salsa-style options (the free packets,
          Avocado Verde Salsa, Red Sauce) and guacamole are the ones to ask about, and the{" "}
          <Link href="/us/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">
            vegan guide
          </Link>{" "}
          explains how Fresco style removes cheese and sauces from vegetarian dishes. For
          dairy-free ordering more broadly, see the{" "}
          <Link href="/us/dairy-free" className="font-semibold text-[#5E2B97] hover:underline">
            dairy-free guide
          </Link>
          . Confirm ingredients with the restaurant before ordering.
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
        This is an independent reference guide, not affiliated with Taco Bell. Sauce prices are
        reference prices as listed on tacobell.com on 20 and 26 November 2026 and vary by
        location. Adding a sauce changes a dish&apos;s price and calories from its standard
        build. More rankings like this one are on the{" "}
        <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
          guides page
        </Link>
        .
      </p>

      <RelatedGuides current="/us/sauces" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
