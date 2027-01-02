import Link from "next/link";
import { pageMetadata, buildWebPageJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { UNIQUE_MENU_ITEMS } from "@/lib/data/menu";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata = pageMetadata({
  title: "Taco Bell Allergens — Milk, Gluten, Wheat, Egg & Soy (US)",
  description:
    "Which Taco Bell items contain milk, gluten, wheat, egg or soy? Per-item allergen lists from Taco Bell's nutrition table, plus its 11 covered allergens.",
  path: "/us/nutrition/allergens",
  keywords: ["Taco Bell allergen information", "Taco Bell allergens", "Taco Bell gluten free", "Taco Bell allergy"],
});

const ALLERGENS = [
  "Eggs",
  "Fish",
  "Gluten",
  "Milk",
  "MSG",
  "Peanuts",
  "Sesame",
  "Shellfish",
  "Soy",
  "Tree Nuts",
  "Wheat",
];

export default function AllergenGuidePage() {
  // Per-item allergens, computed from the site's own verified menu data
  // (lib/data/menu.ts) — nothing typed in by hand. A dish counts as
  // checked when it appears in Taco Bell's own nutrition table
  // (Nutritionix, verified 26 November 2026): either with a non-empty
  // allergen list, or with a nutrition source and an empty list, which
  // means none of the 11 listed allergens was listed for it in that
  // table. An empty list with no nutrition source means "not verified":
  // the November table does not list combos or party packs at all, a
  // few other dishes are missing from it, and items first seen in the
  // 1 January 2027 menu check were not in it, so their allergens are
  // unknown here. "None of the 11 listed" is a statement about that
  // table only — it is never a claim that a dish is suitable for
  // someone with an allergy.
  const verified = UNIQUE_MENU_ITEMS.filter(
    (i) => i.allergens.length > 0 || i.nutritionSourceUrl,
  ).sort((a, b) => a.name.localeCompare(b.name));
  const verifiedNone = verified.filter((i) => i.allergens.length === 0);
  const unverified = UNIQUE_MENU_ITEMS.filter(
    (i) => !(i.allergens.length > 0 || i.nutritionSourceUrl),
  ).sort((a, b) => a.name.localeCompare(b.name));
  const allergenCounts = ALLERGENS.map((allergen) => ({
    allergen,
    count: verified.filter((i) => i.allergens.includes(allergen)).length,
  })).sort((a, b) => b.count - a.count || a.allergen.localeCompare(b.allergen));
  const mostCommon = allergenCounts.filter((a) => a.count > 0);
  const noneListed = allergenCounts.filter((a) => a.count === 0);

  const FAQS = [
    {
      question: "Does this site list allergens for each Taco Bell item?",
      answer: `Yes — ${verified.length} of the ${UNIQUE_MENU_ITEMS.length} dishes on this site were checked against Taco Bell's own nutrition table (Nutritionix), verified 26 November 2026, and their results are shown in the table below. For ${verifiedNone.length} of those checked dishes, none of the 11 listed allergens was listed in that table. The remaining ${unverified.length} dishes were not checked against that table — combos and party packs are not listed in it at all, and items first seen in the 1 January 2027 menu check were not in the November table — so their allergens are shown as “Not verified”. Whatever the page says, use Taco Bell's own allergen tool before ordering.`,
    },
    {
      question: "What are the most common allergens on the Taco Bell menu?",
      answer: `Among the ${verified.length} dishes checked against Taco Bell's November 2026 nutrition table, the most commonly listed allergens are ${mostCommon
        .map((a) => `${a.allergen} (${a.count} dishes)`)
        .join(", ")}. ${noneListed.map((a) => a.allergen).join(", ")} appear in none of the checked lists. These counts cover only the checked dishes — ${unverified.length} dishes, including combos, party packs and the items first seen on 1 January 2027, have no verified allergen list here — and a dish with none of the 11 listed in that table can still carry cross-contact risk, so confirm with the restaurant.`,
    },
    {
      question: "Which allergens does Taco Bell's allergen tool cover?",
      answer:
        "Eggs, Fish, Gluten, Milk, MSG, Peanuts, Sesame, Shellfish, Soy, Tree Nuts and Wheat. You tick the allergens to avoid, agree to the allergen and sensitivity disclaimer, and the tool filters the menu.",
    },
    {
      question: "Is any Taco Bell food gluten-free?",
      answer:
        "Taco Bell does not claim “gluten-free” for any of its food, according to its allergen page. If you need to avoid gluten, check the official tool and confirm with the restaurant.",
    },
    {
      question: "Does Taco Bell use peanuts, tree nuts, fish or shellfish?",
      answer:
        "According to Taco Bell's allergen page, peanuts, tree nuts, fish and shellfish are not used in regular menu items. That does not cover every possible cross-contact risk, so confirm with the restaurant if you have a severe allergy.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageJsonLd({
              path: "/us/nutrition/allergens",
              title: "Taco Bell Allergens — Milk, Gluten, Wheat, Egg & Soy (US)",
              description:
                "Which Taco Bell items contain milk, gluten, wheat, egg or soy? Per-item allergen lists from Taco Bell's nutrition table, plus the 11 allergens its tool covers.",
              dateModified: "2026-11-26",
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
              { name: "Nutrition Center", path: "/us/nutrition" },
              { name: "Allergen Information", path: "/us/nutrition/allergens" },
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
          { label: "Nutrition Center", href: "/us/nutrition" },
          { label: "Allergen Information" },
        ]}
      />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Taco Bell Allergen Information</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">
        Allergen information for the US Taco Bell menu. Per-item allergens come from Taco
        Bell&apos;s own nutrition table (Nutritionix), verified 26 November 2026:{" "}
        {verified.length} of the {UNIQUE_MENU_ITEMS.length} dishes were checked against that
        table ({verifiedNone.length} of them with none of the 11 listed allergens listed for
        them), and the other {unverified.length} — including items first seen in the 1 January
        2027 menu check — show allergens as “Not verified”.
      </p>

      <section aria-labelledby="why-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="why-heading" className="text-xl font-extrabold">Which items have verified allergens — and which do not</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Taco Bell&apos;s allergen information lives in its nutrition table (Nutritionix), linked
          from tacobell.com. {verified.length} of the {UNIQUE_MENU_ITEMS.length} dishes on this
          site were checked against that table as verified on 26 November 2026 — most with a
          per-item allergen list, and {verifiedNone.length} with none of the 11 listed allergens
          listed for them — and the full table is below. The other {unverified.length} were not
          checked against it: the November table does not list combos or party packs at all, a
          few other dishes are missing from it, and items first seen in the 1 January 2027 menu
          check came after it, so their allergens are “Not verified” here. We do not guess
          allergens for any item — for anything not verified here, use the official tool
          instead.
        </p>
        <p className="mt-3 text-sm">
          <a
            href="https://www.tacobell.com/nutrition/allergen-info"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            Open Taco Bell’s allergen tool ↗
          </a>
          {" · "}
          <a
            href="https://www.tacobell.com/nutrition/info"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            Full nutrition info ↗
          </a>
        </p>
      </section>

      <section aria-labelledby="covered-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="covered-heading" className="text-xl font-extrabold">The 11 allergens Taco Bell’s tool covers</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {ALLERGENS.map((a) => (
            <li key={a} className="rounded-sm bg-[#F3EEFB] px-2.5 py-1 text-sm font-semibold text-[#5E2B97]">
              {a}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-[#6B6259]">
          Tick the allergens to avoid in the official tool, agree to its allergen and sensitivity
          disclaimer, and it filters the menu for you.
        </p>
      </section>

      <section aria-labelledby="facts-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="facts-heading" className="text-xl font-extrabold">What Taco Bell itself states</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#232323]">
          <li>
            Peanuts, tree nuts, fish and shellfish are not used in regular menu items.
          </li>
          <li>
            Taco Bell does not claim “gluten-free” for any of its food.
          </li>
          <li>
            Taco Bell was the first quick-service restaurant to offer American Vegetarian Association
            (AVA)-certified vegetarian items — see our{" "}
            <Link href="/us/menu/vegetarian-options" className="font-semibold text-[#5E2B97] hover:underline">
              vegetarian menu
            </Link>
            .
          </li>
          <li>
            Nutrition values are based on standard recipes and serving sizes; customizations change
            them. Always confirm with the restaurant before ordering if you have an allergy — kitchen
            cross-contact is possible.
          </li>
        </ul>
        <p className="mt-3 text-xs text-[#6B6259]">
          Source: tacobell.com/nutrition/allergen-info, checked 20 November 2026.
        </p>
      </section>

      {/* Per-item allergen table: every dish on the site, one row each.
          Checked dishes with allergens listed get a Yes / — mark for
          each of the 11 allergens; checked dishes with an empty list
          (nutrition source present) show "None of the 11 listed";
          unchecked dishes show "Not verified". */}
      <section aria-labelledby="table-heading" className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="table-heading" className="text-xl font-extrabold">
          Allergens by dish — all {UNIQUE_MENU_ITEMS.length} dishes
        </h2>
        <p className="mt-2 text-sm text-[#6B6259]">
          {verified.length} dishes were checked against Taco Bell&apos;s November 2026 nutrition
          table — {verifiedNone.length} of them with none of the 11 listed allergens listed —
          and {unverified.length} were not checked and are marked “Not verified”. Among the
          checked dishes, the most common allergens are{" "}
          {mostCommon.map((a) => `${a.allergen} (${a.count})`).join(", ")}.{" "}
          {noneListed.map((a) => a.allergen).join(", ")} appear in none of the checked lists.
        </p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Allergens by dish table — scroll sideways to see all allergens">
          <table className="w-full min-w-[900px] border-collapse text-sm">
          <caption className="sr-only">Allergen counts across the US menu</caption>
            <thead>
              <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
                <th scope="col" className="py-2.5 pr-3 font-semibold">Dish</th>
                {ALLERGENS.map((a) => (
                  <th key={a} scope="col" className="px-2 py-2.5 text-center font-semibold">
                    {a}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {verified.map((item) => (
                <tr key={item.slug} className="border-b border-[#E7DED2] last:border-0">
                  <td className="py-2.5 pr-3">
                    <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                      {item.name}
                    </Link>
                  </td>
                  {item.allergens.length === 0 ? (
                    <td colSpan={ALLERGENS.length} className="px-2 py-2.5 text-center font-semibold">
                      None of the 11 listed
                    </td>
                  ) : (
                    ALLERGENS.map((a) => (
                      <td key={a} className="px-2 py-2.5 text-center font-semibold">
                        {item.allergens.includes(a) ? "Yes" : "—"}
                      </td>
                    ))
                  )}
                </tr>
              ))}
              {unverified.map((item) => (
                <tr key={item.slug} className="border-b border-[#E7DED2] last:border-0">
                  <td className="py-2.5 pr-3">
                    <Link href={`/us/item/${item.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
                      {item.name}
                    </Link>
                  </td>
                  <td colSpan={ALLERGENS.length} className="px-2 py-2.5 text-center text-[#6B6259]">
                    Not verified
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#6B6259]">
          “Yes” means the allergen is listed for that dish in Taco Bell&apos;s nutrition table
          (Nutritionix), verified 26 November 2026. “—” means it is not listed for that dish.
          “None of the 11 listed” means the dish was checked against that table and none of the
          11 allergens was listed for it — a statement about that November table only, not a
          promise about ingredients today or kitchen cross-contact. “Not verified” means the
          dish was not checked against that table — combos, party packs, and items first seen
          in the 1 January 2027 menu check among them — so its allergens are unknown here.
          Always confirm with the restaurant.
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
        Also see the{" "}
        <Link href="/us/nutrition" className="font-semibold text-[#5E2B97] hover:underline">
          Nutrition Center
        </Link>{" "}
        for calories across the menu, and the{" "}
        <Link href="/us/vegan-guide" className="font-semibold text-[#5E2B97] hover:underline">
          vegan guide
        </Link>{" "}
        for customizing vegetarian dishes.
      </p>

      <RelatedGuides current="/us/nutrition/allergens" />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
