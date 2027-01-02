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


type CategoryItem = ReturnType<typeof getItemsByCategory>[number];

/**
 * One item's verified calorie span: its single figure, or the low–high
 * span parsed from its calorieRange ("170 cal per taco",
 * "860–1,420 cal", "150–190 cal depending on size"). Ranges that start
 * "Not verified" carry no figure and return null. The per-taco /
 * per-item unit is kept so party packs are never shown as a bare
 * whole-pack range.
 */
function calorieEntry(item: CategoryItem): { low: number; high: number; unit: string } | null {
  if (item.calories != null) return { low: item.calories, high: item.calories, unit: "" };
  if (!item.calorieRange || item.calorieRange.startsWith("Not verified")) return null;
  const numbers = (item.calorieRange.match(/[\d,]+(?:\.\d+)?/g) ?? [])
    .map((n) => Number(n.replace(/,/g, "")))
    .filter((n) => Number.isFinite(n));
  if (numbers.length === 0) return null;
  const unit = /per taco/i.test(item.calorieRange)
    ? "per taco"
    : /per item/i.test(item.calorieRange)
      ? "per item"
      : "";
  return { low: Math.min(...numbers), high: Math.max(...numbers), unit };
}

const fmtCal = (n: number) => n.toLocaleString("en-US");

/**
 * Fact-box calorie range across a category, using calorieRange where an
 * item has no single figure — combos, boxes and party packs publish a
 * range, so the box must not say "Not verified" for them. Party packs
 * list calories per taco / per item, so those units are shown as
 * separate spans instead of one misleading whole-pack number.
 */
function categoryCalorieRange(items: CategoryItem[]): string {
  const entries = items
    .map(calorieEntry)
    .filter((e): e is NonNullable<typeof e> => e !== null);
  if (entries.length === 0) return "Not verified";
  const span = (list: typeof entries) =>
    `${fmtCal(Math.min(...list.map((e) => e.low)))} – ${fmtCal(Math.max(...list.map((e) => e.high)))} cal`;
  const plain = entries.filter((e) => e.unit === "");
  if (plain.length > 0) return span(entries);
  const parts: string[] = [];
  for (const unit of ["per taco", "per item"]) {
    const list = entries.filter((e) => e.unit === unit);
    if (list.length > 0) parts.push(`${span(list)} ${unit}`);
  }
  return parts.join("; ");
}

/** Total pieces in a pack's listed contents ("12 Crunchy Taco", "6 + 6"). */
function contentsCount(item: CategoryItem): number {
  return (item.contents ?? []).reduce((sum, c) => {
    const m = c.match(/^(\d+)\b/);
    return sum + (m ? Number(m[1]) : 1);
  }, 0);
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
  const calorieRange = categoryCalorieRange(items);
  // Current vs reference split (1 January 2027 official-menu check):
  // items flagged onOfficialMenu=false were not listed that day and are
  // kept for reference, so counts and "cheapest" claims must say which
  // set they describe instead of mixing the two.
  const currentItems = items.filter((i) => i.onOfficialMenu !== false);
  const referenceItems = items.filter((i) => i.onOfficialMenu === false);
  const cheapestCurrent = [...currentItems]
    .filter((i) => i.priceMin != null)
    .sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity))[0];
  const cheapestListed = [...items]
    .filter((i) => i.priceMin != null)
    .sort((a, b) => (a.priceMin ?? Infinity) - (b.priceMin ?? Infinity))[0];
  // Party-pack FAQs computed from the packs' own verified prices and
  // contents (merged into the same array the FAQ schema and the visible
  // FAQ section both render, so they can never disagree).
  const partyFaqs: { question: string; answer: string }[] = [];
  if (cat.slug === "party-packs") {
    const twelveTacoPacks = items
      .filter((i) => contentsCount(i) === 12 && i.priceMin != null)
      .map((i) => ({ item: i, perTaco: (i.priceMin ?? 0) / 12 }))
      .sort((a, b) => a.perTaco - b.perTaco);
    if (twelveTacoPacks.length > 0) {
      const best = twelveTacoPacks[0].perTaco;
      const tied = twelveTacoPacks.filter((t) => Math.abs(t.perTaco - best) < 0.005);
      partyFaqs.push({
        question: "What is the cheapest Taco Bell party pack per taco?",
        answer: `The ${tied.map((t) => t.item.name).join(" and the ")} ${tied.length > 1 ? "tie" : "is cheapest"} at $${tied[0].item.priceMin?.toFixed(2)} for 12 tacos, which is $${best.toFixed(2)} per taco ($${tied[0].item.priceMin?.toFixed(2)} divided by 12). Prices are reference prices checked 1 January 2027 and vary by location.`,
      });
    }
    partyFaqs.push({
      question: "How many people does a Taco Bell 12-taco party pack feed?",
      answer:
        "By taco count alone, a 12-taco pack gives three tacos each for four people or two each for six people, so it suits a group of four to six depending on appetite. The Meal for 2 and Meal for 4 on this page are the packs named for two and four people.",
    });
    const veggieMeal = items.find((i) => i.slug === "veggie-meal-for-2");
    if (veggieMeal) {
      partyFaqs.push({
        question: "Is there a vegetarian Taco Bell party pack or meal for two?",
        answer: `Yes — the Veggie Meal for 2 is listed as vegetarian at $${veggieMeal.priceMin?.toFixed(2)}, with ${veggieMeal.calorieRange ?? "calories not verified"}. Its contents are not verified in our data yet, so confirm what is inside at your restaurant before ordering. No 12-taco party pack on this page is listed as vegetarian. Prices vary by location.`,
      });
    }
  }
  const faqs = [...(cat.faqs ?? []), ...partyFaqs];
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
      {cat.slug === "drinks" && cheapestCurrent ? (
        <p className="mt-2 max-w-3xl text-[#6B6259]">
          The Taco Bell drinks menu lists {items.length} drinks here, but they are not all on
          sale today: {currentItems.length} were on the official menu when checked on 1 January
          2027, and {referenceItems.length} were not listed that day and are kept for reference
          ({referenceItems.map((i) => i.name).join(", ")}). The cheapest drink on the current
          menu is the {cheapestCurrent.name} at ${cheapestCurrent.priceMin?.toFixed(2)}
          {cheapestListed && cheapestListed.onOfficialMenu === false
            ? ` — the $${cheapestListed.priceMin?.toFixed(2)} ${cheapestListed.name} sometimes quoted as the cheapest is one of the reference items, not a current price`
            : ""}
          . Listed calories run {calorieRange} depending on size, and the range includes MTN DEW
          Baja Blast in regular, zero-sugar and Freeze versions, horchata and Agua Refrescas,
          energy drinks and hot and iced coffee. Prices are reference prices checked 1 January
          2027 and vary by location; fountain-drink calories are the medium serving unless the
          item page says otherwise.
        </p>
      ) : cat.intro ? (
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
        {cat.slug === "drinks" ? (
          <>
            <div>
              <dt className="font-semibold text-[#6B6259]">On the current menu (1 Jan 2027 check)</dt>
              <dd className="font-bold">{currentItems.length} of {items.length}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#6B6259]">Kept for reference (not listed 1 Jan 2027)</dt>
              <dd className="font-bold">{referenceItems.length}</dd>
            </div>
            {cheapestCurrent ? (
              <div>
                <dt className="font-semibold text-[#6B6259]">Cheapest current drink</dt>
                <dd className="font-bold">
                  {cheapestCurrent.name} — ${cheapestCurrent.priceMin?.toFixed(2)}
                </dd>
              </div>
            ) : null}
          </>
        ) : null}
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
