import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, UNIQUE_MENU_ITEMS, type MenuItem } from "@/lib/data/menu";
import { VS_PAIRS, getVsPair } from "@/lib/vs-pairs";
import { midPrice } from "@/lib/guides";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { caloriesLabel, formatDate, latestVerified, priceRangeLabel } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewedBy } from "@/components/AuthorBox";
import RelatedGuides from "@/components/RelatedGuides";

// Static item-vs-item pages (Batch 1A, 2026-12-12). The compare TOOL at
// /us/compare stays noindex; these pair pages are indexable. Every figure
// is computed from lib/data/menu.ts — a null figure renders as
// "Not verified", and verdicts only compare verified figures. Where a
// dish publishes calories as a range, the verdict compares range
// midpoints and the page says so.

export const dynamicParams = false;

export function generateStaticParams() {
  return VS_PAIRS.map((p) => ({ pair: p.pair }));
}

function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

/** Single calorie figure, or the midpoint of a published range. */
function calorieMidpoint(item: MenuItem): number | null {
  if (item.calories != null) return item.calories;
  if (item.calorieRange) {
    const nums = item.calorieRange.replace(/,/g, "").match(/\d+/g);
    if (nums && nums.length >= 2) {
      return (parseInt(nums[0], 10) + parseInt(nums[1], 10)) / 2;
    }
    if (nums && nums.length === 1) return parseInt(nums[0], 10);
  }
  return null;
}

function grams(value: number | null): string {
  return value != null ? `${value} g` : "Not verified";
}

function mg(value: number | null): string {
  return value != null ? `${value.toLocaleString("en-US")} mg` : "Not verified";
}

/** "the Crunchy Taco" / "the Classic Luxe Box" — plain name for sentences. */
function lower(name: string): string {
  return name.charAt(0).toLowerCase() + name.slice(1);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pair: string }>;
}): Promise<Metadata> {
  const { pair } = await params;
  const resolved = getVsPair(pair);
  if (!resolved) return {};
  const { itemA, itemB } = resolved;
  // Title/description trims (2026-12-13 audit): the old template
  // ("... — Price, Calories & Nutrition Compared | Taco Bell Menu")
  // produced titles up to 116 characters. The dish names are the
  // keyword, so they stay whole; the suffix phrase shrinks in tiers
  // and the site-name suffix is dropped (absoluteTitle) because the
  // pair names already carry the search intent. Descriptions use a
  // shorter tail when the names are long, staying within 160 chars.
  const pairNames = `${itemA.name} vs ${itemB.name}`;
  const title =
    `${pairNames} — Price, Calories & Nutrition`.length <= 60
      ? `${pairNames} — Price, Calories & Nutrition`
      : `${pairNames} — Price & Calories`.length <= 60
        ? `${pairNames} — Price & Calories`
        : pairNames;
  const longDescription = `${pairNames} at Taco Bell: reference prices, calories, protein, carbs and sodium side by side from verified menu data.`;
  const description =
    longDescription.length <= 160
      ? longDescription
      : `${pairNames} at Taco Bell: prices, calories and nutrition side by side from verified data.`;
  return pageMetadata({
    title,
    absoluteTitle: title,
    description,
    path: `/us/compare/${pair}`,
    keywords: [
      `${lower(itemA.name)} vs ${lower(itemB.name)}`,
      `taco bell ${lower(itemA.name)} vs ${lower(itemB.name)}`,
      `${lower(itemA.name)} or ${lower(itemB.name)}`,
    ],
  });
}

export default async function VsPairPage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const resolved = getVsPair(pair);
  if (!resolved) notFound();
  const { itemA: a, itemB: b } = resolved;
  // Other comparison pages, rotated deterministically so every pair
  // page links to six others and receives inlinks from six others
  // (2026-12-13 audit: pair pages had only 2 inlink sources).
  const pairIndex = VS_PAIRS.findIndex((p) => p.pair === pair);
  const otherPairs = Array.from({ length: 6 }, (_, i) =>
    getVsPair(VS_PAIRS[(pairIndex + i + 1) % VS_PAIRS.length].pair),
  ).filter((p) => p !== undefined);
  const updated = latestVerified(UNIQUE_MENU_ITEMS);

  const priceA = midPrice(a);
  const priceB = midPrice(b);
  const calA = calorieMidpoint(a);
  const calB = calorieMidpoint(b);
  const protA = a.nutrition.protein;
  const protB = b.nutrition.protein;

  const cheaper =
    priceA != null && priceB != null
      ? priceA === priceB
        ? null
        : priceA < priceB
          ? a
          : b
      : undefined;
  const lighter =
    calA != null && calB != null ? (calA === calB ? null : calA < calB ? a : b) : undefined;
  const moreProtein =
    protA != null && protB != null
      ? protA === protB
        ? null
        : protA > protB
          ? a
          : b
      : undefined;

  const verdictParts: string[] = [];
  if (cheaper === null) {
    verdictParts.push(
      `Both list the same reference price range, ${priceRangeLabel(a)}`,
    );
  } else if (cheaper) {
    const other = cheaper === a ? b : a;
    verdictParts.push(
      `The ${cheaper.name} is the cheaper of the two at ${priceRangeLabel(cheaper)}, against ${priceRangeLabel(other)} for the ${other.name} (reference prices, compared by range midpoint; prices vary by location)`,
    );
  }
  if (lighter === null) {
    verdictParts.push(`both list ${caloriesLabel(a)}`);
  } else if (lighter) {
    const other = lighter === a ? b : a;
    verdictParts.push(
      `the ${lighter.name} lists fewer calories (${caloriesLabel(lighter)} against ${caloriesLabel(other)})`,
    );
  }
  if (moreProtein === null) {
    verdictParts.push(`both list ${protA} g of protein`);
  } else if (moreProtein) {
    const other = moreProtein === a ? b : a;
    verdictParts.push(
      `the ${moreProtein.name} lists more protein (${moreProtein.nutrition.protein} g against ${other.nutrition.protein} g)`,
    );
  }
  const verdict =
    verdictParts.length > 0
      ? `${verdictParts.join("; ").replace(/^./, (c) => c.toUpperCase())}.`
      : "Neither dish has enough verified figures for a verdict — the table below shows what is verified and what is not.";

  const rows: Array<[string, string, string]> = [
    ["Reference price", priceRangeLabel(a), priceRangeLabel(b)],
    ["Calories", caloriesLabel(a), caloriesLabel(b)],
    ["Protein", grams(a.nutrition.protein), grams(b.nutrition.protein)],
    ["Carbohydrates", grams(a.nutrition.carbohydrates), grams(b.nutrition.carbohydrates)],
    ["Total fat", grams(a.nutrition.totalFat), grams(b.nutrition.totalFat)],
    ["Sodium", mg(a.nutrition.sodium), mg(b.nutrition.sodium)],
    ["Vegetarian", a.vegetarian ? "Yes" : "No", b.vegetarian ? "Yes" : "No"],
    ["Category", categoryName(a.category), categoryName(b.category)],
  ];

  const faqs = [
    {
      question: `Which is cheaper, the ${a.name} or the ${b.name}?`,
      answer:
        cheaper === undefined
          ? `A verified price is missing for at least one of the two, so this page does not call it. The ${a.name} lists ${priceRangeLabel(a)} and the ${b.name} lists ${priceRangeLabel(b)}. Prices are reference ranges and vary by location.`
          : cheaper === null
            ? `Neither — both list the same reference price range, ${priceRangeLabel(a)}. Prices vary by location, so the cheaper one at your restaurant can differ.`
            : `The ${cheaper.name}, at ${priceRangeLabel(cheaper)} against ${priceRangeLabel(cheaper === a ? b : a)} for the ${cheaper === a ? b.name : a.name}. That compares the midpoints of the reference price ranges; prices vary by location.`,
    },
    {
      question: `Which has fewer calories, the ${a.name} or the ${b.name}?`,
      answer:
        lighter === undefined
          ? `A verified calorie figure is missing for at least one of the two. The ${a.name} lists ${caloriesLabel(a)} and the ${b.name} lists ${caloriesLabel(b)}.`
          : lighter === null
            ? `They tie: both list ${caloriesLabel(a)}.`
            : `The ${lighter.name}, at ${caloriesLabel(lighter)} against ${caloriesLabel(lighter === a ? b : a)} for the ${lighter === a ? b.name : a.name}.${a.calories == null || b.calories == null ? " Where Taco Bell publishes a calorie range, the comparison uses the range midpoint." : ""}`,
    },
    {
      question: `Which has more protein, the ${a.name} or the ${b.name}?`,
      answer:
        moreProtein === undefined
          ? `Protein is not verified for at least one of the two dishes, so there is no honest winner. The ${a.name} lists ${grams(protA)} of protein and the ${b.name} lists ${grams(protB)}.`
          : moreProtein === null
            ? `They tie at ${protA} g of protein each.`
            : `The ${moreProtein.name}, at ${moreProtein.nutrition.protein} g of protein against ${moreProtein === a ? protB : protA} g for the ${moreProtein === a ? b.name : a.name}.`,
    },
    {
      question: `Is the ${a.name} or the ${b.name} vegetarian?`,
      answer:
        a.vegetarian && b.vegetarian
          ? `Both are listed as vegetarian in Taco Bell's menu data.`
          : a.vegetarian
            ? `The ${a.name} is listed as vegetarian; the ${b.name} is not.`
            : b.vegetarian
              ? `The ${b.name} is listed as vegetarian; the ${a.name} is not.`
              : `Neither is listed as vegetarian in Taco Bell's menu data.`,
    },
    {
      // Named dishes (2027-01-01 audit): the bare question was identical
      // on all 26 comparison pages.
      question: `Where do the figures for the ${a.name} and the ${b.name} come from?`,
      answer: `Prices and calories are as listed on tacobell.com; protein, carbs, fat and sodium come from Taco Bell's own nutrition table (Nutritionix). Menu data last verified ${updated ? formatDate(updated) : "Not verified"}. A figure shown as "Not verified" is one Taco Bell does not publish for that dish — it is left blank rather than estimated.`,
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
              { name: "Guides", path: "/us/guides" },
              { name: `${a.name} vs ${b.name}`, path: `/us/compare/${pair}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/us" },
          { label: "Guides", href: "/us/guides" },
          { label: `${a.name} vs ${b.name}` },
        ]}
      />
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        {a.name} vs {b.name}
      </h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{verdict}</p>
      <p className="mt-2 text-sm text-[#6B6259]">
        Menu data last verified: {updated ? formatDate(updated) : "Not verified"} · Prices are
        reference ranges and vary by location.
      </p>

      <section
        aria-labelledby="table-heading"
        className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"
      >
        <h2 id="table-heading" className="text-xl font-extrabold">
          {a.name} vs {b.name} side by side
        </h2>
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table — scroll sideways to see all columns">
          <table className="w-full min-w-[520px] border-collapse text-sm">
          <caption className="sr-only">Side-by-side dish comparison table</caption>
            <thead>
              <tr className="border-b border-[#E7DED2] text-left text-[#6B6259]">
                <th scope="col" className="py-2.5 pr-3 font-semibold"></th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">
                  <Link href={`/us/item/${a.slug}`} className="text-[#5E2B97] hover:underline">
                    {a.name}
                  </Link>
                </th>
                <th scope="col" className="py-2.5 pr-3 font-semibold">
                  <Link href={`/us/item/${b.slug}`} className="text-[#5E2B97] hover:underline">
                    {b.name}
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, va, vb]) => (
                <tr key={label} className="border-b border-[#E7DED2] last:border-0">
                  <th scope="row" className="py-2.5 pr-3 text-left font-semibold text-[#6B6259]">
                    {label}
                  </th>
                  <td className="py-2.5 pr-3 font-semibold">{va}</td>
                  <td className="py-2.5 pr-3 font-semibold">{vb}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-[#6B6259]">
          &ldquo;Not verified&rdquo; means Taco Bell does not publish that figure for the dish.
          Figures are for the standard build; customizing changes them.
        </p>
      </section>

      <section
        aria-labelledby="which-heading"
        className="mt-8 rounded-md border border-[#E7DED2] bg-white p-5"
      >
        <h2 id="which-heading" className="text-xl font-extrabold">
          Which one should you order?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-relaxed text-[#232323]">
          <li>
            <strong>Cheaper:</strong>{" "}
            {cheaper === undefined
              ? `not verified for both — the ${a.name} lists ${priceRangeLabel(a)} and the ${b.name} lists ${priceRangeLabel(b)}.`
              : cheaper === null
                ? `a tie at ${priceRangeLabel(a)} (reference range; varies by location).`
                : `the ${cheaper.name} at ${priceRangeLabel(cheaper)}.`}
          </li>
          <li>
            <strong>Lower calorie:</strong>{" "}
            {lighter === undefined
              ? `not verified for both — the ${a.name} lists ${caloriesLabel(a)} and the ${b.name} lists ${caloriesLabel(b)}.`
              : lighter === null
                ? `a tie at ${caloriesLabel(a)}.`
                : `the ${lighter.name} at ${caloriesLabel(lighter)}.`}
          </li>
          <li>
            <strong>Higher protein:</strong>{" "}
            {moreProtein === undefined
              ? `protein is not verified for both dishes, so this page does not call it.`
              : moreProtein === null
                ? `a tie at ${protA} g each.`
                : `the ${moreProtein.name} at ${moreProtein.nutrition.protein} g.`}
          </li>
          <li>
            <strong>Vegetarian:</strong>{" "}
            {a.vegetarian && b.vegetarian
              ? "both are listed as vegetarian."
              : a.vegetarian
                ? `only the ${a.name}.`
                : b.vegetarian
                  ? `only the ${b.name}.`
                  : "neither is listed as vegetarian."}
          </li>
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-[#232323]">
          Full details on each dish:{" "}
          <Link href={`/us/item/${a.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
            {a.name}
          </Link>{" "}
          ({categoryName(a.category)}) and{" "}
          <Link href={`/us/item/${b.slug}`} className="font-semibold text-[#5E2B97] hover:underline">
            {b.name}
          </Link>{" "}
          ({categoryName(b.category)}). Browse the{" "}
          <Link
            href={`/us/menu/${a.category}`}
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            {categoryName(a.category).toLowerCase()} menu
          </Link>
          {a.category !== b.category ? (
            <>
              {" "}
              or the{" "}
              <Link
                href={`/us/menu/${b.category}`}
                className="font-semibold text-[#5E2B97] hover:underline"
              >
                {categoryName(b.category).toLowerCase()} menu
              </Link>
            </>
          ) : null}
          , or put either dish in a full meal with the{" "}
          <Link href="/us/meal-builder" className="font-semibold text-[#5E2B97] hover:underline">
            meal builder
          </Link>
          .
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
        Independent reference guide — not affiliated with Taco Bell, and this site takes no
        orders. Prices are reference ranges and vary by location; nutrition figures are for
        standard builds.
      </p>

      <section aria-labelledby="more-comparisons-heading" className="mt-12">
        <h2 id="more-comparisons-heading" className="text-2xl font-extrabold">
          More comparisons
        </h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {otherPairs.map((p) => (
            <li key={p.pair}>
              <Link
                href={`/us/compare/${p.pair}`}
                className="font-semibold text-[#5E2B97] hover:underline"
              >
                {p.itemA.name} vs {p.itemB.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link href="/us/guides" className="font-semibold text-[#5E2B97] hover:underline">
            All guides and comparisons →
          </Link>
        </p>
      </section>

      <RelatedGuides current={`/us/compare/${pair}`} />

      <div className="mt-8 border-t border-[#E7DED2] pt-4">
        <ReviewedBy />
      </div>
    </div>
  );
}
