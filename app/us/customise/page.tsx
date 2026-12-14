import Link from "next/link";
import { pageMetadata, buildWebPageJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata = pageMetadata({
  title: "How to Customize Taco Bell Orders (US)",
  description:
    "How to customize Taco Bell orders in the US: Fresco style, Supreme, protein swaps and sauce add-ons — what each option means and where it works.",
  path: "/us/customise",
  keywords: ["how to customize Taco Bell", "Taco Bell Fresco style", "Taco Bell Supreme", "Taco Bell customization"],
});

const FAQS = [
  {
    question: "What is Fresco style at Taco Bell?",
    answer:
      "Fresco style replaces cheese and sauces with freshly prepared pico de gallo. It is offered on many tacos, burritos and specialties through Taco Bell’s customizer, and it usually lowers the calorie count — the exact values depend on the item, so confirm at the restaurant.",
  },
  {
    question: "What does Supreme mean at Taco Bell?",
    answer:
      "Supreme adds sour cream, tomatoes and cheese to an item — the “Supreme” versions of tacos and burritos on the menu are the standard examples. Taco Bell’s customizer offers a Supreme option on most customizable mains.",
  },
  {
    question: "Can I swap the protein in a Taco Bell item?",
    answer:
      "Yes, on most customizable mains — for example swapping seasoned beef for black beans, chicken or steak. Protein swaps change the price and calories, so the figures on this site apply to the standard build only.",
  },
  {
    question: "Can I customize a combo or box?",
    answer:
      "Combos let you choose a side and a drink, and the main can usually be customized the same way as the standalone item. Party packs are fixed sets of items, so customization is limited to the individual items inside them.",
  },
];

export default function CustomiseGuidePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageJsonLd({
              path: "/us/customise",
              title: "How to Customize Taco Bell Orders (US)",
              description:
                "How to customize Taco Bell orders in the US: Fresco style, Supreme, protein swaps and sauce add-ons — what each option means and where it is available.",
              dateModified: "2026-11-20",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/us" },
              { name: "Full Menu", path: "/us/menu" },
              { name: "How to Customize", path: "/us/customise" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/us" },
          { label: "Full Menu", href: "/us/menu" },
          { label: "How to Customize" },
        ]}
      />
      <h1 className="text-3xl font-extrabold sm:text-4xl">How to Customize Taco Bell Orders</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Taco Bell’s menu is built to be customized: most mains can be changed through the customizer
        on tacobell.com or in the app, and at the counter. This guide explains the options that
        appear across the menu. Prices and calories on this site apply to the standard build only —
        customizations change both.
      </p>

      <section aria-labelledby="options-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="options-heading" className="text-xl font-extrabold">The main customization options</h2>
        <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Fresco style.</strong> Cheese and sauces are replaced with freshly prepared pico
            de gallo. Offered on most tacos, burritos and specialties.
          </li>
          <li>
            <strong>Supreme.</strong> Sour cream, tomatoes and cheese are added — the same build as
            the “Supreme” versions of tacos and burritos already on the menu.
          </li>
          <li>
            <strong>Protein swaps.</strong> Swap seasoned beef for black beans, grilled chicken or
            steak on most mains. Black-bean swaps are the usual route to a vegetarian version of a
            beef item.
          </li>
          <li>
            <strong>Sauces and add-ons.</strong> Add creamy jalapeño sauce, guacamole, sour cream,
            jalapeños or extra cheese. Sauce packets and add-ons are charged separately — they are
            not menu dishes, so they are not listed as items on this site.
          </li>
          <li>
            <strong>Remove ingredients.</strong> Any standard ingredient can be left out — useful for
            allergies, though removing an ingredient does not make an item safe for a severe allergy.
            See the{" "}
            <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
              allergen guide
            </Link>
            .
          </li>
        </ul>
        <p className="mt-3 text-xs text-[#6B6259]">
          Grounded in Taco Bell’s own menu data (20 November 2026): 175 of 230 menu listings are
          marked customizable, and a Supreme option is offered on 142 of them.
        </p>
      </section>

      <section aria-labelledby="combos-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="combos-heading" className="text-xl font-extrabold">Customizing combos and boxes</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          A combo is a main plus a side and a medium drink — you choose the side and drink, and the
          main can be customized as normal. The “What’s inside” section on each{" "}
          <Link href="/us/menu/combos" className="font-semibold text-[#5E2B97] hover:underline">
            combo
          </Link>{" "}
          and{" "}
          <Link href="/us/menu/party-packs" className="font-semibold text-[#5E2B97] hover:underline">
            party pack
          </Link>{" "}
          page lists the main items in the set. The Build Your Own Luxe Box is the most flexible
          option: you pick a specialty, a classic, a side and a drink.
        </p>
      </section>

      <section aria-labelledby="faq-heading" className="mt-8">
        <h2 id="faq-heading" className="text-xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-4 space-y-4">
          {FAQS.map((f) => (
            <div key={f.question}>
              <h3 className="text-lg font-bold">{f.question}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-8 text-sm text-[#6B6259]">
        Browse the{" "}
        <Link href="/us/menu" className="font-semibold text-[#5E2B97] hover:underline">
          full menu
        </Link>{" "}
        — each item page lists the customizations recorded for that item.
      </p>

      <RelatedGuides current="/us/customise" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
