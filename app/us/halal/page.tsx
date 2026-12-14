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
    "Taco Bell has no halal certification for its US menu. What that means, the vegetarian dishes to order instead, and what to ask in store.";
  return pageMetadata({
    title: "Is Taco Bell Halal? — Meat, Vegetarian Options & What to Order",
    description,
    path: "/us/halal",
    keywords: [
      "taco bell halal",
      "taco bell is taco bell halal",
      "taco bell is taco bell meat halal",
    ],
  });
}

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

export default function HalalPage() {
  const updated = latestVerified(UNIQUE_MENU_ITEMS);
  // Vegetarian food dishes under $3 (drinks and party packs left out),
  // cheapest first. All 64 vegetarian dishes on this site include 39
  // drinks, so the food dishes number 25 — this table shows the 15
  // cheapest of them.
  const cheapVegetarian = UNIQUE_MENU_ITEMS.filter(
    (i) =>
      i.vegetarian &&
      i.priceMin != null &&
      i.priceMin <= 3.0 &&
      i.category !== "drinks" &&
      i.category !== "party-packs",
  ).sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity) || a.name.localeCompare(b.name));
  const vegetarianFood = UNIQUE_MENU_ITEMS.filter(
    (i) => i.vegetarian && i.category !== "drinks",
  ).length;

  const faqs = [
    {
      question: "Is Taco Bell halal in the USA?",
      answer:
        "Not verified — Taco Bell does not publish halal certification for its US menu, and this site could not verify any halal claim from an official Taco Bell source (checked 26 November 2026). That means there is no certified halal meat at US Taco Bell restaurants as far as can be verified. If you need halal food, ask at the restaurant before ordering.",
    },
    {
      question: "Is Taco Bell chicken halal?",
      answer:
        "Not verified. Taco Bell publishes no halal certification for its chicken or any other meat on the US menu, so the chicken cannot be treated as halal. The practical alternative is the vegetarian dishes below, which contain no meat at all — but the kitchens are not halal-certified and cross-contact may occur.",
    },
    {
      question: "Is Taco Bell beef halal?",
      answer:
        "Not verified. Taco Bell's seasoned beef is not halal-certified in the US, and Taco Bell publishes no halal certification for it. Beef dishes are the ones to avoid if you need halal food; order a vegetarian dish instead and confirm ingredients at the restaurant.",
    },
    {
      question: "Is the Taco Bell vegetarian menu halal?",
      answer:
        "The vegetarian dishes contain no meat — they are certified by the American Vegetarian Association and are lacto-ovo, which means they may contain dairy and eggs but no meat. That is not the same as halal: the dishes are not halal-certified, the kitchens are not halal-certified, and Taco Bell warns that vegetarian and meat ingredients are handled in common and cross-contact may occur. Whether a vegetarian dish is acceptable is a personal decision — ask at the restaurant if you are unsure.",
    },
    {
      question: "Does Taco Bell have any halal options?",
      answer:
        "There is no certified halal meat on the US menu. The closest options are the vegetarian dishes in the table below — no meat, from $1.29 — and customizing a dish by swapping beef for black beans where that option is listed. None of it is certified halal, so confirm with the restaurant before ordering.",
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
              { name: "Is Taco Bell Halal?", path: "/us/halal" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/us" }, { label: "Is Taco Bell Halal?" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Is Taco Bell halal?</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        <strong>Not verified.</strong> Taco Bell does not publish halal certification for its US
        menu, and this site could not verify any halal claim from an official Taco Bell source
        (checked 26 November 2026). There is no certified halal meat at US Taco Bell
        restaurants as far as can be verified. The rest of this page explains what that means
        in plain words, and what to order instead.
      </p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"}
      </p>

      <section aria-labelledby="what-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="what-heading" className="text-xl font-extrabold">What halal means, in plain words</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Halal food follows Islamic dietary rules. For meat, that means the animal must be
          slaughtered in a specific way (called zabiha) and the meat must be certified halal by
          a recognized body. Without that certification, there is no way to be sure the meat is
          halal — even if the ingredients list looks fine. That is why this page does not guess:
          either Taco Bell publishes a certification, or the answer is &ldquo;not
          verified&rdquo;. For the US menu, it publishes none.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          This page covers the <strong>US menu only</strong>. Halal rules and certification
          differ by country, and halal status for the UK menu is also not verified on this site.
          If you are outside the US, check with the local restaurant.
        </p>
      </section>

      <section aria-labelledby="order-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="order-heading" className="text-xl font-extrabold">
          What to order instead: vegetarian dishes
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          This site lists {vegetarianFood} vegetarian food dishes (plus 39 vegetarian drinks).
          They contain no meat, and they are certified by the American Vegetarian Association as
          lacto-ovo — a word that means they may contain dairy (milk, cheese) and eggs, but no
          meat. That is <strong>not the same as halal</strong>: the dishes are not
          halal-certified, the kitchens are not halal-certified, and Taco Bell warns that
          vegetarian and meat ingredients are handled in common and cross-contact may occur. The
          table below shows the {cheapVegetarian.length} cheapest vegetarian dishes, all $3.00 or
          less. The full list is on the{" "}
          <Link href="/us/vegetarian-guide" className="font-semibold text-[#5E2B97] hover:underline">
            vegetarian guide
          </Link>
          .
        </p>
        <div className="mt-4">
          <GuideTable
            headers={["Calories", "Reference price"]}
            showCategory
            rows={cheapVegetarian.map((item) => ({
              href: `/us/item/${item.slug}`,
              name: item.name,
              category: categoryName(item.category),
              values: [caloriesLabel(item), priceRangeLabel(item)],
            }))}
          />
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          Prices are reference ranges and vary by location. Figures are for the standard build
          only; customizing a dish changes them.
        </p>
      </section>

      <section aria-labelledby="how-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="how-heading" className="text-xl font-extrabold">How to order</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Start from a vegetarian dish</strong> — the table above, or the{" "}
            <Link href="/us/menu/vegetarian-options" className="font-semibold text-[#5E2B97] hover:underline">
              vegetarian menu
            </Link>
            . Do not order a meat dish and assume it is halal.
          </li>
          <li>
            <strong>Swap beef for black beans</strong> where the dish lists that option — it
            makes a beef dish vegetarian. The cheese and sauces stay unless you also order
            Fresco style, which replaces them with pico de gallo.
          </li>
          <li>
            <strong>Ask in the restaurant.</strong> Two questions cover it: &ldquo;Is your meat
            halal-certified?&rdquo; and &ldquo;Can I have this without meat?&rdquo; If the answer
            to the first is no, order vegetarian.
          </li>
          <li>
            <strong>Check allergens too.</strong> Vegetarian dishes may contain milk, egg, soy
            or wheat. See the{" "}
            <Link href="/us/nutrition/allergens" className="font-semibold text-[#5E2B97] hover:underline">
              allergen guide
            </Link>{" "}
            before ordering if you have an allergy, and the{" "}
            <Link href="/us/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">
              vegan guide
            </Link>{" "}
            for how dishes can be customized without dairy.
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
        This is an independent reference guide, not affiliated with Taco Bell. Taco Bell
        publishes no halal certification for its US menu — this page states what can be
        verified and nothing more. Confirm ingredients with the restaurant before ordering.
      </p>

      <RelatedGuides current="/us/halal" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
