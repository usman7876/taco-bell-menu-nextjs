import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UK_CATEGORIES, getUKItemsByCategory, ukItemPageSlug } from "@/lib/data/menu-uk";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd, padDescription } from "@/lib/seo";
import RelatedGuides, { UK_CATEGORY_GUIDES } from "@/components/RelatedGuides";
import { formatDateGB, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import UkCategoryAnswerTable from "@/components/UkCategoryAnswerTable";
import UkMenuBrowser from "@/components/UkMenuBrowser";
import UkPriceNote from "@/components/UkPriceNote";
import { ReviewedBy } from "@/components/AuthorBox";

export async function generateStaticParams() {
  return UK_CATEGORIES.map((c) => ({ category: c.slug }));
}

/** Pre-suffix title (≤60 chars): "Taco Bell {Category} Menu — Prices & Calories (UK)". */
function categoryTitle(slug: string, name: string): string {
  if (slug === "vegetarian-cravings") return "Taco Bell Vegetarian Menu — Prices & Calories (UK)";
  if (slug === "value-menu") return "Taco Bell Cravings Value Menu — Prices & Calories (UK)";
  if (slug === "fan-favourites") return "Taco Bell Fan Favourites — Prices & Calories (UK)";
  return `Taco Bell ${name} Menu — Prices & Calories (UK)`;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = UK_CATEGORIES.find((c) => c.slug === category);
  if (!cat) return {};
  // Meta description = first sentence of the category intro (120–160 chars,
  // verified when the intros were written); fall back to shortDescription.
  const baseDescription = cat.intro
    ? `${cat.intro.split(". ")[0]}.`
    : cat.shortDescription;
  // Pad short first sentences into the 130–160 display range with
  // factual additions (2026-12-13 audit: UK category descriptions ran
  // as short as 50 characters). Prices stay labelled reference prices.
  const itemCount = getUKItemsByCategory(cat.slug).length;
  const description = padDescription(baseDescription, [
    `All ${itemCount} items with delivery reference prices and calories where verified.`,
    "Prices vary by location.",
    "Vegetarian status is shown for every item.",
  ]);
  // Keyword: "Taco Bell UK {Name} menu" — except the Cravings Value
  // category, whose name already ends in "Value", and Fan Favourites.
  const keyword = `Taco Bell UK ${cat.name} menu`;
  return pageMetadata({
    title: categoryTitle(cat.slug, cat.name),
    description,
    path: `/uk/menu/${cat.slug}`,
    keywords: [keyword, "Taco Bell UK prices", "Taco Bell UK calories"],
    locale: "en_GB",
  });
}

/**
 * Low/high ends of the calorie figures in a list of items: single figures
 * and the ends of published ranges ("132–174 kcal" counts as 132–174).
 * Items with no figure are ignored.
 */
function calorieEnds(items: { calories: number | null; calorieRange?: string | null }[]): [number, number] | null {
  const ends: number[] = [];
  for (const item of items) {
    if (item.calories != null) {
      ends.push(item.calories);
    } else if (item.calorieRange) {
      const match = item.calorieRange.match(/^([\d,]+)(?:\s*[–-]\s*([\d,]+))?/);
      if (match) {
        ends.push(parseInt(match[1].replace(/,/g, ""), 10));
        if (match[2]) ends.push(parseInt(match[2].replace(/,/g, ""), 10));
      }
    }
  }
  if (ends.length === 0) return null;
  return [Math.min(...ends), Math.max(...ends)];
}

export default async function UkCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = UK_CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();
  const items = getUKItemsByCategory(cat.slug);
  const updated = latestVerified(items);

  const prices = items.map((i) => i.priceMin).filter((p): p is number => p != null);
  const priceRange =
    prices.length > 0
      ? `£${Math.min(...prices).toFixed(2)} – £${Math.max(...items.map((i) => i.priceMax ?? i.priceMin ?? 0)).toFixed(2)}`
      : "Not verified";
  const calEnds = calorieEnds(items);
  const calorieRange =
    calEnds != null ? `${calEnds[0].toLocaleString("en-GB")} – ${calEnds[1].toLocaleString("en-GB")} kcal` : "Not verified";
  const faqs = cat.faqs ?? [];
  // The most recently verified item in this category: its own official
  // source link is shown in the Sources & verification section below, so
  // the category page carries a real source link with a date — the same
  // pattern as the item pages — instead of a bare "Last verified" date.
  const latestItem = [...items].sort((a, b) =>
    (b.verificationDate || b.lastUpdated).localeCompare(a.verificationDate || a.lastUpdated),
  )[0];

  return (
    <div>
      {/* BreadcrumbList matching the visible trail: Home > Full Menu > Category. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/uk" },
              { name: "Full Menu", path: "/uk/menu" },
              { name: cat.name, path: `/uk/menu/${cat.slug}` },
            ]),
          ),
        }}
      />
      {/* ItemList matching the visible answer table / cards below. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildItemListJsonLd({
              name: `Taco Bell ${cat.name} menu items (UK)`,
              path: `/uk/menu/${cat.slug}`,
              items: items.map((item) => ({
                name: item.name,
                // Schema references canonical URLs only: a cross-listed
                // copy points at its home item page (2027-01-01 audit).
                path: `/uk/item/${ukItemPageSlug(item)}`,
              })),
            }),
          ),
        }}
      />
      {faqs.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
        />
      ) : null}
      <Breadcrumbs
        items={[
          { label: "Home", href: "/uk" },
          { label: "Full Menu", href: "/uk/menu" },
          { label: cat.name },
        ]}
      />
      <h1 className="text-3xl font-extrabold sm:text-4xl">{cat.name}</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{cat.shortDescription}</p>
      {cat.intro ? (
        <p className="mt-2 max-w-3xl text-[#6B6259]">{cat.intro}</p>
      ) : null}
      <UkPriceNote />
      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 rounded-md border border-[#E7DED2] bg-white p-4 text-sm">
        <div>
          <dt className="font-semibold text-[#6B6259]">Items</dt>
          <dd className="font-bold">{items.length}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Delivery reference price range</dt>
          <dd className="font-bold">{priceRange}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Calorie range</dt>
          <dd className="font-bold">{calorieRange}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Last verified</dt>
          <dd className="font-bold">{updated ? formatDateGB(updated) : "Not verified"}</dd>
        </div>
      </dl>

      {/* Sources & verification: the same pattern as the item pages — a
          visible source link with its date, plus the editor's name. */}
      <section aria-labelledby="sources-heading" className="mt-6 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="sources-heading" className="text-xl font-extrabold">Sources &amp; verification</h2>
        <p className="mt-3 text-sm text-[#6B6259]">
          Last verified:{" "}
          <span className="font-semibold text-[#1F1B24]">{updated ? formatDateGB(updated) : "Not verified"}</span>
          {" · Source: "}
          <a
            href="https://www.tacobell.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            Taco Bell UK&apos;s official menu (tacobell.co.uk) ↗
          </a>
        </p>
        {latestItem ? (
          <p className="mt-3 text-sm text-[#6B6259]">
            Most recently checked item:{" "}
            <Link href={`/uk/item/${ukItemPageSlug(latestItem)}`} className="font-semibold text-[#5E2B97] hover:underline">
              {latestItem.name}
            </Link>
            {" — "}
            <a href={latestItem.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5E2B97] hover:underline">
              View source ↗
            </a>
            {" "}(checked {formatDateGB(latestItem.verificationDate)})
          </p>
        ) : null}
        <p className="mt-3 text-sm text-[#6B6259]">
          Calories, full nutrition and allergens come from Taco Bell UK&apos;s own nutrition
          table and ingredient statements (Nutritionix), checked 15 December 2026. Every item
          page in this category links to its own
          source, so any figure can be checked.
        </p>
        <div className="mt-3">
          <ReviewedBy />
        </div>
      </section>

      {/* Answer-first table: price, calories and vegetarian status for
          every item in this category, above the cards. Sortable by price
          and by calories; shows the same entries as the cards below. */}
      <section aria-labelledby="answer-table-heading" className="mt-8">
        <h2 id="answer-table-heading" className="text-2xl font-extrabold">
          {cat.name} at a glance
        </h2>
        <p className="mt-1 text-sm text-[#6B6259]">
          Every item in this category with its delivery reference price, calories and vegetarian
          status. Tap a column heading to sort by price or calories.
        </p>
        <div className="mt-4">
          <UkCategoryAnswerTable items={items} categoryName={cat.name} lastVerified={updated} />
        </div>
      </section>

      <h2 className="sr-only">{cat.name} items</h2>
      <div className="mt-8">
        <UkMenuBrowser items={items} categories={UK_CATEGORIES} />
      </div>

      {items.length === 0 ? (
        <p className="mt-6 rounded-md border border-[#E7DED2] bg-white p-6 text-center text-[#6B6259]">
          No items verified in this category yet.
        </p>
      ) : null}

      <RelatedGuides
        current={`/uk/menu/${cat.slug}`}
        hrefs={UK_CATEGORY_GUIDES[cat.slug]}
        heading="UK guides"
      />

      {/* More pages: the other UK category collections. */}
      <section aria-labelledby="more-heading" className="mt-12">
        <h2 id="more-heading" className="text-2xl font-extrabold">More UK menus</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Link href="/uk/menu/value-menu" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Cravings Value: the cheapest UK items</h3>
            <p className="mt-2 text-sm text-[#6B6259]">The cheapest end of the UK menu, from £2.99, with delivery reference prices.</p>
          </Link>
          <Link href="/uk/menu/vegetarian-cravings" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Vegetarian: meat-free UK dishes</h3>
            <p className="mt-2 text-sm text-[#6B6259]">The six dishes in the official Vegetarian category, from £3.49.</p>
          </Link>
          <Link href="/uk/menu/fan-favourites" className="rounded-md border border-[#E7DED2] bg-white p-5 hover:border-[#5E2B97]">
            <h3 className="text-lg font-bold">Fan Favourites: the most-ordered dishes</h3>
            <p className="mt-2 text-sm text-[#6B6259]">The most-ordered UK dishes in one place, from £2.99.</p>
          </Link>
        </div>
      </section>

      {faqs.length > 0 ? (
        <section aria-labelledby="faq-heading" className="mt-12">
          <h2 id="faq-heading" className="text-2xl font-extrabold">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.question}>
                <h3 className="text-lg font-bold">{f.question}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6B6259]">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
