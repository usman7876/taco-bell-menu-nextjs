import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getItemsByCategory, itemPageSlug } from "@/lib/data/menu";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildItemListJsonLd, padDescription } from "@/lib/seo";
import RelatedGuides, { US_CATEGORY_GUIDES } from "@/components/RelatedGuides";
import { formatDate, latestVerified } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import CategoryAnswerTable from "@/components/CategoryAnswerTable";
import MenuBrowser from "@/components/MenuBrowser";
import { ReviewedBy } from "@/components/AuthorBox";
import AdSlot from "@/components/AdSlot";
import { ADSENSE_SLOTS } from "@/lib/site";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

/** Pre-suffix title (≤60 chars): "Taco Bell {Category} Menu — Prices & Calories (US)". */
function categoryTitle(slug: string, name: string): string {
  if (slug === "crunchwraps") return "Taco Bell Crunchwrap Menu — Prices & Calories (US)";
  if (slug === "vegetarian-options") return "Taco Bell Vegetarian Menu — Prices & Calories (US)";
  // "Value Menu" already ends in "Menu": "Taco Bell Value Menu Menu"
  // would repeat the word (fixed Phase 6, 2026-11-26).
  if (slug === "value-menu") return "Taco Bell Value Menu — Prices & Calories (US)";
  return `Taco Bell ${name} Menu — Prices & Calories (US)`;
}

/**
 * CTR overrides (2026-12-15, from Search Console data): the categories
 * with the most impressions and near-zero clicks get titles/descriptions
 * written in the exact language people search ("party pack", "family
 * pack", "drinks menu") with concrete hooks — item counts and price /
 * calorie ranges taken from the category intros in lib/data/menu.ts,
 * which are computed from the same verified data. Categories not listed
 * here keep the template above. Rendered titles stay ≤60 chars: every
 * title contains "Taco Bell", so pageMetadata drops the site suffix.
 */
const CATEGORY_META_OVERRIDES: Record<string, { title: string; description: string }> = {
  drinks: {
    title: "43 Taco Bell Drinks — Prices & Calories (US)",
    description:
      "All 43 Taco Bell drinks with reference prices checked 1 January 2027 and calories: Baja Blast, horchata Refrescas, Freezes, fountain drinks and coffee.",
  },
  "party-packs": {
    title: "Taco Bell Party Packs From $4.00 — Family Packs (US)",
    description:
      "13 Taco Bell party and family packs from $4.00 to $33.99: 12-taco boxes, taco-and-burrito packs and meals for two or four, with contents listed for each pack.",
  },
  breakfast: {
    title: "Taco Bell Breakfast Menu — 12 Items, Until 11 a.m.",
    description:
      "12 Taco Bell breakfast items with prices ($1.99–$5.79) and calories (340–740): Breakfast Crunchwraps, toasted burritos and quesadillas, served until 11 a.m.",
  },
  chalupas: {
    title: "Taco Bell Chalupas Menu — Prices & Calories (US)",
    description:
      "4 Taco Bell chalupas with prices ($6.39–$6.49) and calories (340–680): Chalupa Supreme, Black Bean Chalupa Supreme and Cheesy Street Chalupas.",
  },
  desserts: {
    title: "5 Taco Bell Desserts — Prices & Calories (US)",
    description:
      "5 Taco Bell desserts with prices ($1.99–$8.39) and calories (170–1,010): Cinnamon Twists, Cinnabon Delights and empanadas. Prices vary by location.",
  },
  combos: {
    title: "Taco Bell Combos Menu — Prices & Calories (US)",
    description:
      "22 Taco Bell combos and Luxe Boxes from $5.00, checked 1 January 2027: Classic and Luxe Cravings Boxes plus main, side and drink combos, with prices and calorie ranges.",
  },
  // "Items" keeps this distinct from /us/deals, which owns
  // "Taco Bell Value Menu" (KEYWORD_MAP in lib/seo.ts).
  "value-menu": {
    title: "Taco Bell Value Menu Items — Prices & Calories (US)",
    description:
      "Taco Bell Luxe Value Menu items at $2.99 or less — 8 picks from the $1.29 Cheesy Roll Up, with prices and calories (170–560). Prices vary by location.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return {};
  // Meta description = first sentence of the category intro (120–160 chars,
  // verified when the intros were written); fall back to shortDescription.
  const baseDescription = cat.intro
    ? `${cat.intro.split(". ")[0]}.`
    : cat.shortDescription;
  // Pad short first sentences into the 130–160 display range with
  // factual additions from this category's own data (2026-12-13 audit).
  const itemCount = getItemsByCategory(cat.slug).length;
  const description = padDescription(baseDescription, [
    `All ${itemCount} items with reference prices and calories.`,
    "Prices vary by location.",
    "Vegetarian status and allergens are shown where verified.",
  ]);
  // Keyword: "Taco Bell {Name} menu" — except the Value Menu category,
  // whose name already ends in "Menu" ("Taco Bell Value Menu menu" would
  // be malformed). "Taco Bell Value Menu items" also keeps it distinct
  // from the deals page, which owns "Taco Bell Value Menu" (lib/seo.ts).
  const keyword = cat.name.endsWith("Menu")
    ? `Taco Bell ${cat.name} items`
    : `Taco Bell ${cat.name} menu`;
  const override = CATEGORY_META_OVERRIDES[cat.slug];
  return pageMetadata({
    title: override?.title ?? categoryTitle(cat.slug, cat.name),
    description: override?.description ?? description,
    path: `/us/menu/${cat.slug}`,
    keywords: [keyword, "Taco Bell prices", "Taco Bell calories"],
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();
  const items = getItemsByCategory(cat.slug);
  const updated = latestVerified(items);

  const prices = items.map((i) => i.priceMin).filter((p): p is number => p != null);
  const priceRange =
    prices.length > 0
      ? `$${Math.min(...prices).toFixed(2)} – $${Math.max(...items.map((i) => i.priceMax ?? i.priceMin ?? 0)).toFixed(2)}`
      : "Not verified";
  const cals = items.map((i) => i.calories).filter((c): c is number => c != null);
  const calorieRange =
    cals.length > 0 ? `${Math.min(...cals)} – ${Math.max(...cals)} cal` : "Not verified";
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
              { name: "Home", path: "/us" },
              { name: "Full Menu", path: "/us/menu" },
              { name: cat.name, path: `/us/menu/${cat.slug}` },
            ]),
          ),
        }}
      />
      {faqs.length > 0 ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
        />
      ) : null}
      {/* ItemList matching the visible answer table / cards below. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildItemListJsonLd({
              name: `Taco Bell ${cat.name} menu items (US)`,
              path: `/us/menu/${cat.slug}`,
              items: items.map((item) => ({
                name: item.name,
                // Schema references canonical URLs only: a cross-listed
                // copy points at its home item page (2027-01-01 audit).
                path: `/us/item/${itemPageSlug(item)}`,
              })),
            }),
          ),
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/us" },
          { label: "Full Menu", href: "/us/menu" },
          { label: cat.name },
        ]}
      />
      <h1 className="text-3xl font-extrabold sm:text-4xl">{cat.name.endsWith("Menu") ? `Taco Bell ${cat.name}` : `Taco Bell ${cat.name} Menu`}</h1>
      <p className="mt-2 max-w-3xl text-[#6B6259]">{cat.shortDescription}</p>
      {cat.intro ? (
        <p className="mt-2 max-w-3xl text-[#6B6259]">{cat.intro}</p>
      ) : null}
      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 rounded-md border border-[#E7DED2] bg-white p-4 text-sm">
        <div>
          <dt className="font-semibold text-[#6B6259]">Items</dt>
          <dd className="font-bold">{items.length}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Reference price range</dt>
          <dd className="font-bold">{priceRange}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Calorie range</dt>
          <dd className="font-bold">{calorieRange}</dd>
        </div>
        <div>
          <dt className="font-semibold text-[#6B6259]">Last verified</dt>
          <dd className="font-bold">{updated ? formatDate(updated) : "Not verified"}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-[#6B6259]">
        Prices are reference price ranges and vary by location.
      </p>

      {/* Sources & verification: the same pattern as the item pages — a
          visible source link with its date, plus the editor's name. */}
      <section aria-labelledby="sources-heading" className="mt-6 rounded-md border border-[#E7DED2] bg-white p-5">
        <h2 id="sources-heading" className="text-xl font-extrabold">Sources &amp; verification</h2>
        <p className="mt-3 text-sm text-[#6B6259]">
          Last verified:{" "}
          <span className="font-semibold text-[#1F1B24]">{updated ? formatDate(updated) : "Not verified"}</span>
          {" · Source: "}
          <a
            href="https://www.tacobell.com/food"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5E2B97] hover:underline"
          >
            Taco Bell&apos;s official menu (tacobell.com/food) ↗
          </a>
        </p>
        {latestItem ? (
          <p className="mt-3 text-sm text-[#6B6259]">
            Most recently checked item:{" "}
            <Link href={`/us/item/${itemPageSlug(latestItem)}`} className="font-semibold text-[#5E2B97] hover:underline">
              {latestItem.name}
            </Link>
            {" — "}
            <a href={latestItem.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#5E2B97] hover:underline">
              View source ↗
            </a>
            {" "}(checked {formatDate(latestItem.verificationDate)})
          </p>
        ) : null}
        <p className="mt-3 text-sm text-[#6B6259]">
          Nutrition and allergen figures come from Taco Bell&apos;s own nutrition table (Nutritionix) where
          listed. Every item page in this category links to its own source, so any figure can be checked.
        </p>
        <div className="mt-3">
          <ReviewedBy />
        </div>
      </section>

      {/* Answer-first table: price, calories, vegetarian and allergens for
          every item in this category, above the cards. Sortable by price
          and by calories; shows the same entries as the cards below. */}
      <section aria-labelledby="answer-table-heading" className="mt-8">
        <h2 id="answer-table-heading" className="text-2xl font-extrabold">
          {cat.name} at a glance
        </h2>
        <p className="mt-1 text-sm text-[#6B6259]">
          Every item in this category with its reference price, calories, vegetarian status and
          allergens. Tap a column heading to sort by price or calories.
        </p>
        <div className="mt-4">
          <CategoryAnswerTable items={items} categoryName={cat.name} lastVerified={updated} />
        </div>
      </section>

      {/* AdSense slot (category page) — one slot only, after the answer
          table and before the item cards. Renders nothing visible until a
          publisher ID and slot ID are configured; see ADSENSE.md. */}
      <AdSlot slotId={ADSENSE_SLOTS.category} className="mt-8" />

      <h2 className="sr-only">{cat.name} items</h2>
      <div className="mt-8">
        <MenuBrowser items={items} categories={CATEGORIES} />
      </div>

      {items.length === 0 ? (
        <p className="mt-6 rounded-md border border-[#E7DED2] bg-white p-6 text-center text-[#6B6259]">
          No items verified in this category yet.
        </p>
      ) : null}

      {/* More guides: the guides relevant to this category
          (components/RelatedGuides.tsx US_CATEGORY_GUIDES). */}
      <RelatedGuides
        current={`/us/menu/${cat.slug}`}
        hrefs={US_CATEGORY_GUIDES[cat.slug]}
        heading="More guides"
      />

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
